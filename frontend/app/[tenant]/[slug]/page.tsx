import React from "react";
import { headers } from "next/headers";
import payloadClient from "@/lib/payloadClient";
import renderBlocks from "@/lib/renderBlocks";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Theme } from "@shared/types/Theme";

async function getPageData(tenantId: string, slug: string) {
  try {
    const page = await payloadClient.find({
      collection: "pages",
      where: {
        and: [
          { school: { equals: tenantId } },
          { slug: { equals: slug } },
        ],
      },
    });

    return page.docs[0] || null;
  } catch (error) {
    console.error("Error fetching page:", error);
    return null;
  }
}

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

  const page = await getPageData(tenantId, params.slug);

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
    <ThemeProvider theme={theme as Theme}>
      <main>
        {renderBlocks(page.blocks || [], theme)}
      </main>
    </ThemeProvider>
  );
}
