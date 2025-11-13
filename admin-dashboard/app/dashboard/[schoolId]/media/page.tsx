"use client";

import React, { useState } from "react";
import { Upload, Trash2, Search } from "lucide-react";

export default function MediaLibrary({ params }: { params: { schoolId: string } }) {
  const [mediaItems] = useState([
    { id: "1", url: "https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg", name: "School Building" },
    { id: "2", url: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg", name: "Library" },
    { id: "3", url: "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg", name: "Classroom" },
  ]);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-foreground">Media Library</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Upload className="h-4 w-4" />
          Upload Media
        </button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search media..."
            className="w-full pl-10 pr-4 py-2 border border-border rounded-lg"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {mediaItems.map((item) => (
          <div
            key={item.id}
            className="group relative bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <img
              src={item.url}
              alt={item.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-3">
              <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
            </div>
            <button className="absolute top-2 right-2 p-2 bg-white rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
              <Trash2 className="h-4 w-4 text-destructive" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
