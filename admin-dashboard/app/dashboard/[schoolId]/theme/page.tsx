"use client";

import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Save } from "lucide-react";

export default function ThemeEditor({ params }: { params: { schoolId: string } }) {
  const [colors, setColors] = useState({
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    background: "#ffffff",
    text: "#1f2937",
  });

  const [activeColor, setActiveColor] = useState<string | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Theme Settings</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Save className="h-4 w-4" />
          Save Theme
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Color Palette</h2>
        <div className="grid grid-cols-2 gap-6">
          {Object.entries(colors).map(([key, value]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-foreground mb-2 capitalize">
                {key} Color
              </label>
              <div
                onClick={() => setActiveColor(key)}
                className="w-full h-12 rounded-lg border-2 border-border cursor-pointer hover:border-primary transition-colors"
                style={{ backgroundColor: value }}
              />
              <p className="text-xs text-muted-foreground mt-1">{value}</p>
            </div>
          ))}
        </div>

        {activeColor && (
          <div className="mt-6 p-4 border border-border rounded-lg">
            <p className="text-sm font-medium text-foreground mb-3 capitalize">
              Edit {activeColor} Color
            </p>
            <HexColorPicker
              color={colors[activeColor as keyof typeof colors]}
              onChange={(color) =>
                setColors((prev) => ({ ...prev, [activeColor]: color }))
              }
            />
          </div>
        )}
      </div>

      <div className="bg-white border border-border rounded-lg p-6 mt-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Typography</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Heading Font
            </label>
            <select className="w-full px-3 py-2 border border-border rounded-lg">
              <option>Inter</option>
              <option>Manrope</option>
              <option>Poppins</option>
              <option>Roboto</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Body Font
            </label>
            <select className="w-full px-3 py-2 border border-border rounded-lg">
              <option>Inter</option>
              <option>Manrope</option>
              <option>Open Sans</option>
              <option>Lato</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
