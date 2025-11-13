import { PayloadRequest } from "payload/types";
import payload from "payload";

export default async function getNavigation(req: PayloadRequest, res) {
  try {
    const schoolId = req.query.schoolId as string;
    const location = req.query.location as "header" | "footer";

    if (!schoolId) {
      return res.status(400).json({ error: "schoolId parameter is required" });
    }

    if (!location || (location !== "header" && location !== "footer")) {
      return res.status(400).json({ 
        error: "location parameter is required and must be 'header' or 'footer'" 
      });
    }

    const navigation = await payload.find({
      collection: "navigation",
      where: {
        and: [
          {
            school: {
              equals: schoolId,
            },
          },
          {
            location: {
              equals: location,
            },
          },
        ],
      },
      depth: 2,
      limit: 1,
    });

    if (navigation.docs.length === 0) {
      return res.status(200).json({
        items: [],
        location,
        schoolId,
      });
    }

    const navData = navigation.docs[0];

    return res.status(200).json({
      items: navData.items || [],
      location,
      schoolId,
    });
  } catch (error) {
    console.error("Get navigation error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
