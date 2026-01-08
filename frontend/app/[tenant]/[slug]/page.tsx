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
  const hasBlocks = Array.isArray(page.blocks) && page.blocks.length > 0;
  const hasHtml = typeof (page as any).html === "string" && (page as any).html.trim().length > 0;
  const pageHtml = hasHtml ? (page as any).html : "";
  const pageCss = typeof (page as any).css === "string" ? (page as any).css : "";

  return (
    <ThemeProvider theme={theme as Theme}>
      <main>
        {hasBlocks ? (
          renderBlocks(page.blocks || [], theme)
        ) : hasHtml ? (
          <>
            {pageCss ? <style dangerouslySetInnerHTML={{ __html: pageCss }} /> : null}
            <div dangerouslySetInnerHTML={{ __html: pageHtml }} />
          </>
        ) : null}
      </main>
    </ThemeProvider>
  );
}
