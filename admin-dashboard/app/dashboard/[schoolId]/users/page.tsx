"use client";

import React from "react";
import { UserPlus } from "lucide-react";

export default function UsersManager({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Users & Permissions</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <UserPlus className="h-4 w-4" />
          Invite User
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <p className="text-muted-foreground">No users to display. Click "Invite User" to add a new user.</p>
      </div>
    </div>
  );
}
