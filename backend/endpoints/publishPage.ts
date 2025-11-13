import { PayloadRequest } from "payload/types";
import payload from "payload";

export default async function publishPage(req: PayloadRequest, res) {
  try {
    const { pageId } = req.body;

    if (!pageId) {
      return res.status(400).json({ error: "Page ID is required" });
    }

    const page = await payload.update({
      collection: "pages",
      id: pageId,
      data: {
        status: "published",
        publishedAt: new Date().toISOString(),
      },
    });

    return res.status(200).json({
      success: true,
      page,
    });
  } catch (error) {
    console.error("Publish page error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
