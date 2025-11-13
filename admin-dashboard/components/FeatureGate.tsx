"use client";

import React, { useEffect, useState } from "react";
import { AlertCircle, Lock } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

interface FeatureGateProps {
  schoolId: string;
  feature: "analytics" | "events" | "premiumTemplates" | "aiAssistants";
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export default function FeatureGate({ schoolId, feature, children, fallback }: FeatureGateProps) {
  const [hasAccess, setHasAccess] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkFeatureAccess();
  }, [schoolId, feature]);

  const checkFeatureAccess = async () => {
    try {
      const billing = await apiClient.getBilling(schoolId);
      const featureMap = {
        analytics: billing.limits.analyticsEnabled,
        events: billing.limits.eventsEnabled,
        premiumTemplates: billing.limits.premiumTemplatesEnabled,
        aiAssistants: billing.limits.aiAssistantsEnabled,
      };

      setHasAccess(featureMap[feature] || false);
    } catch (error) {
      console.error("Failed to check feature access:", error);
      setHasAccess(false);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!hasAccess) {
    if (fallback) {
      return <>{fallback}</>;
    }

    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <Lock className="h-5 w-5 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-1">Premium Feature</h3>
            <p className="text-sm text-yellow-700 mb-3">
              This feature is only available on paid plans. Upgrade to unlock {feature}.
            </p>
            <a
              href={`/dashboard/${schoolId}/billing`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-yellow-600 text-white hover:bg-yellow-700 transition-colors text-sm"
            >
              View Plans
            </a>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
