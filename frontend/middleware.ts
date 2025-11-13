import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const config = {
  matcher: ["/((?!_next|api|static|favicon.ico).*)"],
};

export async function middleware(req: NextRequest) {
  const host = req.headers.get("host");

  try {
    const tenantRes = await fetch(
      `${process.env.PAYLOAD_PUBLIC_URL || "http://localhost:3000"}/api/tenant?domain=${host}`
    );

    if (!tenantRes.ok) {
      return NextResponse.rewrite(new URL("/not-found", req.url));
    }

    const tenant = await tenantRes.json();

    const response = NextResponse.next();
    response.headers.set("x-tenant-id", tenant.id);
    response.headers.set("x-tenant-slug", tenant.slug);
    response.headers.set("x-tenant-theme", JSON.stringify(tenant.theme));

    return response;
  } catch (error) {
    console.error("Middleware error:", error);
    return NextResponse.next();
  }
}
