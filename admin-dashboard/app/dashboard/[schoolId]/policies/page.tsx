"use client";

import React from "react";
import { Upload } from "lucide-react";

export default function PoliciesManager({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Policies & Documents</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Upload className="h-4 w-4" />
          Upload Document
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <p className="text-muted-foreground">No policies uploaded. Click "Upload Document" to add one.</p>
      </div>
    </div>
  );
}
