import axios from "axios";

// Prefer same-origin API calls so this works in dev/prod without hardcoded ports.
// Optionally override with VITE_API_URL (e.g. http://localhost:3001).
const API_URL = (import.meta as any).env?.VITE_API_URL || "";

export async function loadPage(pageId: string) {
  try {
    const response = await axios.get(`${API_URL}/api/pages/${pageId}`);
    return response.data;
  } catch (error) {
    console.error("Failed to load page:", error);
    return null;
  }
}

export async function savePage(pageId: string, data: any) {
  try {
    const response = await axios.patch(`${API_URL}/api/pages/${pageId}`, data);
    return response.data;
  } catch (error) {
    console.error("Failed to save page:", error);
    throw error;
  }
}
