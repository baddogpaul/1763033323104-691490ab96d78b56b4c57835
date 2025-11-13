# Billing & Subscription System Documentation

## Overview

The Billing & Subscription system provides comprehensive payment processing, subscription management, and feature gating for the multi-tenant school CMS using **dual-provider integration**: Stripe (credit cards) and GoCardless (SEPA Direct Debit).

## Multi-Provider Architecture

### Supported Payment Providers

**1. Stripe (Credit Card)**
- Instant activation
- Worldwide coverage
- Card payments (Visa, Mastercard, Amex)
- Immediate subscription access
- Real-time payment confirmation

**2. GoCardless (Direct Debit)**
- SEPA Direct Debit for European customers
- Bank transfer payments
- Lower transaction fees
- 2-5 business day processing time
- Automatic recurring payments

### Provider Selection Strategy

**When to Use Stripe:**
- Immediate access required
- International customers outside SEPA zone
- Customers prefer credit card payments
- One-time or trial subscriptions

**When to Use GoCardless:**
- European SEPA zone customers
- Preference for bank transfers
- Lower processing fees required
- Established business with predictable cashflow

## Subscription Tiers

### Free Plan (Demo)
**Price:** $0/month

**Features:**
- 10 pages maximum
- 100MB media storage
- 3 users
- Basic templates only
- Community support
- No analytics
- No events calendar

**Use Case:** Schools testing the platform or with minimal needs

### Basic School Plan
**Price:** $29/month (USD via Stripe) or £29/month (GBP via GoCardless)

**Features:**
- 50 pages
- 1GB media storage
- 10 users
- Analytics dashboard
- Events calendar
- All basic templates
- Email support

**Use Case:** Small to medium schools with standard website needs

### Premium School Plan
**Price:** $99/month (USD via Stripe) or £99/month (GBP via GoCardless)

**Features:**
- Unlimited pages
- 10GB media storage
- Unlimited users
- Advanced analytics
- Events calendar
- Premium templates
- Priority support
- Custom branding options

**Use Case:** Large schools or districts requiring full functionality

## Data Models

### Billing Collection (Extended)

```typescript
{
  school: Relationship<School>,
  plan: "free" | "basic" | "premium",
  status: "active" | "trialing" | "past_due" | "canceled" | "incomplete" | "pending_mandate",
  provider: "stripe" | "gocardless",
  paymentMethod: "card" | "direct_debit",
  // Stripe Fields
  stripeCustomerId: string,
  stripeSubscriptionId: string,
  // GoCardless Fields
  gcCustomerId: string,
  gcMandateId: string,
  gcSubscriptionId: string,
  mandateStatus: "pending" | "active" | "failed" | "cancelled",
  renewalDate: Date,
  trialEndsAt: Date,
  limits: {
    maxPages: number,
    maxMedia: number,
    maxUsers: number,
    analyticsEnabled: boolean,
    eventsEnabled: boolean,
    premiumTemplatesEnabled: boolean
  },
  usage: {
    currentPages: number,
    currentMedia: number,
    currentUsers: number
  },
  createdAt: Date,
  updatedAt: Date
}
```

**New Field Explanations:**
- `provider`: Active payment provider ("stripe" or "gocardless")
- `paymentMethod`: Payment type ("card" or "direct_debit")
- `gcCustomerId`: GoCardless customer identifier
- `gcMandateId`: Direct Debit mandate reference
- `gcSubscriptionId`: Active GoCardless subscription ID
- `mandateStatus`: Mandate approval status (SEPA approval takes 2-5 days)

## GoCardless Integration

### Setup Requirements

**Environment Variables:**
```bash
GC_ACCESS_TOKEN=your_gocardless_access_token
GC_WEBHOOK_SECRET=your_gocardless_webhook_secret
GC_ENVIRONMENT=sandbox  # or "live" for production
```

**Package Installation:**
```bash
npm install gocardless-nodejs
```

### GoCardless Flow

**1. Customer Creation:**
- Create GoCardless customer with school details
- Store `gcCustomerId` in billing record
- Link customer to school metadata

