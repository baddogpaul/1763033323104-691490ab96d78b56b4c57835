"use client";

import React, { useState } from "react";

export default function HomePage() {
  const [health, setHealth] = useState<string | null>(null);

  const testBackend = () => {
    setHealth("Testing backend...");

    fetch("/api/health")
      .then((r) => r.text())
      .then((t) => setHealth(t))
      .catch((e) => setHealth("Error: " + e));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      
      {/* IDENTIFIER TO CONFIRM THIS FILE IS LOADING */}
      <p style={{ fontSize: "20px", color: "red", marginBottom: "20px" }}>
        PAGE IDENTIFIER: A1
      </p>

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          School CMS Platform
        </h1>
        <p className="text-lg text-gray-600">
          Multi-tenant school website management system
        </p>
      </div>

      {/* Backend Test Button */}
      <button
        onClick={testBackend}
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
      >
        Test Backend
      </button>

      {/* Output */}
      {health && (
        <pre className="mt-6 bg-white shadow p-4 rounded-lg text-sm max-w-lg text-left whitespace-pre-wrap">
          {health}
        </pre>
      )}
    </div>
  );
}
