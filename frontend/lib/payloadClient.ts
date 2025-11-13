const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const payloadClient = {
  async find({ collection, where }: { collection: string; where?: any }) {
    try {
      const queryParams = new URLSearchParams();
      if (where) {
        queryParams.append("where", JSON.stringify(where));
      }

      const response = await fetch(
        `${API_URL}/api/${collection}?${queryParams.toString()}`,
        {
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch ${collection}`);
      }

      return response.json();
    } catch (error) {
      console.error("Payload client error:", error);
      throw error;
    }
  },
};

export default payloadClient;
