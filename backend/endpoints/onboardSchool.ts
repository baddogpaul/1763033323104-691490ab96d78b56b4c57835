import { PayloadRequest } from "payload/types";
import payload from "payload";
import { onboardSchool } from "../onboarding";

export default async function onboardSchoolEndpoint(req: PayloadRequest, res) {
  try {
    const {
      schoolName,
      schoolSlug,
      schoolDomain,
      adminEmail,
      adminName,
      adminPassword,
      templateId,
    } = req.body;

    if (!schoolName || !schoolSlug || !schoolDomain || !adminEmail || !adminName || !adminPassword) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields. Required: schoolName, schoolSlug, schoolDomain, adminEmail, adminName, adminPassword",
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(adminEmail)) {
      return res.status(400).json({
        success: false,
        error: "Invalid email address format",
      });
    }

    if (adminPassword.length < 8) {
      return res.status(400).json({
        success: false,
        error: "Password must be at least 8 characters long",
      });
    }

    const existingSchool = await payload.find({
      collection: "schools",
      where: {
        or: [
          {
            slug: {
              equals: schoolSlug,
            },
          },
          {
            domain: {
              equals: schoolDomain,
            },
          },
        ],
      },
      limit: 1,
    });

    if (existingSchool.docs.length > 0) {
      return res.status(400).json({
        success: false,
        error: "School with this slug or domain already exists",
      });
    }

    const result = await onboardSchool(payload, {
      schoolName,
      schoolSlug,
      schoolDomain,
      adminEmail,
      adminName,
      adminPassword,
      templateId,
    });

    return res.status(201).json(result);
  } catch (error) {
    console.error("Onboard school endpoint error:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Internal server error during school onboarding",
    });
  }
}
