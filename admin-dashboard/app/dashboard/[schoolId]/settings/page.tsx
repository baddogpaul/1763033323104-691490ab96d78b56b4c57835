"use client";

import React from "react";
import { Save } from "lucide-react";

export default function Settings({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">School Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">School Name</label>
              <input type="text" className="w-full px-3 py-2 border border-border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Address</label>
              <textarea className="w-full px-3 py-2 border border-border rounded-lg" rows={3} />
            </div>
          </div>
        </div>

        <div className="bg-white border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input type="tel" className="w-full px-3 py-2 border border-border rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input type="email" className="w-full px-3 py-2 border border-border rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
