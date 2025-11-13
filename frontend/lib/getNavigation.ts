const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

let navigationCache: Record<string, any> = {};

export async function getNavigation(
  schoolId: string,
  location: "header" | "footer"
) {
  const cacheKey = `${schoolId}-${location}`;

  if (navigationCache[cacheKey]) {
    return navigationCache[cacheKey];
  }

  try {
    const response = await fetch(
      `${API_URL}/api/navigation?schoolId=${schoolId}&location=${location}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Failed to fetch navigation:", response.statusText);
      return { items: [], location, schoolId };
    }

    const data = await response.json();
    navigationCache[cacheKey] = data;

    return data;
  } catch (error) {
    console.error("Error fetching navigation:", error);
    return { items: [], location, schoolId };
  }
}

export function clearNavigationCache() {
  navigationCache = {};
}
