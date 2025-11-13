# Billing & Subscription Testing Guide

## Test Cards (Stripe Test Mode)

### Successful Payments
- **Card:** 4242 4242 4242 4242
- **Expiry:** Any future date
- **CVC:** Any 3 digits
- **ZIP:** Any 5 digits

### Declined Payments
- **Card:** 4000 0000 0000 0002
- **Result:** Generic decline

### Requires Authentication
- **Card:** 4000 0025 0000 3155
- **Result:** 3D Secure authentication required

## Test Scenarios

### 1. New School Signup
**Steps:**
1. Create a new school
2. Navigate to billing page
3. Verify free plan is automatically assigned
4. Check default limits are applied
5. Verify usage counters are at 0

**Expected:**
- Billing record created with free plan
- All limits set correctly
- No Stripe customer ID yet

### 2. Plan Upgrade (Basic)
**Steps:**
1. Click "Upgrade" button on Basic plan
2. Complete checkout with test card 4242...
3. Verify redirect to billing page
4. Check billing record updated
5. Verify new limits applied

**Expected:**
- Stripe customer created
- Subscription created
- Plan changed to "basic"
- Limits updated to basic tier
- Analytics unlocked
- Events unlocked

### 3. Plan Upgrade (Premium)
**Steps:**
1. Click "Upgrade" button on Premium plan
2. Complete checkout with test card 4242...
3. Verify redirect to billing page
4. Check billing record updated
5. Verify unlimited limits

**Expected:**
- Plan changed to "premium"
- maxPages = -1 (unlimited)
- maxUsers = -1 (unlimited)
- Premium templates unlocked

### 4. Payment Failure
**Steps:**
1. Start checkout session
2. Use declined card 4000 0000 0000 0002
3. Verify error message displayed
4. Check billing status

**Expected:**
- Checkout fails gracefully
- Billing record not updated
- User remains on current plan
- Clear error message shown

### 5. Subscription Cancellation
**Steps:**
1. Click "Manage Subscription"
2. Open Stripe Customer Portal
3. Cancel subscription
4. Wait for webhook processing
5. Check billing record

**Expected:**
- Status changed to "canceled"
- Plan downgraded to "free"
- Limits reset to free tier
- stripeSubscriptionId cleared

### 6. Webhook Processing
**Steps:**
1. Use Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe/webhooks`
2. Trigger test events
3. Verify webhook logs
4. Check database updates

**Events to Test:**
- checkout.session.completed
- customer.subscription.updated
- customer.subscription.deleted
- invoice.paid
- invoice.payment_failed

### 7. Feature Gating (Analytics)
**Steps:**
1. Login with free plan school
2. Navigate to analytics page
3. Verify upgrade prompt shown
4. Upgrade to basic plan
5. Refresh analytics page
6. Verify analytics dashboard visible

**Expected:**
- Free plan: Upgrade prompt displayed
- Basic plan: Full analytics access

### 8. Feature Gating (Events)
**Steps:**
1. Login with free plan school
2. Navigate to events page
3. Verify upgrade prompt shown
4. Upgrade to basic plan
5. Refresh events page
6. Verify events calendar visible

**Expected:**
- Free plan: Upgrade prompt displayed
- Basic plan: Full events access

### 9. Usage Limit Enforcement (Pages)
**Steps:**
1. Create school on free plan (max 10 pages)
2. Create 10 pages
3. Attempt to create 11th page
4. Verify error message
5. Upgrade to basic plan
6. Create 11th page successfully

**Expected:**
- Page creation blocked at limit
- Clear error message with upgrade prompt
- After upgrade: creation allowed

### 10. Usage Limit Enforcement (Users)
**Steps:**
1. Create school on free plan (max 3 users)
2. Create 3 users
3. Attempt to create 4th user
4. Verify error message
5. Upgrade plan
6. Create 4th user successfully

**Expected:**
- User creation blocked at limit
- Error message with limit details
- After upgrade: creation allowed

### 11. Invoice Generation
**Steps:**
1. Complete subscription payment
2. Wait for webhook processing
3. Navigate to billing page
4. Check invoice history
5. Download invoice PDF

**Expected:**
- Invoice record created
- Correct amount and date
- PDF download link works
- Hosted invoice URL accessible

### 12. Renewal Date Tracking
**Steps:**
1. Create subscription
2. Check billing record
3. Verify renewalDate is set
4. Simulate subscription update
5. Verify renewalDate updated

**Expected:**
- Initial renewal date = current_period_end
- Updates reflect in database
- Displayed correctly in UI

## Automated Test Script

```javascript
// Run with: node test-billing.js

const testBillingFlow = async () => {
  // Test 1: Create school and check default billing
  const school = await createSchool({ name: "Test School" });
  const billing = await getBilling(school.id);
  assert(billing.plan === "free");
  assert(billing.limits.maxPages === 10);

  // Test 2: Upgrade to basic plan
  const checkout = await createCheckout(school.id, "basic");
  assert(checkout.url.includes("checkout.stripe.com"));

  // Test 3: Check limit enforcement
  for (let i = 0; i < 10; i++) {
    await createPage(school.id, { title: `Page ${i}` });
  }
  try {
    await createPage(school.id, { title: "Page 11" });
    throw new Error("Should have blocked page creation");
  } catch (err) {
    assert(err.message.includes("Page limit reached"));
  }

  console.log("All tests passed!");
};
```

## QA Checklist

- [ ] Free plan auto-created for new schools
- [ ] Checkout session redirects to Stripe
- [ ] Successful payment updates billing
- [ ] Failed payment shows error
- [ ] Webhook signature verified
- [ ] Subscription created event processed
- [ ] Subscription updated event processed
- [ ] Subscription deleted event processed
- [ ] Invoice created on payment
- [ ] Invoice PDF downloadable
- [ ] Analytics gated on free plan
- [ ] Events gated on free plan
- [ ] Premium templates gated on basic plan
- [ ] Page limit enforced correctly
- [ ] Media limit enforced correctly
- [ ] User limit enforced correctly
- [ ] Usage counters update in real-time
- [ ] Customer portal accessible
- [ ] Cancellation downgrades plan
- [ ] Renewal date displayed correctly
