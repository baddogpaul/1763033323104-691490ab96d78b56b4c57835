"use client";

import React from "react";
import FeatureGate from "@/components/FeatureGate";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <BarChart3 className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
      </div>

      <FeatureGate schoolId={params.schoolId} feature="analytics">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-border rounded-lg p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Total Visitors</h3>
            <p className="text-3xl font-bold text-foreground">12,543</p>
            <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
          </div>
          <div className="bg-white border border-border rounded-lg p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Page Views</h3>
            <p className="text-3xl font-bold text-foreground">45,231</p>
            <p className="text-sm text-green-600 mt-2">+8.2% from last month</p>
          </div>
          <div className="bg-white border border-border rounded-lg p-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Bounce Rate</h3>
            <p className="text-3xl font-bold text-foreground">42.3%</p>
            <p className="text-sm text-red-600 mt-2">-3.1% from last month</p>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Traffic Overview</h2>
          <div className="h-64 flex items-center justify-center text-muted-foreground">
            Chart visualization would go here
          </div>
        </div>
      </FeatureGate>
    </div>
  );
}
