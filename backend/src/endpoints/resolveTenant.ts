import { PayloadRequest } from "payload/types";
import payload from "payload";

export default async function resolveTenant(req: PayloadRequest, res) {
  try {
    const { domain } = req.body;

    if (!domain) {
      return res.status(400).json({ error: "Domain is required" });
    }

    const schools = await payload.find({
      collection: "schools",
      where: {
        domain: {
          equals: domain,
        },
      },
      depth: 1,
    });

    if (schools.docs.length === 0) {
      return res.status(404).json({ error: "School not found" });
    }

    const school = schools.docs[0];

    return res.status(200).json({
      schoolId: school.id,
      slug: school.slug,
      name: school.name,
      theme: school.theme,
      logo: school.logo,
    });
  } catch (error) {
    console.error("Resolve tenant error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
