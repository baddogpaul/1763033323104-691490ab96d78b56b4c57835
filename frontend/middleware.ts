import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next|api|static|favicon.ico).*)"],
};

export async function middleware(req: NextRequest) {
  const host = req.headers.get("host");

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
    const tenantRes = await fetch(
      `${apiUrl}/api/tenant?domain=${host}`,
      {
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    clearTimeout(timeoutId);

    if (!tenantRes.ok) {
      console.error(`Tenant lookup failed: ${tenantRes.status}`);
      if (tenantRes.headers.get("content-type")?.includes("application/json")) {
        const errorData = await tenantRes.json();
        console.error("Error details:", errorData);
      } else {
        const errorText = await tenantRes.text();
        console.error("Non-JSON response:", errorText.substring(0, 200));
      }
      return NextResponse.next();
    }

    const contentType = tenantRes.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      console.error(`Expected JSON but got: ${contentType}`);
      const responseText = await tenantRes.text();
      console.error("Response preview:", responseText.substring(0, 200));
      return NextResponse.next();
    }

    const tenant = await tenantRes.json();

    const response = NextResponse.next();
    response.headers.set("x-tenant-id", tenant.id);
    response.headers.set("x-tenant-slug", tenant.slug);
    response.headers.set("x-tenant-theme", JSON.stringify(tenant.theme || {}));

    return response;
  } catch (error) {
    if (error.name === "AbortError") {
      console.error("Tenant fetch timeout after 5 seconds");
    } else {
      console.error("Middleware error:", error);
    }
    return NextResponse.next();
  }
}
