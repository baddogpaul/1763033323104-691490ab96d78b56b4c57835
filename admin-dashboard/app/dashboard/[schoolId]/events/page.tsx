"use client";

import React from "react";
import FeatureGate from "@/components/FeatureGate";
import { Calendar } from "lucide-react";

export default function EventsPage({ params }: { params: { schoolId: string } }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Calendar className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Events Calendar</h1>
      </div>

      <FeatureGate schoolId={params.schoolId} feature="events">
        <div className="bg-white border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Upcoming Events</h2>
            <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
              Add Event
            </button>
          </div>
          <div className="space-y-4">
            <div className="border border-border rounded-lg p-4 hover:bg-accent transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">Parent-Teacher Conference</h3>
                  <p className="text-sm text-muted-foreground mt-1">March 15, 2024 - 2:00 PM</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                  Upcoming
                </span>
              </div>
            </div>
            <div className="border border-border rounded-lg p-4 hover:bg-accent transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">Spring Break</h3>
                  <p className="text-sm text-muted-foreground mt-1">March 20-27, 2024</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  School Holiday
                </span>
              </div>
            </div>
          </div>
        </div>
      </FeatureGate>
    </div>
  );
}
