"use client";

import React, { useState, useEffect } from "react";
import { CreditCard, Check, AlertCircle, Download, ExternalLink, Building2, RefreshCw } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

interface BillingData {
  plan: string;
  status: string;
  provider: string;
  paymentMethod?: string;
  mandateStatus?: string;
  renewalDate?: string;
  limits: {
    maxPages: number;
    maxMedia: number;
    maxUsers: number;
    analyticsEnabled: boolean;
    eventsEnabled: boolean;
    premiumTemplatesEnabled: boolean;
  };
  usage: {
    currentPages: number;
    currentMedia: number;
    currentUsers: number;
  };
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  invoiceUrl: string;
  invoicePdf: string;
}

export default function BillingPage({ params }: { params: { schoolId: string } }) {
  const [billing, setBilling] = useState<BillingData | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [activeProvider, setActiveProvider] = useState<"stripe" | "gocardless">("stripe");
  const [showProviderSwitch, setShowProviderSwitch] = useState(false);

  useEffect(() => {
    loadBillingData();
    loadInvoices();
  }, [params.schoolId]);

  const loadBillingData = async () => {
    try {
      const data = await apiClient.getBilling(params.schoolId);
      setBilling(data);
      setActiveProvider(data.provider || "stripe");
    } catch (error) {
      console.error("Failed to load billing data:", error);
    } finally {
      setLoading(false);
    }
  };

  const loadInvoices = async () => {
    try {
      const data = await apiClient.getInvoices(params.schoolId);
      setInvoices(data.docs || []);
    } catch (error) {
      console.error("Failed to load invoices:", error);
    }
  };

  const handleUpgradeStripe = async (plan: string) => {
    setProcessing(true);
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error("Stripe failed to load");
      }

      const { sessionId } = await apiClient.createCheckoutSession(params.schoolId, plan);
      await stripe.redirectToCheckout({ sessionId });
    } catch (error) {
      console.error("Upgrade failed:", error);
      alert("Failed to start checkout. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleSetupGoCardless = async () => {
    setProcessing(true);
    try {
      const { redirectUrl } = await apiClient.createGoCardlessMandate(params.schoolId);
      window.location.href = redirectUrl;
    } catch (error) {
      console.error("GoCardless setup failed:", error);
      alert("Failed to setup Direct Debit. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleUpgradeGoCardless = async (plan: string) => {
    setProcessing(true);
    try {
      await apiClient.createGoCardlessSubscription(params.schoolId, plan);
      alert("Subscription created! Your first payment will be processed in 2-5 business days.");
      await loadBillingData();
    } catch (error) {
      console.error("Upgrade failed:", error);
      alert("Failed to create subscription. Please ensure your Direct Debit mandate is active.");
    } finally {
      setProcessing(false);
    }
  };

  const handleManageBilling = async () => {
    setProcessing(true);
    try {
      const { url } = await apiClient.manageBilling(params.schoolId);
      window.location.href = url;
    } catch (error) {
      console.error("Failed to open billing portal:", error);
      alert("Failed to open billing portal. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  const handleSwitchProvider = async (newProvider: "stripe" | "gocardless") => {
    const confirmMessage = newProvider === "gocardless"
      ? "Switching to Direct Debit will require setting up a new mandate. Your current Stripe subscription will remain active until you complete the switch. Continue?"
      : "Switching to Card payments will require setting up a new payment method. Your current Direct Debit mandate will remain for future use. Continue?";

    if (!confirm(confirmMessage)) {
      return;
    }

    setActiveProvider(newProvider);
    setShowProviderSwitch(false);
  };

  const plans = [
    {
      name: "Free",
      value: "free",
      price: "$0",
      features: [
        "10 pages maximum",
        "100MB media storage",
        "3 users",
        "Basic templates",
        "Community support",
      ],
      current: billing?.plan === "free",
    },
    {
      name: "Basic School",
      value: "basic",
      price: activeProvider === "stripe" ? "$29" : "£29",
      features: [
        "50 pages",
        "1GB media storage",
        "10 users",
        "Analytics dashboard",
        "Events calendar",
        "Email support",
      ],
      current: billing?.plan === "basic",
      popular: true,
    },
    {
      name: "Premium School",
      value: "premium",
      price: activeProvider === "stripe" ? "$99" : "£99",
      features: [
        "Unlimited pages",
        "10GB media storage",
        "Unlimited users",
        "Advanced analytics",
        "Events calendar",
        "Premium templates",
        "Priority support",
      ],
      current: billing?.plan === "premium",
    },
  ];

  if (loading) {
    return <div>Loading billing information...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <CreditCard className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Billing & Subscription</h1>
        </div>
        <button
          onClick={() => setShowProviderSwitch(!showProviderSwitch)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          Switch Payment Method
        </button>
      </div>

      {showProviderSwitch && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-blue-900 mb-4">Choose Payment Method</h3>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleSwitchProvider("stripe")}
              className={`p-4 rounded-lg border-2 transition-all ${
                activeProvider === "stripe"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">Credit Card (Stripe)</div>
                  <div className="text-sm text-muted-foreground">Instant activation</div>
                </div>
              </div>
            </button>
            <button
              onClick={() => handleSwitchProvider("gocardless")}
              className={`p-4 rounded-lg border-2 transition-all ${
                activeProvider === "gocardless"
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-semibold">Direct Debit (GoCardless)</div>
                  <div className="text-sm text-muted-foreground">2-5 days to activate</div>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {billing?.status === "past_due" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Payment Failed</h3>
              <p className="text-sm text-red-700 mb-3">
                Your recent payment was unsuccessful. Please update your payment method to continue using premium features.
              </p>
              <button
                onClick={handleManageBilling}
                disabled={processing}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors text-sm disabled:opacity-50"
              >
                <ExternalLink className="h-4 w-4" />
                Update Payment Method
              </button>
            </div>
          </div>
        </div>
      )}

      {activeProvider === "gocardless" && billing?.mandateStatus === "pending" && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-1">Mandate Pending</h3>
              <p className="text-sm text-yellow-700">
                Your Direct Debit mandate is being processed. This typically takes 2-5 business days. You will be notified when it becomes active.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-border rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Current Plan</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-foreground capitalize">{billing?.plan || "Free"}</p>
            <p className="text-sm text-muted-foreground mt-1">
              Status: <span className="capitalize">{billing?.status || "Active"}</span>
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Payment Method: <span className="capitalize">{billing?.paymentMethod === "direct_debit" ? "Direct Debit" : "Credit Card"}</span>
            </p>
            {billing?.renewalDate && (
              <p className="text-sm text-muted-foreground mt-1">
                Renews on: {new Date(billing.renewalDate).toLocaleDateString()}
              </p>
            )}
          </div>
          {billing?.plan !== "free" && (
            <button
              onClick={handleManageBilling}
              disabled={processing}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-accent transition-colors disabled:opacity-50"
            >
              <ExternalLink className="h-4 w-4" />
              Manage Subscription
            </button>
          )}
        </div>
      </div>

      {activeProvider === "gocardless" && !billing?.gcMandateId && (
        <div className="bg-white border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Direct Debit (GoCardless)</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Set up Direct Debit to pay via bank transfer. SEPA payments typically take 2-5 business days to process.
          </p>
          <button
            onClick={handleSetupGoCardless}
            disabled={processing}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            <Building2 className="h-4 w-4" />
            {processing ? "Setting up..." : "Set Up Direct Debit"}
          </button>
        </div>
      )}

      {activeProvider === "gocardless" && billing?.gcMandateId && (
        <div className="bg-white border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Direct Debit Status</h2>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
              billing.mandateStatus === "active" ? "bg-green-100 text-green-700" :
              billing.mandateStatus === "pending" ? "bg-yellow-100 text-yellow-700" :
              "bg-red-100 text-red-700"
            }`}>
              {billing.mandateStatus === "active" ? "Active" :
               billing.mandateStatus === "pending" ? "Pending (2-5 days)" :
               "Failed"}
            </div>
            {billing.mandateStatus === "active" && (
              <Check className="h-5 w-5 text-green-600" />
            )}
          </div>
        </div>
      )}

      <div className="bg-white border border-border rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Usage Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Pages</span>
              <span className="text-sm font-medium text-foreground">
                {billing?.usage.currentPages || 0} / {billing?.limits.maxPages === -1 ? "∞" : billing?.limits.maxPages}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${billing?.limits.maxPages === -1 ? 20 : Math.min(((billing?.usage.currentPages || 0) / (billing?.limits.maxPages || 1)) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Media Storage</span>
              <span className="text-sm font-medium text-foreground">
                {billing?.usage.currentMedia || 0}MB / {billing?.limits.maxMedia === -1 ? "∞" : `${billing?.limits.maxMedia}MB`}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${billing?.limits.maxMedia === -1 ? 20 : Math.min(((billing?.usage.currentMedia || 0) / (billing?.limits.maxMedia || 1)) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Users</span>
              <span className="text-sm font-medium text-foreground">
                {billing?.usage.currentUsers || 0} / {billing?.limits.maxUsers === -1 ? "∞" : billing?.limits.maxUsers}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{
                  width: `${billing?.limits.maxUsers === -1 ? 20 : Math.min(((billing?.usage.currentUsers || 0) / (billing?.limits.maxUsers || 1)) * 100, 100)}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Available Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.value}
              className={`relative bg-white border rounded-lg p-6 ${
                plan.popular ? "border-primary shadow-lg" : "border-border"
              } ${plan.current ? "ring-2 ring-primary" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white">
                    Most Popular
                  </span>
                </div>
              )}
              {plan.current && (
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                    <Check className="h-3 w-3" />
                    Current
                  </div>
                </div>
              )}
              <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                {plan.value !== "free" && <span className="text-muted-foreground">/month</span>}
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              {!plan.current && plan.value !== "free" && (
                <button
                  onClick={() => activeProvider === "stripe" ? handleUpgradeStripe(plan.value) : handleUpgradeGoCardless(plan.value)}
                  disabled={processing || (activeProvider === "gocardless" && billing?.mandateStatus !== "active")}
                  className="w-full px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {processing ? "Processing..." : "Upgrade"}
                </button>
              )}
              {plan.value === "free" && !plan.current && (
                <button
                  disabled
                  className="w-full px-4 py-2 rounded-lg border border-border text-muted-foreground bg-gray-50 cursor-not-allowed"
                >
                  Contact Support to Downgrade
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Billing History</h2>
        </div>
        {invoices.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No invoices yet. Your billing history will appear here.
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Invoice</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Date</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-t border-border hover:bg-muted/50">
                  <td className="px-6 py-4 text-sm text-foreground">{invoice.invoiceNumber}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(invoice.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground font-medium">
                    ${(invoice.amount / 100).toFixed(2)} {invoice.currency.toUpperCase()}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        invoice.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : invoice.status === "open"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-right">
                    {invoice.invoicePdf && (
                      <a
                        href={invoice.invoicePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-colors"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
