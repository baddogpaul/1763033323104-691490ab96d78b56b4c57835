import express from "express";
import payload from "payload";
import gocardless from "gocardless-nodejs";

const router = express.Router();

const gcClient = gocardless(
  process.env.GC_ACCESS_TOKEN || "",
  gocardless.constants.Environments[process.env.GC_ENVIRONMENT || "Sandbox"]
);

const PLAN_PRICES = {
  basic: 29.00,
  premium: 99.00,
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

router.post("/billing/gocardless/createCustomer", async (req, res) => {
  try {
    const { schoolId, email, firstName, lastName, addressLine1, city, postalCode, countryCode } = req.body;

    if (!schoolId || !email) {
      return res.status(400).json({ error: "School ID and email are required" });
    }

    const customer = await gcClient.customers.create({
      email,
      given_name: firstName,
      family_name: lastName,
      address_line1: addressLine1,
      city,
      postal_code: postalCode,
      country_code: countryCode || "GB",
      metadata: {
        schoolId: schoolId,
      },
    });

    let billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (billing.docs[0]) {
      await payload.update({
        collection: "billing",
        id: billing.docs[0].id,
        data: {
          gcCustomerId: customer.id,
          provider: "gocardless",
        },
      });
    } else {
      await payload.create({
        collection: "billing",
        data: {
          school: schoolId,
          plan: "free",
          status: "active",
          provider: "gocardless",
          gcCustomerId: customer.id,
          limits: PLAN_LIMITS.free,
          usage: {
            currentPages: 0,
            currentMedia: 0,
            currentUsers: 0,
          },
        },
      });
    }

    return res.status(200).json({
      customerId: customer.id,
      message: "GoCardless customer created successfully",
    });
  } catch (error) {
    console.error("GoCardless customer creation error:", error);
    return res.status(500).json({ error: "Failed to create GoCardless customer" });
  }
});

router.post("/billing/gocardless/createMandate", async (req, res) => {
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

    if (!billing.docs[0] || !billing.docs[0].gcCustomerId) {
      return res.status(404).json({ error: "GoCardless customer not found" });
    }

    const redirectFlow = await gcClient.redirectFlows.create({
      description: "School CMS Subscription",
      session_token: `session_${Date.now()}`,
      success_redirect_url: `${process.env.FRONTEND_URL}/dashboard/${schoolId}/billing?gc_success=true`,
      prefilled_customer: {
        email: billing.docs[0].school.adminEmail,
      },
    });

    return res.status(200).json({
      redirectUrl: redirectFlow.redirect_url,
      flowId: redirectFlow.id,
    });
  } catch (error) {
    console.error("GoCardless mandate creation error:", error);
    return res.status(500).json({ error: "Failed to create mandate flow" });
  }
});

router.post("/billing/gocardless/completeMandate", async (req, res) => {
  try {
    const { schoolId, redirectFlowId } = req.body;

    if (!schoolId || !redirectFlowId) {
      return res.status(400).json({ error: "School ID and redirect flow ID required" });
    }

    const completedFlow = await gcClient.redirectFlows.complete(redirectFlowId, {
      session_token: `session_${Date.now()}`,
    });

    const billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (billing.docs[0]) {
      await payload.update({
        collection: "billing",
        id: billing.docs[0].id,
        data: {
          gcMandateId: completedFlow.links.mandate,
          mandateStatus: "active",
          paymentMethod: "direct_debit",
        },
      });
    }

    return res.status(200).json({
      mandateId: completedFlow.links.mandate,
      message: "Mandate created successfully",
    });
  } catch (error) {
    console.error("GoCardless mandate completion error:", error);
    return res.status(500).json({ error: "Failed to complete mandate" });
  }
});

router.post("/billing/gocardless/createSubscription", async (req, res) => {
  try {
    const { schoolId, plan } = req.body;

    if (!schoolId || !plan) {
      return res.status(400).json({ error: "School ID and plan are required" });
    }

    if (!["basic", "premium"].includes(plan)) {
      return res.status(400).json({ error: "Invalid plan selected" });
    }

    const billing = await payload.find({
      collection: "billing",
      where: { school: { equals: schoolId } },
      limit: 1,
    });

    if (!billing.docs[0] || !billing.docs[0].gcMandateId) {
      return res.status(404).json({ error: "Active mandate not found" });
    }

    const subscription = await gcClient.subscriptions.create({
      amount: Math.round(PLAN_PRICES[plan] * 100),
      currency: "GBP",
      name: `${plan.charAt(0).toUpperCase() + plan.slice(1)} School Plan`,
      interval_unit: "monthly",
      links: {
        mandate: billing.docs[0].gcMandateId,
      },
      metadata: {
        schoolId: schoolId,
        plan: plan,
      },
    });

    await payload.update({
      collection: "billing",
      id: billing.docs[0].id,
      data: {
        gcSubscriptionId: subscription.id,
        plan: plan,
        status: "active",
        limits: PLAN_LIMITS[plan],
      },
    });

    return res.status(200).json({
      subscriptionId: subscription.id,
      message: "Subscription created successfully",
    });
  } catch (error) {
    console.error("GoCardless subscription creation error:", error);
    return res.status(500).json({ error: "Failed to create subscription" });
  }
});

export default router;
