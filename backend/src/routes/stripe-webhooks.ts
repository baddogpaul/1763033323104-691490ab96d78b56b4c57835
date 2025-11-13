import express from "express";
import payload from "payload";
import Stripe from "stripe";

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16",
});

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

router.post(
  "/stripe/webhooks",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];

    if (!sig) {
      return res.status(400).send("Missing stripe-signature header");
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET || ""
      );
    } catch (err: any) {
      console.error("Webhook signature verification failed:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as Stripe.Checkout.Session;
          const schoolId = session.metadata?.schoolId;
          const plan = session.metadata?.plan;

          if (!schoolId || !plan) {
            console.error("Missing metadata in checkout session");
            break;
          }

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
                plan: plan,
                status: "active",
                stripeCustomerId: session.customer as string,
                stripeSubscriptionId: session.subscription as string,
                limits: PLAN_LIMITS[plan],
              },
            });
          } else {
            await payload.create({
              collection: "billing",
              data: {
                school: schoolId,
                plan: plan,
                status: "active",
                stripeCustomerId: session.customer as string,
                stripeSubscriptionId: session.subscription as string,
                limits: PLAN_LIMITS[plan],
                usage: {
                  currentPages: 0,
                  currentMedia: 0,
                  currentUsers: 0,
                },
              },
            });
          }

          console.log(`Checkout completed for school ${schoolId}, plan: ${plan}`);
          break;
        }

        case "customer.subscription.updated": {
          const subscription = event.data.object as Stripe.Subscription;
          const customerId = subscription.customer as string;

          const billing = await payload.find({
            collection: "billing",
            where: { stripeCustomerId: { equals: customerId } },
            limit: 1,
          });

          if (billing.docs[0]) {
            const renewalDate = new Date(subscription.current_period_end * 1000);

            await payload.update({
              collection: "billing",
              id: billing.docs[0].id,
              data: {
                status: subscription.status as any,
                renewalDate: renewalDate.toISOString(),
              },
            });

            console.log(`Subscription updated for customer ${customerId}`);
          }
          break;
        }

        case "customer.subscription.deleted": {
          const subscription = event.data.object as Stripe.Subscription;
          const customerId = subscription.customer as string;

          const billing = await payload.find({
            collection: "billing",
            where: { stripeCustomerId: { equals: customerId } },
            limit: 1,
          });

          if (billing.docs[0]) {
            await payload.update({
              collection: "billing",
              id: billing.docs[0].id,
              data: {
                plan: "free",
                status: "canceled",
                stripeSubscriptionId: "",
                limits: PLAN_LIMITS.free,
              },
            });

            console.log(`Subscription canceled for customer ${customerId}`);
          }
          break;
        }

        case "invoice.paid": {
          const invoice = event.data.object as Stripe.Invoice;
          const customerId = invoice.customer as string;

          const billing = await payload.find({
            collection: "billing",
            where: { stripeCustomerId: { equals: customerId } },
            limit: 1,
          });

          if (billing.docs[0]) {
            await payload.create({
              collection: "invoices",
              data: {
                school: billing.docs[0].school,
                billing: billing.docs[0].id,
                invoiceNumber: invoice.number || `INV-${Date.now()}`,
                stripeInvoiceId: invoice.id,
                amount: invoice.amount_paid,
                currency: invoice.currency,
                status: "paid",
                periodStart: new Date(invoice.period_start * 1000).toISOString(),
                periodEnd: new Date(invoice.period_end * 1000).toISOString(),
                paidAt: new Date(invoice.status_transitions.paid_at! * 1000).toISOString(),
                invoiceUrl: invoice.hosted_invoice_url || "",
                invoicePdf: invoice.invoice_pdf || "",
              },
            });

            console.log(`Invoice created for customer ${customerId}`);
          }
          break;
        }

        case "invoice.payment_failed": {
          const invoice = event.data.object as Stripe.Invoice;
          const customerId = invoice.customer as string;

          const billing = await payload.find({
            collection: "billing",
            where: { stripeCustomerId: { equals: customerId } },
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

            console.log(`Payment failed for customer ${customerId}`);
          }
          break;
        }

        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      res.status(200).json({ received: true });
    } catch (error) {
      console.error("Webhook processing error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  }
);

export default router;
