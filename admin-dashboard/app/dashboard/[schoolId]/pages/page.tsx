"use client";

import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import DataTable from "@/components/DataTable";
import Modal from "@/components/Modal";
import Swal from "sweetalert2";

export default function PagesManager({ params }: { params: { schoolId: string } }) {
  const [pages, setPages] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPages();
  }, [params.schoolId]);

  const loadPages = async () => {
    try {
      const data = await apiClient.getPages(params.schoolId);
      setPages(data.docs || []);
    } catch (error) {
      Swal.fire("Error", "Failed to load pages", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (pageId: string) => {
    const result = await Swal.fire({
      title: "Delete Page?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      confirmButtonText: "Delete",
    });

    if (result.isConfirmed) {
      try {
        await apiClient.deletePage(pageId, params.schoolId);
        await loadPages();
        Swal.fire("Deleted!", "Page has been deleted.", "success");
      } catch (error) {
        Swal.fire("Error", "Failed to delete page", "error");
      }
    }
  };

  const columns = [
    {
      accessorKey: "title",
      header: "Title",
    },
    {
      accessorKey: "slug",
      header: "Slug",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => (
        <span
          className={`px-2 py-1 rounded text-xs font-medium ${
            row.original.status === "published"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {row.original.status}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.open(`/editor?pageId=${row.original.id}&school=${params.schoolId}`, "_blank")}
            className="p-2 hover:bg-accent rounded transition-colors"
          >
            <Edit className="h-4 w-4 text-primary" />
          </button>
          <button className="p-2 hover:bg-accent rounded transition-colors">
            <Eye className="h-4 w-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => handleDelete(row.original.id)}
            className="p-2 hover:bg-accent rounded transition-colors"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </button>
        </div>
      ),
    },
  ];

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Pages</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Page
        </button>
      </div>

      <DataTable columns={columns} data={pages} />

      <Modal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        title="Create New Page"
      >
        <p className="text-muted-foreground">Page creation form goes here.</p>
      </Modal>
    </div>
  );
}
