const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function resolveTenant(domain: string) {
  const response = await fetch(`${API_URL}/api/resolve-tenant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ domain }),
  });

  if (!response.ok) {
    throw new Error("Failed to resolve tenant");
  }

  return response.json();
}

export async function getPage(schoolId: string, slug: string) {
  const response = await fetch(
    `${API_URL}/api/pages?where[school][equals]=${schoolId}&where[slug][equals]=${slug}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch page");
  }

  const data = await response.json();
  return data.docs[0] || null;
}

export async function publishPage(pageId: string) {
  const response = await fetch(`${API_URL}/api/publish`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ pageId }),
  });

  if (!response.ok) {
    throw new Error("Failed to publish page");
  }

  return response.json();
}
