import React from "react";
import { headers } from "next/headers";
import { getPage } from "@/lib/api";
import renderBlocks from "@/lib/renderBlocks";

export default async function Page({ params }: { params: { tenant: string; slug: string } }) {
  const headersList = headers();
  const tenantId = headersList.get("x-tenant-id");
  const tenantTheme = headersList.get("x-tenant-theme");

  if (!tenantId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Tenant not found</h1>
        </div>
      </div>
    );
  }

  let page = null;
  try {
    page = await getPage(tenantId, params.slug);
  } catch (error) {
    console.error("Error fetching page:", error);
  }

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
        </div>
      </div>
    );
  }

  const theme = tenantTheme ? JSON.parse(tenantTheme) : null;

  return (
    <main>
      {renderBlocks(page.blocks || [], theme)}
    </main>
  );
}
