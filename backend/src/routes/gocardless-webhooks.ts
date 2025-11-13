import express from "express";
import payload from "payload";
import crypto from "crypto";

const router = express.Router();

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

function verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
  const computedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return computedSignature === signature;
}

router.post(
  "/gocardless/webhooks",
  express.json(),
  async (req, res) => {
    const signature = req.headers["webhook-signature"] as string;

    if (!signature) {
      return res.status(400).send("Missing webhook signature");
    }

    const isValid = verifyWebhookSignature(
      JSON.stringify(req.body),
      signature,
      process.env.GC_WEBHOOK_SECRET || ""
    );

    if (!isValid) {
      console.error("Invalid webhook signature");
      return res.status(401).send("Invalid signature");
    }

    try {
      const events = req.body.events || [];

      for (const event of events) {
        switch (event.resource_type) {
          case "mandates": {
            if (event.action === "created" || event.action === "submitted") {
              const mandateId = event.links?.mandate;
              const billing = await payload.find({
                collection: "billing",
                where: { gcMandateId: { equals: mandateId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    mandateStatus: "active",
                  },
                });
                console.log(`Mandate activated: ${mandateId}`);
              }
            }

            if (event.action === "failed" || event.action === "cancelled") {
              const mandateId = event.links?.mandate;
              const billing = await payload.find({
                collection: "billing",
                where: { gcMandateId: { equals: mandateId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    mandateStatus: event.action,
                    status: "past_due",
                  },
                });
                console.log(`Mandate ${event.action}: ${mandateId}`);
              }
            }
            break;
          }

          case "payments": {
            if (event.action === "confirmed") {
              const subscriptionId = event.links?.subscription;
              const billing = await payload.find({
                collection: "billing",
                where: { gcSubscriptionId: { equals: subscriptionId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.create({
                  collection: "invoices",
                  data: {
                    school: billing.docs[0].school,
                    billing: billing.docs[0].id,
                    invoiceNumber: `GC-${event.id}`,
                    stripeInvoiceId: event.id,
                    amount: event.amount || 0,
                    currency: event.currency || "GBP",
                    status: "paid",
                    periodStart: new Date().toISOString(),
                    periodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                    paidAt: new Date().toISOString(),
                    invoiceUrl: "",
                    invoicePdf: "",
                  },
                });

                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    status: "active",
                  },
                });

                console.log(`Payment confirmed for subscription ${subscriptionId}`);
              }
            }

            if (event.action === "failed") {
              const subscriptionId = event.links?.subscription;
              const billing = await payload.find({
                collection: "billing",
                where: { gcSubscriptionId: { equals: subscriptionId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    status: "past_due",
                  },
                });
                console.log(`Payment failed for subscription ${subscriptionId}`);
              }
            }
            break;
          }

          case "subscriptions": {
            if (event.action === "created") {
              const subscriptionId = event.links?.subscription;
              const metadata = event.metadata || {};
              const billing = await payload.find({
                collection: "billing",
                where: { school: { equals: metadata.schoolId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    gcSubscriptionId: subscriptionId,
                    plan: metadata.plan || "basic",
                    status: "active",
                    limits: PLAN_LIMITS[metadata.plan] || PLAN_LIMITS.basic,
                  },
                });
                console.log(`Subscription created: ${subscriptionId}`);
              }
            }

            if (event.action === "cancelled") {
              const subscriptionId = event.links?.subscription;
              const billing = await payload.find({
                collection: "billing",
                where: { gcSubscriptionId: { equals: subscriptionId } },
                limit: 1,
              });

              if (billing.docs[0]) {
                await payload.update({
                  collection: "billing",
                  id: billing.docs[0].id,
                  data: {
                    plan: "free",
                    status: "canceled",
                    gcSubscriptionId: "",
                    limits: PLAN_LIMITS.free,
                  },
                });
                console.log(`Subscription cancelled: ${subscriptionId}`);
              }
            }
            break;
          }

          default:
            console.log(`Unhandled event type: ${event.resource_type}`);
        }
      }

      res.status(200).json({ received: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  }
);

export default router;