**2. Mandate Creation (SEPA Authorization):**
```javascript
POST /billing/gocardless/createMandate
Body: { schoolId: "school_id" }

Response: {
  redirectUrl: "https://pay.gocardless.com/flow/...",
  flowId: "RE..."
}
```

**Process:**
- User redirected to GoCardless hosted page
- Bank account details entered
- SEPA mandate created and submitted
- User redirected back to application
- Mandate status: "pending" (awaits bank approval)

**3. Mandate Completion (2-5 Business Days):**
- Bank processes and approves mandate
- Webhook: `mandates.created` or `mandates.submitted`
- Status updated to "active"
- Ready for subscription creation

**4. Subscription Creation:**
```javascript
POST /billing/gocardless/createSubscription
Body: {
  schoolId: "school_id",
  plan: "basic" | "premium"
}

Response: {
  subscriptionId: "SB...",
  message: "Subscription created successfully"
}
```

**5. Payment Collection:**
- GoCardless automatically debits bank account monthly
- First payment: 2-5 business days after subscription
- Subsequent payments: on renewal date
- Webhook: `payments.confirmed` when successful

### SEPA Direct Debit Timelines

**Mandate Approval:**
- Submission to bank: Immediate
- Bank processing: 2-5 business days
- Total time to active: 2-5 business days

**Payment Processing:**
- Payment instruction sent: 3 business days before charge date
- Customer notification: 3 business days advance notice
- Bank debit: On scheduled charge date
- Confirmation: 1-2 business days after charge

**Timeline Example:**
- Day 0: User sets up mandate
- Day 1-5: Bank approves mandate
- Day 5: Subscription created
- Day 8: Payment instruction sent
- Day 11: Bank account debited
- Day 12-13: Payment confirmed

## Stripe vs GoCardless Comparison

| Feature | Stripe | GoCardless |
|---------|--------|------------|
| Payment Method | Credit/Debit Card | Bank Transfer (SEPA) |
| Activation Time | Instant | 2-5 business days |
| Transaction Fee | ~2.9% + $0.30 | ~1% (lower fees) |
| Coverage | Worldwide | SEPA zone (Europe) |
| Refund Process | Immediate | 3-5 business days |
| Failed Payment | Retry automatically | Customer contacted |
| Best For | Immediate access | Lower fees, recurring |

## Webhook Event Handling

### GoCardless Webhooks

**Endpoint:** `POST /gocardless/webhooks`

**Supported Events:**

**1. mandates.created / mandates.submitted**
- Triggered when mandate approved by bank
- Updates `mandateStatus` to "active"
- Enables subscription creation

**2. mandates.failed**
- Triggered when bank rejects mandate
- Updates `mandateStatus` to "failed"
- Sets billing status to "past_due"
- Notifies user to retry setup

**3. mandates.cancelled**
- Triggered when mandate cancelled
- Updates `mandateStatus` to "cancelled"
- Prevents future payments

**4. payments.created**
- Triggered when payment initiated
- Records payment attempt

**5. payments.confirmed**
- Triggered when payment successful (1-2 days after debit)
- Creates invoice record
- Updates billing status to "active"
- Activates subscription features

**6. payments.failed**
- Triggered when payment fails
- Updates billing status to "past_due"
- Initiates retry logic
- Notifies customer

**7. subscriptions.created**
- Triggered when subscription activated
- Updates plan and limits
- Stores `gcSubscriptionId`

**8. subscriptions.cancelled**
- Triggered when subscription ends
- Downgrades to free plan
- Clears subscription ID
- Maintains customer and mandate for reactivation

### Webhook Security

**GoCardless Signature Verification:**
```javascript
const crypto = require("crypto");

function verifyWebhookSignature(payload, signature, secret) {
  const computedSignature = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
  return computedSignature === signature;
}
```

**Implementation:**
- Verify `webhook-signature` header
- Compare with computed HMAC signature
- Reject if signatures do not match
- Log all webhook events for audit

