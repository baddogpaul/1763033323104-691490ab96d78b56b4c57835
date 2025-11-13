import { PayloadRequest } from "payload/types";
import payload from "payload";

export default async function search(req: PayloadRequest, res) {
  try {
    const query = req.query.q as string;
    const schoolId = req.query.school as string;

    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const pages = await payload.find({
      collection: "pages",
      where: {
        and: [
          {
            or: [
              {
                title: {
                  contains: query,
                },
              },
              {
                slug: {
                  contains: query,
                },
              },
            ],
          },
          schoolId ? {
            school: {
              equals: schoolId,
            },
          } : {},
        ],
      },
      limit: 10,
    });

    return res.status(200).json(pages);
  } catch (error) {
    console.error("Search error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
