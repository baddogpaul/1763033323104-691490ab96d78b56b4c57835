# Billing API Reference

## Billing Endpoints

### GET /billing/:schoolId
Retrieve billing information for a school.

**Parameters:**
- `schoolId` (path): School ID

**Response:**
```json
{
  "id": "billing_id",
  "school": "school_id",
  "plan": "basic",
  "status": "active",
  "stripeCustomerId": "cus_...",
  "stripeSubscriptionId": "sub_...",
  "renewalDate": "2024-04-01T00:00:00.000Z",
  "limits": {
    "maxPages": 50,
    "maxMedia": 1000,
    "maxUsers": 10,
    "analyticsEnabled": true,
    "eventsEnabled": true,
    "premiumTemplatesEnabled": false
  },
  "usage": {
    "currentPages": 12,
    "currentMedia": 245,
    "currentUsers": 5
  }
}
```

### POST /billing/createCheckout
Create a Stripe Checkout session for plan upgrade.

**Body:**
```json
{
  "schoolId": "school_id",
  "plan": "basic" | "premium"
}
```

**Response:**
```json
{
  "sessionId": "cs_...",
  "url": "https://checkout.stripe.com/..."
}
```

### POST /billing/manage
Create a Stripe Customer Portal session for subscription management.

**Body:**
```json
{
  "schoolId": "school_id"
}
```

**Response:**
```json
{
  "url": "https://billing.stripe.com/..."
}
```

### GET /billing/:schoolId/invoices
Retrieve invoice history for a school.

**Parameters:**
- `schoolId` (path): School ID

**Response:**
```json
{
  "docs": [
    {
      "id": "invoice_id",
      "school": "school_id",
      "invoiceNumber": "INV-001",
      "stripeInvoiceId": "in_...",
      "amount": 2900,
      "currency": "usd",
      "status": "paid",
      "periodStart": "2024-03-01T00:00:00.000Z",
      "periodEnd": "2024-03-31T23:59:59.999Z",
      "paidAt": "2024-03-01T12:00:00.000Z",
      "invoiceUrl": "https://...",
      "invoicePdf": "https://..."
    }
  ],
  "totalDocs": 1
}
```

### POST /billing/check-limits
Check if resource creation is allowed under current plan limits.

**Body:**
```json
{
  "schoolId": "school_id",
  "resource": "pages" | "media" | "users"
}
```

**Response:**
```json
{
  "allowed": true,
  "message": "Within page limit",
  "current": 12,
  "limit": 50
}
```

## Webhook Events

### POST /stripe/webhooks
Handle Stripe webhook events (signature verification required).

**Supported Events:**
- `checkout.session.completed`: Subscription created/upgraded
- `customer.subscription.updated`: Subscription status changed
- `customer.subscription.deleted`: Subscription canceled
- `invoice.paid`: Payment successful, invoice created
- `invoice.payment_failed`: Payment failed, status updated

**Headers:**
- `stripe-signature`: Webhook signature for verification

## Plan Limits

### Free Plan
- Max Pages: 10
- Max Media: 100 MB
- Max Users: 3
- Analytics: Disabled
- Events: Disabled
- Premium Templates: Disabled

### Basic Plan ($29/month)
- Max Pages: 50
- Max Media: 1000 MB (1 GB)
- Max Users: 10
- Analytics: Enabled
- Events: Enabled
- Premium Templates: Disabled

### Premium Plan ($99/month)
- Max Pages: Unlimited (-1)
- Max Media: 10000 MB (10 GB)
- Max Users: Unlimited (-1)
- Analytics: Enabled
- Events: Enabled
- Premium Templates: Enabled