## API Endpoints

### GoCardless Endpoints

**POST /billing/gocardless/createCustomer**
- Creates GoCardless customer
- Parameters: schoolId, email, firstName, lastName, address details
- Returns: customerId

**POST /billing/gocardless/createMandate**
- Initiates mandate flow
- Parameters: schoolId
- Returns: redirectUrl (GoCardless hosted page)

**POST /billing/gocardless/completeMandate**
- Completes mandate after redirect
- Parameters: schoolId, redirectFlowId
- Returns: mandateId

**POST /billing/gocardless/createSubscription**
- Creates recurring subscription
- Parameters: schoolId, plan
- Requires: Active mandate
- Returns: subscriptionId

**POST /gocardless/webhooks**
- Receives GoCardless webhook events
- Validates signature
- Processes mandate and payment events
- Updates database

### Unified Billing Endpoints (Provider-Agnostic)

**GET /billing/:schoolId**
- Retrieves billing information
- Returns provider, payment method, mandate status
- Works for both Stripe and GoCardless

**POST /billing/check-limits**
- Validates resource creation
- Enforces limits regardless of provider
- Returns allowed status

## Customer Management

### Switching Between Providers

**From Stripe to GoCardless:**
1. User initiates provider switch
2. Warning: "Current Stripe subscription remains active until mandate approved"
3. Create GoCardless customer and mandate
4. Wait for mandate approval (2-5 days)
5. Create GoCardless subscription
6. Cancel Stripe subscription
7. Update `provider` to "gocardless"

**From GoCardless to Stripe:**
1. User initiates provider switch
2. Warning: "Mandate will remain for future use"
3. Create Stripe checkout session
4. User completes payment
5. Stripe subscription activated immediately
6. GoCardless subscription cancelled (mandate kept)
7. Update `provider` to "stripe"

**Best Practice:**
- Keep both provider credentials active
- Maintain historical data for both
- Allow seamless switching
- Preserve mandate/customer IDs for reactivation

## Error Handling

### GoCardless-Specific Errors

**Mandate Failures:**
- **Invalid Bank Details:** User re-enters information
- **Bank Rejection:** Try different bank or payment method
- **Timeout:** Restart mandate flow

**Payment Failures:**
- **Insufficient Funds:** Retry in 3 days, notify customer
- **Account Closed:** Request new mandate
- **Mandate Cancelled:** User must reauthorize

**Subscription Errors:**
- **No Active Mandate:** Redirect to mandate creation
- **Invalid Amount:** Verify plan pricing
- **Mandate Pending:** Wait for bank approval

### Unified Error Responses

```javascript
{
  error: "Error message",
  provider: "stripe" | "gocardless",
  retryable: true | false,
  action: "retry" | "contact_support" | "update_payment"
}
```

## Feature Gating (Provider-Independent)

Feature gating works identically regardless of payment provider:

**Server-Side Enforcement:**
- Checks `billing.limits` object
- Enforces restrictions on Pages, Media, Users
- Provider-agnostic (same limits for Stripe/GoCardless)

**Client-Side Component:**
```jsx
<FeatureGate schoolId={schoolId} feature="analytics">
  <AnalyticsDashboard />
</FeatureGate>
```

**Behavior:**
- Fetches billing data
- Checks feature flag (provider-independent)
- Shows upgrade prompt if locked
- Links to billing page (shows active provider options)

## Admin Dashboard Integration

### Provider Selection UI

**Billing Page Additions:**

**1. Provider Switch Section:**
- Toggle between Stripe and GoCardless
- Shows current active provider
- Warning message when switching
- Immediate for Stripe, 2-5 days for GoCardless

**2. Direct Debit Section (GoCardless):**
- "Set Up Direct Debit" button
- Mandate status display:
  - Pending (yellow badge with timer)
  - Active (green badge with checkmark)
  - Failed (red badge with error)
- Mandate approval timeline info

**3. Payment History:**
- Combined invoice table
- Shows both Stripe and GoCardless transactions
- Provider identifier in invoice number (STRIPE-xxx or GC-xxx)

