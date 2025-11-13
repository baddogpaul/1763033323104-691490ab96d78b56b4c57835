import React from "react";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { schoolId: string };
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar schoolId={params.schoolId} />
      <main className="ml-64 flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
