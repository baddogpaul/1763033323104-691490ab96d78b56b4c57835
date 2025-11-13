"use client";

import React, { useState, useEffect } from "react";
import { Database, Download, RotateCcw, AlertTriangle } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

export default function BackupsPage({ params }: { params: { schoolId: string } }) {
  const [backups, setBackups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadBackups();
  }, [params.schoolId]);

  const loadBackups = async () => {
    try {
      const response = await apiClient.getBackups(params.schoolId);
      setBackups(response.docs || []);
    } catch (error) {
      console.error("Failed to load backups:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBackup = async () => {
    if (!confirm("Create a manual backup of your entire site?")) {
      return;
    }

    setCreating(true);
    try {
      await apiClient.createBackup(params.schoolId, "manual");
      alert("Backup created successfully!");
      loadBackups();
    } catch (error) {
      console.error("Failed to create backup:", error);
      alert("Failed to create backup. Please try again.");
    } finally {
      setCreating(false);
    }
  };

  const handleRestore = async (backupId: string) => {
    if (
      !confirm(
        "WARNING: Restoring will replace all current content with this backup. A pre-restore backup will be created automatically. Continue?"
      )
    ) {
      return;
    }

    try {
      await apiClient.restoreSiteBackup(backupId, params.schoolId);
      alert("Site restored successfully!");
      window.location.reload();
    } catch (error) {
      console.error("Failed to restore backup:", error);
      alert("Failed to restore backup. Please try again.");
    }
  };

  if (loading) {
    return <div>Loading backups...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Database className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Site Backups</h1>
        </div>
        <button
          onClick={handleCreateBackup}
          disabled={creating}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          {creating ? "Creating..." : "Create Manual Backup"}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">Automated Nightly Backups</h3>
            <p className="text-sm text-blue-700">
              Your site is automatically backed up every night. Backups are retained for 30 days.
              Restoring a backup will create a pre-restore snapshot for safety.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Type
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Content Summary
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {backups.map((backup) => (
              <tr key={backup.id} className="border-t border-border hover:bg-muted/50">
                <td className="px-4 py-3 text-sm text-foreground">
                  {new Date(backup.date).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      backup.type === "nightly"
                        ? "bg-blue-100 text-blue-700"
                        : backup.type === "manual"
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {backup.type === "nightly"
                      ? "Nightly"
                      : backup.type === "manual"
                      ? "Manual"
                      : "Pre-Restore"}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      backup.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : backup.status === "failed"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {backup.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {backup.metadata?.totalPages || 0} pages, {backup.metadata?.totalNews || 0} news,{" "}
                  {backup.metadata?.totalEvents || 0} events
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  <button
                    onClick={() => handleRestore(backup.id)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded bg-primary-100 text-primary-700 hover:bg-primary-200 transition-colors"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Restore
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
