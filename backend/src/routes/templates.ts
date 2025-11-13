import express from "express";
import payload from "payload";

const router = express.Router();

router.get("/templates", async (req, res) => {
  try {
    const { schoolId, type, category } = req.query;

    const whereClause: any = {
      or: [{ school: { equals: null } }, { school: { equals: schoolId } }],
    };

    if (type) {
      whereClause.type = { equals: type };
    }

    if (category) {
      whereClause.category = { equals: category };
    }

    const templates = await payload.find({
      collection: "templates",
      where: whereClause,
      limit: 100,
      sort: "-createdAt",
    });

    return res.status(200).json(templates);
  } catch (error) {
    console.error("Failed to fetch templates:", error);
    return res.status(500).json({ error: "Failed to fetch templates" });
  }
});

router.get("/templates/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const template = await payload.findByID({
      collection: "templates",
      id,
    });

    return res.status(200).json(template);
  } catch (error) {
    console.error("Failed to fetch template:", error);
    return res.status(404).json({ error: "Template not found" });
  }
});

router.post("/templates", async (req, res) => {
  try {
    const { schoolId, name, description, type, content, tags, category, previewImage } = req.body;

    if (!name || !type || !content) {
      return res.status(400).json({ error: "Name, type, and content are required" });
    }

    const template = await payload.create({
      collection: "templates",
      data: {
        school: schoolId || null,
        name,
        description,
        type,
        content,
        tags: tags?.map((tag: string) => ({ tag })) || [],
        category,
        previewImage,
        isGlobal: !schoolId,
      },
    });

    return res.status(201).json(template);
  } catch (error) {
    console.error("Failed to create template:", error);
    return res.status(500).json({ error: "Failed to create template" });
  }
});

router.delete("/templates/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { schoolId } = req.query;

    const template = await payload.findByID({
      collection: "templates",
      id,
    });

    if (template.school && template.school !== schoolId) {
      return res.status(403).json({ error: "Not authorized to delete this template" });
    }

    await payload.delete({
      collection: "templates",
      id,
    });

    return res.status(200).json({ message: "Template deleted successfully" });
  } catch (error) {
    console.error("Failed to delete template:", error);
    return res.status(500).json({ error: "Failed to delete template" });
  }
});

router.post("/pages/:id/applyTemplate", async (req, res) => {
  try {
    const { id } = req.params;
    const { templateId } = req.body;

    if (!templateId) {
      return res.status(400).json({ error: "Template ID is required" });
    }

    const template = await payload.findByID({
      collection: "templates",
      id: templateId,
    });

    if (template.type !== "page") {
      return res.status(400).json({ error: "Only page templates can be applied to pages" });
    }

    const page = await payload.findByID({
      collection: "pages",
      id,
    });

    await payload.update({
      collection: "pages",
      id,
      data: {
        blocks: template.content,
      },
    });

    return res.status(200).json({ message: "Template applied successfully" });
  } catch (error) {
    console.error("Failed to apply template:", error);
    return res.status(500).json({ error: "Failed to apply template" });
  }
});

router.post("/pages/:id/saveAsTemplate", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, schoolId, tags, category } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Template name is required" });
    }

    const page = await payload.findByID({
      collection: "pages",
      id,
    });

    const template = await payload.create({
      collection: "templates",
      data: {
        school: schoolId || null,
        name,
        description: description || `Template created from ${page.title}`,
        type: "page",
        content: page.blocks,
        tags: tags?.map((tag: string) => ({ tag })) || [],
        category: category || "other",
        isGlobal: !schoolId,
      },
    });

    return res.status(201).json(template);
  } catch (error) {
    console.error("Failed to save page as template:", error);
    return res.status(500).json({ error: "Failed to save page as template" });
  }
});

export default router;
