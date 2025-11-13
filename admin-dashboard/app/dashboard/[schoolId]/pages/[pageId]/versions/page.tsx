"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Clock, RotateCcw, Eye, GitCompare } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

export default function PageVersions({
  params,
}: {
  params: { schoolId: string; pageId: string };
}) {
  const router = useRouter();
  const [versions, setVersions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);

  useEffect(() => {
    loadVersions();
  }, [params.pageId]);

  const loadVersions = async () => {
    try {
      const response = await apiClient.getPageVersions(params.pageId);
      setVersions(response.docs || []);
    } catch (error) {
      console.error("Failed to load versions:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (versionId: string) => {
    if (!confirm("Are you sure you want to restore this version? The current version will be saved as a backup.")) {
      return;
    }

    try {
      await apiClient.restorePageVersion(versionId, params.schoolId);
      alert("Page restored successfully!");
      router.push(`/dashboard/${params.schoolId}/pages/${params.pageId}`);
    } catch (error) {
      console.error("Failed to restore version:", error);
      alert("Failed to restore version. Please try again.");
    }
  };

  const handlePreview = (version: any) => {
    setSelectedVersion(version);
  };

  if (loading) {
    return <div>Loading versions...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Clock className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Page Version History</h1>
        </div>
        <button
          onClick={() => router.back()}
          className="px-4 py-2 rounded-lg border border-border hover:bg-accent transition-colors"
        >
          Back to Page
        </button>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Version
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Description
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                Created By
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {versions.map((version, index) => (
              <tr key={version.id} className="border-t border-border hover:bg-muted/50">
                <td className="px-4 py-3 text-sm font-medium text-foreground">
                  v{version.versionNumber}
                </td>
                <td className="px-4 py-3 text-sm text-foreground">
                  {new Date(version.createdAt).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {version.changeDescription || "No description"}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground">
                  {version.createdBy?.email || "System"}
                </td>
                <td className="px-4 py-3 text-sm text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handlePreview(version)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                      Preview
                    </button>
                    {index !== 0 && (
                      <button
                        onClick={() => handleRestore(version.id)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Restore
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedVersion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Version {selectedVersion.versionNumber} Preview</h2>
              <button
                onClick={() => setSelectedVersion(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </div>
            <div className="bg-muted p-4 rounded-lg">
              <pre className="text-sm overflow-auto">
                {JSON.stringify(selectedVersion.snapshot, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
