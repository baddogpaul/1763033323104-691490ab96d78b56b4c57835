import React from "react";
import Sidebar from "@/components/Sidebar";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ schoolId: string }>;
}) {
  const { schoolId } = await params;
  return (
    <div className="flex min-h-screen">
      <Sidebar schoolId={schoolId} />
      <main className="ml-64 flex-1 p-8 bg-gray-50">{children}</main>
    </div>
  );
}
