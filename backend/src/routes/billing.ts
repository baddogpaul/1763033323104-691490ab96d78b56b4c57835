import express from "express";
import payload from "payload";
import Stripe from "stripe";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

const PLAN_PRICES = {
  free: 0,
  basic: 2900,
  premium: 9900,
};

const PLAN_LIMITS = {
  free: {
    maxPages: 10,
    maxMedia: 100,
    maxUsers: 3,
    analyticsEnabled: false,
    eventsEnabled: false,
    premiumTemplatesEnabled: false,
  },
  basic: {
    maxPages: 50,
    maxMedia: 1000,
    maxUsers: 10,
    analyticsEnabled: true,
    eventsEnabled: true,
    premiumTemplatesEnabled: false,
  },
  premium: {
    maxPages: -1,
    maxMedia: 10000,
    maxUsers: -1,
    analyticsEnabled: true,
    eventsEnabled: true,
    premiumTemplatesEnabled: true,
  },
};

router.post("/billing/createCheckout", async (req, res) => {
  try {
    const { schoolId, plan } = req.body;

    if (!schoolId || !plan) {
      return res.status(400).json({ error: "School ID and plan are required" });
    }

    if (!["basic", "premium"].includes(plan)) {
      return res.status(400).json({ error: "Invalid plan selected" });
    }

    const school = await payload.findByID({
      collection: "schools",
      id: schoolId,
    });

    if (!school) {
      return res.status(404).json({ error: "School not found" });
    }

    let billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    let stripeCustomerId = billing.docs[0]?.stripeCustomerId;

    if (!stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: school.adminEmail,
        metadata: {
          schoolId: schoolId,
          schoolName: school.name,
        },
      });
      stripeCustomerId = customer.id;
    }

    const session = await stripe.checkout.sessions.create({
      customer: stripeCustomerId,
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${plan.charAt(0).toUpperCase() + plan.slice(1)} School Plan`,
              description: `${plan === "basic" ? "Essential features for growing schools" : "Complete feature set with unlimited access"}`,
            },
            unit_amount: PLAN_PRICES[plan],
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.FRONTEND_URL}/dashboard/${schoolId}/billing?success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/dashboard/${schoolId}/billing?canceled=true`,
      metadata: {
        schoolId: schoolId,
        plan: plan,
      },
    });

    return res.status(200).json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Checkout creation error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/billing/manage", async (req, res) => {
  try {
    const { schoolId } = req.body;

    if (!schoolId) {
      return res.status(400).json({ error: "School ID is required" });
    }

    const billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (!billing.docs[0] || !billing.docs[0].stripeCustomerId) {
      return res.status(404).json({ error: "No billing information found" });
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: billing.docs[0].stripeCustomerId,
      return_url: `${process.env.FRONTEND_URL}/dashboard/${schoolId}/billing`,
    });

    return res.status(200).json({
      url: session.url,
    });
  } catch (error) {
    console.error("Portal creation error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/billing/:schoolId", async (req, res) => {
  try {
    const { schoolId } = req.params;

    const billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (!billing.docs[0]) {
      const defaultBilling = await payload.create({
        collection: "billing",
        data: {
          school: schoolId,
          plan: "free",
          status: "active",
          limits: PLAN_LIMITS.free,
          usage: {
            currentPages: 0,
            currentMedia: 0,
            currentUsers: 0,
          },
        },
      });

      return res.status(200).json(defaultBilling);
    }

    return res.status(200).json(billing.docs[0]);
  } catch (error) {
    console.error("Billing retrieval error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/billing/:schoolId/invoices", async (req, res) => {
  try {
    const { schoolId } = req.params;

    const invoices = await payload.find({
      collection: "invoices",
      where: { school: { equals: schoolId } },
      sort: "-createdAt",
      limit: 50,
    });

    return res.status(200).json(invoices);
  } catch (error) {
    console.error("Invoices retrieval error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/billing/check-limits", async (req, res) => {
  try {
    const { schoolId, resource } = req.body;

    const billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (!billing.docs[0]) {
      return res.status(200).json({ allowed: true, message: "Free plan active" });
    }

    const { limits, usage } = billing.docs[0];

    let exceeded = false;
    let message = "";

    if (resource === "pages" && limits.maxPages !== -1) {
      exceeded = usage.currentPages >= limits.maxPages;
      message = exceeded
        ? `Page limit reached (${limits.maxPages}). Upgrade to add more pages.`
        : "Within page limit";
    } else if (resource === "media" && limits.maxMedia !== -1) {
      exceeded = usage.currentMedia >= limits.maxMedia;
      message = exceeded
        ? `Media limit reached (${limits.maxMedia}MB). Upgrade for more storage.`
        : "Within media limit";
    } else if (resource === "users" && limits.maxUsers !== -1) {
      exceeded = usage.currentUsers >= limits.maxUsers;
      message = exceeded
        ? `User limit reached (${limits.maxUsers}). Upgrade to add more users.`
        : "Within user limit";
    }

    return res.status(200).json({
      allowed: !exceeded,
      message,
      current: usage[`current${resource.charAt(0).toUpperCase() + resource.slice(1)}`],
      limit: limits[`max${resource.charAt(0).toUpperCase() + resource.slice(1)}`],
    });
  } catch (error) {
    console.error("Limit check error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
