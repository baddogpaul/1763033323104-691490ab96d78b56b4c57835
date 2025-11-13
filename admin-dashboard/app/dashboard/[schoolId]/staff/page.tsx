"use client";

import React from "react";
import { Plus } from "lucide-react";

export default function StaffDirectory({ params }: { params: { schoolId: string } }) {
  const staff = [
    { id: "1", name: "John Smith", role: "Principal", email: "john@school.edu" },
    { id: "2", name: "Jane Doe", role: "Vice Principal", email: "jane@school.edu" },
    { id: "3", name: "Mike Johnson", role: "Teacher", email: "mike@school.edu" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Staff Directory</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          Add Staff Member
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Name</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Role</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Email</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member) => (
              <tr key={member.id} className="border-t border-border hover:bg-muted/50">
                <td className="px-4 py-3 text-sm text-foreground">{member.name}</td>
                <td className="px-4 py-3 text-sm text-foreground">{member.role}</td>
                <td className="px-4 py-3 text-sm text-foreground">{member.email}</td>
                <td className="px-4 py-3 text-sm">
                  <button className="text-primary hover:text-primary/80">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
