"use client";

import React from "react";
import { Plus } from "lucide-react";

export default function NewsManager({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">News Articles</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          Create Article
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <p className="text-muted-foreground">No news articles yet. Click "Create Article" to get started.</p>
      </div>
    </div>
  );
}
