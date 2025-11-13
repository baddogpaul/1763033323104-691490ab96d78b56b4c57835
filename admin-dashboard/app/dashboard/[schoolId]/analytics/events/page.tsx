"use client";

import React, { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { MousePointerClick } from "lucide-react";

export default function EventsAnalytics({ params }: { params: { schoolId: string } }) {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, [params.schoolId]);

  const loadEvents = async () => {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 7);

      const data = await apiClient.getAnalyticsEvents(
        params.schoolId,
        undefined,
        startDate.toISOString().split("T")[0],
        endDate.toISOString().split("T")[0]
      );

      setEvents(data.docs || []);
    } catch (error) {
      console.error("Failed to load events:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading events analytics...</div>;
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <MousePointerClick className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Recent Events</h1>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Value</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Time</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event, index) => (
              <tr key={index} className="border-t border-border hover:bg-muted/50">
                <td className="px-4 py-3 text-sm text-foreground">
                  <span className="px-2 py-1 rounded bg-primary-100 text-primary-700 text-xs font-medium">
                    {event.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-foreground">{event.value || "-"}</td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {new Date(event.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
