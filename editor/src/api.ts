import axios from "axios";

const API_URL = "http://localhost:3000";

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
