"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";

export default function NavigationManager({ params }: { params: { schoolId: string } }) {
  const [navItems, setNavItems] = useState([
    { id: "1", title: "Home", type: "page", order: 1 },
    { id: "2", title: "About", type: "page", order: 2 },
    { id: "3", title: "Contact", type: "page", order: 3 },
  ]);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Navigation</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <div className="space-y-3">
          {navItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors cursor-move"
            >
              <div>
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.type}</p>
              </div>
              <button className="text-destructive hover:text-destructive/80 text-sm">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
