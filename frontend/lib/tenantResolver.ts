const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function resolveTenantByDomain(domain: string) {
  try {
    const response = await fetch(`${API_URL}/api/tenant?domain=${domain}`);

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("Tenant resolution error:", error);
    return null;
  }
}
