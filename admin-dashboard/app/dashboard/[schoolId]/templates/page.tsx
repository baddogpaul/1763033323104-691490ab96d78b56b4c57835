"use client";

import React, { useState, useEffect } from "react";
import { Plus, Download, Trash2, Eye, FileText, Blocks } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import Swal from "sweetalert2";

interface Template {
  id: string;
  name: string;
  description: string;
  type: "page" | "block";
  category: string;
  previewImage?: { url: string };
  isGlobal: boolean;
  createdAt: string;
}

export default function TemplatesPage({ params }: { params: { schoolId: string } }) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [previewModal, setPreviewModal] = useState<Template | null>(null);
  const [filterType, setFilterType] = useState<"all" | "page" | "block">("all");

  useEffect(() => {
    loadTemplates();
  }, [params.schoolId, filterType]);

  const loadTemplates = async () => {
    try {
      const queryParams = filterType !== "all" ? `?type=${filterType}` : "";
      const data = await apiClient.getTemplates(params.schoolId, queryParams);
      setTemplates(data.docs || []);
    } catch (error) {
      Swal.fire("Error", "Failed to load templates", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (templateId: string) => {
    const result = await Swal.fire({
      title: "Delete Template?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      try {
        await apiClient.deleteTemplate(templateId, params.schoolId);
        await loadTemplates();
        Swal.fire("Deleted!", "Template has been deleted.", "success");
      } catch (error) {
        Swal.fire("Error", "Failed to delete template", "error");
      }
    }
  };

  const handlePreview = (template: Template) => {
    setPreviewModal(template);
  };

  const columns = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-3">
          {row.original.type === "page" ? (
            <FileText className="h-5 w-5 text-primary" />
          ) : (
            <Blocks className="h-5 w-5 text-green-600" />
          )}
          <div>
            <div className="font-medium text-foreground">{row.original.name}</div>
            {row.original.description && (
              <div className="text-sm text-muted-foreground">{row.original.description}</div>
            )}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: "Type",
      cell: ({ row }: any) => (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            row.original.type === "page"
              ? "bg-blue-100 text-blue-800"
              : "bg-green-100 text-green-800"
          }`}
        >
          {row.original.type === "page" ? "Page Template" : "Block Preset"}
        </span>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }: any) => (
        <span className="text-sm text-muted-foreground capitalize">
          {row.original.category || "Other"}
        </span>
      ),
    },
    {
      accessorKey: "isGlobal",
      header: "Source",
      cell: ({ row }: any) => (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            row.original.isGlobal
              ? "bg-purple-100 text-purple-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {row.original.isGlobal ? "Global" : "School"}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handlePreview(row.original)}
            className="p-2 hover:bg-accent rounded transition-colors"
            title="Preview"
          >
            <Eye className="h-4 w-4 text-primary" />
          </button>
          <button
            onClick={() => console.log("Apply template:", row.original.id)}
            className="p-2 hover:bg-accent rounded transition-colors"
            title="Apply to page"
          >
            <Download className="h-4 w-4 text-green-600" />
          </button>
          {!row.original.isGlobal && (
            <button
              onClick={() => handleDelete(row.original.id)}
              className="p-2 hover:bg-accent rounded transition-colors"
              title="Delete"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </button>
          )}
        </div>
      ),
    },
  ];

  if (loading) {
    return <div>Loading templates...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Templates</h1>
          <p className="text-muted-foreground mt-2">
            Browse global templates and create your own
          </p>
        </div>
        <button
          onClick={() => console.log("Create template")}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Template
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setFilterType("all")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterType === "all"
              ? "bg-primary text-white"
              : "bg-white border border-border hover:bg-accent"
          }`}
        >
          All Templates
        </button>
        <button
          onClick={() => setFilterType("page")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterType === "page"
              ? "bg-primary text-white"
              : "bg-white border border-border hover:bg-accent"
          }`}
        >
          Page Templates
        </button>
        <button
          onClick={() => setFilterType("block")}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filterType === "block"
              ? "bg-primary text-white"
              : "bg-white border border-border hover:bg-accent"
          }`}
        >
          Block Presets
        </button>
      </div>

      <DataTable columns={columns} data={templates} />

      {previewModal && (
        <Modal
          open={!!previewModal}
          onOpenChange={() => setPreviewModal(null)}
          title={previewModal.name}
        >
          <div className="space-y-4">
            {previewModal.previewImage && (
              <img
                src={previewModal.previewImage.url}
                alt={previewModal.name}
                className="w-full rounded-lg border border-border"
              />
            )}
            <p className="text-sm text-muted-foreground">
              {previewModal.description || "No description available"}
            </p>
            <div className="flex gap-2">
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  previewModal.type === "page"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {previewModal.type === "page" ? "Page Template" : "Block Preset"}
              </span>
              <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                {previewModal.category || "Other"}
              </span>
            </div>
            <button
              className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              onClick={() => {
                console.log("Apply template:", previewModal.id);
                setPreviewModal(null);
              }}
            >
              Apply Template
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
