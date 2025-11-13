# Billing & Subscription Integration Checklist

## Backend Integration
- [x] Billing collection created with proper schema
- [x] Invoices collection created with proper schema
- [x] Collections registered in payload.config.ts
- [x] Billing routes created (/billing/createCheckout, /billing/manage, etc.)
- [x] Stripe webhook handler created (/stripe/webhooks)
- [x] Plan limit hooks implemented (checkPlanLimits.ts)
- [x] Usage tracking hooks implemented (updateUsage.ts)
- [x] Hooks registered on Pages, Users, and Media collections
- [x] Server configured with billing and webhook routes
- [x] Environment variables documented (.env.example)
- [x] Package dependencies added (stripe)

## Frontend Integration
- [x] Billing dashboard page created
- [x] FeatureGate component created
- [x] API client methods added (getBilling, createCheckout, etc.)
- [x] Sidebar updated with billing link
- [x] Analytics page wrapped with FeatureGate
- [x] Events page wrapped with FeatureGate
- [x] Stripe.js integration configured
- [x] Environment variables documented (.env.example)

## Configuration Required (Manual Steps)
- [ ] Create Stripe account (https://stripe.com)
- [ ] Configure Stripe products and pricing
- [ ] Set up webhook endpoint in Stripe dashboard
- [ ] Add STRIPE_SECRET_KEY to backend .env
- [ ] Add STRIPE_WEBHOOK_SECRET to backend .env
- [ ] Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to dashboard .env
- [ ] Test checkout flow with test cards
- [ ] Test webhook processing
- [ ] Verify feature gating works correctly
- [ ] Validate usage limits enforcement

## Testing Scenarios
- [ ] Free plan auto-created for new schools
- [ ] Checkout session creates successfully
- [ ] Payment success updates billing record
- [ ] Stripe webhooks process correctly
- [ ] Invoice records created on payment
- [ ] Subscription cancellation downgrades plan
- [ ] Analytics blocked on free plan
- [ ] Events blocked on free plan
- [ ] Premium templates blocked on basic plan
- [ ] Page creation blocked at limit
- [ ] Media upload blocked at limit
- [ ] User creation blocked at limit

## Documentation
- [x] Architecture documented (billing.md)
- [x] Integration checklist created
- [x] Environment variables documented
- [x] API endpoints documented
- [x] Webhook events documented

## Next Steps for Developer
1. Install backend dependencies: `cd backend && pnpm install`
2. Install dashboard dependencies: `cd admin-dashboard && pnpm install`
3. Configure .env files based on .env.example
4. Create Stripe account and products
5. Configure webhook endpoint
6. Start backend: `npm run dev`
7. Start dashboard: `npm run dev`
8. Test complete checkout flow
