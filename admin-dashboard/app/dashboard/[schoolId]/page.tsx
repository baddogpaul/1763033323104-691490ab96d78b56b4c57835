"use client";

import React from "react";
import { LayoutDashboard, FileText, Users, Calendar } from "lucide-react";

export default function DashboardHome({ params }: { params: { schoolId: string } }) {
  const stats = [
    { label: "Total Pages", value: "12", icon: FileText, color: "bg-blue-500" },
    { label: "Staff Members", value: "24", icon: Users, color: "bg-green-500" },
    { label: "Upcoming Events", value: "8", icon: Calendar, color: "bg-purple-500" },
    { label: "News Articles", value: "15", icon: LayoutDashboard, color: "bg-orange-500" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-3xl font-bold text-foreground">{stat.value}</span>
              </div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white border border-border rounded-lg p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Recent Activity</h2>
        <p className="text-muted-foreground">No recent activity to display.</p>
      </div>
    </div>
  );
}
