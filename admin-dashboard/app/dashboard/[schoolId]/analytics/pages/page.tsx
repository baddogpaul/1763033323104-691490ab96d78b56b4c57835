"use client";

import React, { useState, useEffect } from "react";
import { apiClient } from "@/lib/apiClient";
import { BarChart3 } from "lucide-react";

export default function PagesAnalytics({ params }: { params: { schoolId: string } }) {
  const [pageStats, setPageStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPageStats();
  }, [params.schoolId]);

  const loadPageStats = async () => {
    try {
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 30);

      const summaries = await apiClient.getAnalyticsSummary(
        params.schoolId,
        startDate.toISOString().split("T")[0],
        endDate.toISOString().split("T")[0]
      );

      const pageCounts: { [key: string]: number } = {};

      summaries.docs?.forEach((summary: any) => {
        summary.topPages?.forEach((page: any) => {
          pageCounts[page.path] = (pageCounts[page.path] || 0) + page.views;
        });
      });

      const stats = Object.entries(pageCounts)
        .map(([path, views]) => ({ path, views }))
        .sort((a, b) => b.views - a.views);

      setPageStats(stats);
    } catch (error) {
      console.error("Failed to load page stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading page analytics...</div>;
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <BarChart3 className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-foreground">Top Pages</h1>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Rank</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Page</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">Total Views</th>
            </tr>
          </thead>
          <tbody>
            {pageStats.map((page, index) => (
              <tr key={index} className="border-t border-border hover:bg-muted/50">
                <td className="px-4 py-3 text-sm text-foreground">#{index + 1}</td>
                <td className="px-4 py-3 text-sm font-medium text-foreground">{page.path}</td>
                <td className="px-4 py-3 text-sm text-foreground">{page.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