## Testing

### GoCardless Test Mode

**Test Bank Details:**
```
Sort Code: 20-00-00
Account Number: 55779911
```

**Test Webhooks:**
- Use GoCardless webhook tester
- Simulate mandate approval
- Test payment confirmation
- Verify failure scenarios

**Test Scenarios:**
1. Mandate creation and approval
2. Subscription setup with active mandate
3. Payment confirmation (2-5 day delay simulation)
4. Payment failure handling
5. Mandate cancellation
6. Provider switching

### Multi-Provider QA Checklist

**Provider Integration:**
- [ ] Stripe checkout works
- [ ] GoCardless mandate creation works
- [ ] Mandate status updates correctly
- [ ] Subscriptions created on both providers
- [ ] Webhooks processed for both
- [ ] Provider switching functional

**SEPA Timeline:**
- [ ] Pending mandate shows 2-5 day notice
- [ ] Active mandate enables subscription
- [ ] First payment processes correctly
- [ ] Renewal payments automatic

**Error Handling:**
- [ ] Failed mandate shows clear error
- [ ] Payment failures trigger retry
- [ ] User notified of issues
- [ ] Support contact available

## Troubleshooting

### GoCardless Issues

**Issue: Mandate stuck in pending**
**Cause:** Bank has not approved yet
**Solution:** 
1. Verify 2-5 business days have passed
2. Check GoCardless dashboard for status
3. Contact GoCardless support if delayed

**Issue: Subscription creation fails**
**Cause:** Mandate not active
**Solution:**
1. Check `mandateStatus` in billing record
2. Ensure status is "active"
3. Wait for bank approval if still pending

**Issue: Payment not confirmed**
**Cause:** SEPA processing delay
**Solution:**
1. Payments take 1-2 days to confirm after debit
2. Check GoCardless dashboard
3. Verify webhook received and processed

**Issue: Provider switch not working**
**Cause:** Incomplete setup on new provider
**Solution:**
1. Verify new provider credentials configured
2. Complete mandate/checkout on new provider
3. Ensure old subscription cancelled

## Integration Checklist

**Backend:**
- [x] Extended Billing collection with provider fields
- [x] GoCardless customer creation endpoint
- [x] GoCardless mandate flow endpoints
- [x] GoCardless subscription endpoints
- [x] GoCardless webhook handler
- [x] Multi-provider route registration
- [ ] GoCardless account configured
- [ ] Environment variables set (GC_ACCESS_TOKEN, GC_WEBHOOK_SECRET)
- [ ] Webhook endpoint registered in GoCardless dashboard

**Frontend:**
- [x] Provider selection UI
- [x] Direct Debit setup flow
- [x] Mandate status display
- [x] Provider switching with warnings
- [x] Combined payment history
- [x] API client methods for GoCardless

**Documentation:**
- [x] GoCardless integration guide
- [x] SEPA timeline documentation
- [x] Provider comparison table
- [x] Troubleshooting mandates
- [x] Testing guide updates

## Next Steps

1. **Configure GoCardless Account:**
   - Create account at gocardless.com
   - Enable SEPA Direct Debit
   - Create webhook endpoint
   - Test with sandbox environment

2. **Set Environment Variables:**
   - Add GC_ACCESS_TOKEN to backend .env
   - Add GC_WEBHOOK_SECRET
   - Configure GC_ENVIRONMENT (sandbox/live)

3. **Test Multi-Provider Flow:**
   - Complete Stripe checkout
   - Complete GoCardless mandate
   - Create subscriptions on both
   - Verify webhooks process correctly
   - Test provider switching

4. **Monitor SEPA Timelines:**
   - Track mandate approval times
   - Monitor payment confirmation delays
   - Optimize user communication
   - Set proper expectations in UI

## Support

For billing issues:
1. Check provider dashboard (Stripe or GoCardless)
2. Review webhook event logs
3. Verify environment configuration
4. Test with provider CLI tools
5. Contact provider support (Stripe or GoCardless)
