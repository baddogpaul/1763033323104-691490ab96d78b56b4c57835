"use client";

import React, { useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { Save } from "lucide-react";

export default function AccessibilityPanel({ params }: { params: { schoolId: string } }) {
  const [settings, setSettings] = useState({
    highContrast: false,
    textToSpeech: false,
    keyboardNavigation: true,
    largeText: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Accessibility Settings</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Save className="h-4 w-4" />
          Save Settings
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6 space-y-6">
        {Object.entries(settings).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
            <div>
              <p className="font-medium text-foreground capitalize">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </p>
              <p className="text-sm text-muted-foreground">
                Enable {key.replace(/([A-Z])/g, " $1").toLowerCase()} for better accessibility
              </p>
            </div>
            <Switch.Root
              checked={value}
              onCheckedChange={() => toggleSetting(key as keyof typeof settings)}
              className="w-11 h-6 bg-gray-200 rounded-full relative data-[state=checked]:bg-primary transition-colors"
            >
              <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px]" />
            </Switch.Root>
          </div>
        ))}
      </div>
    </div>
  );
}
