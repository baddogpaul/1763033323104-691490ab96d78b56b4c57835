import { Request, Response } from "express";
import payload from "payload";

export default async function getTenantByDomain(req: Request, res: Response) {
  try {
    const domain = req.query.domain as string;

    if (!domain) {
      return res.status(400).json({ error: "Domain parameter is required" });
    }

    console.log(`Looking up tenant for domain: ${domain}`);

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
      console.log(`No school found for domain: ${domain}`);
      return res.status(404).json({ error: "School not found for domain" });
    }

    const school = schools.docs[0];

    return res.status(200).json({
      id: school.id,
      slug: school.slug,
      name: school.name,
      theme: school.theme,
      logo: school.logo,
    });
  } catch (error) {
    console.error("Get tenant error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
