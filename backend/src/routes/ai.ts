import express from "express";
import payload from "payload";
import aiProvider from "../../services/aiProvider";
import { validateBlockSchema, validatePageBlocks } from "../../../shared/utils/ai/validateBlockSchema";
import { stripHTML, extractTextFromBlocks } from "../../../shared/utils/ai/stripHTML";
import { sanitizeUserInput, validateAIInput } from "../../../shared/utils/ai/sanitizeInput";

const router = express.Router();

async function checkAIFeatureAccess(schoolId: string): Promise<boolean> {
  const billing = await payload.find({
    collection: "billing",
    where: { school: { equals: schoolId } },
    limit: 1,
  });

  if (!billing.docs[0]) {
    return false;
  }

  return billing.docs[0].plan !== "free";
}

router.post("/ai/generatePage", async (req, res) => {
  try {
    const { schoolId, pageTitle, tone, audience } = req.body;

    if (!schoolId || !pageTitle) {
      return res.status(400).json({ error: "School ID and page title are required" });
    }

    const hasAccess = await checkAIFeatureAccess(schoolId);
    if (!hasAccess) {
      return res.status(403).json({ error: "AI features require a paid plan" });
    }

    const validation = validateAIInput({ pageTitle, tone, audience });
    if (!validation.valid) {
      return res.status(400).json({ error: validation.errors.join(", ") });
    }

    const sanitizedTitle = sanitizeUserInput(pageTitle);
    const selectedTone = tone || "professional";
    const selectedAudience = audience || "general";

    const systemPrompt = `You are an AI assistant for a school website builder. Generate a complete page layout as a JSON array of blocks.

Available block types:
- hero: { blockType: "hero", heading: string, subheading: string, ctaText?: string, ctaLink?: string }
- text: { blockType: "text", content: string }
- featureGrid: { blockType: "featureGrid", items: [{ title: string, description: string, icon?: string }] }
- ctaBanner: { blockType: "ctaBanner", heading: string, ctaText: string, ctaLink?: string }
- contactSection: { blockType: "contactSection", contactInfo: { email: string, phone: string, address: string } }

Requirements:
- Return ONLY valid JSON (no markdown, no explanations)
- Use 3-6 blocks per page
- Tone: ${selectedTone}
- Audience: ${selectedAudience}
- Make content appropriate for schools
- Use educational, welcoming language`;

    const userPrompt = `Create a complete page layout for: "${sanitizedTitle}"

Return a JSON array of blocks suitable for this page type.`;

    const completion = await aiProvider.generateCompletion(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.8, maxTokens: 2500 }
    );

    let blocks;
    try {
      const cleanedCompletion = completion.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      blocks = JSON.parse(cleanedCompletion);
    } catch (error) {
      return res.status(500).json({ error: "AI generated invalid JSON format" });
    }

    const blockValidation = validatePageBlocks(blocks);
    if (!blockValidation.valid) {
      return res.status(500).json({ 
        error: "AI generated invalid block schema",
        details: blockValidation.errors
      });
    }

    return res.status(200).json({ blocks });
  } catch (error: any) {
    console.error("AI Generate Page Error:", error);
    return res.status(500).json({ error: "Failed to generate page layout" });
  }
});

router.post("/ai/generateBlockCopy", async (req, res) => {
  try {
    const { schoolId, blockId, existingContent, tone } = req.body;

    if (!schoolId || !existingContent) {
      return res.status(400).json({ error: "School ID and existing content are required" });
    }

    const hasAccess = await checkAIFeatureAccess(schoolId);
    if (!hasAccess) {
      return res.status(403).json({ error: "AI features require a paid plan" });
    }

    const validation = validateAIInput({ content: existingContent, tone });
    if (!validation.valid) {
      return res.status(400).json({ error: validation.errors.join(", ") });
    }

    const sanitizedContent = sanitizeUserInput(existingContent);
    const selectedTone = tone || "professional";

    const systemPrompt = `You are a professional copywriter for educational institutions. Improve the provided text while maintaining its core message.

Tone: ${selectedTone}
Requirements:
- Keep the same general length
- Make it more engaging and clear
- Use educational, welcoming language
- Return ONLY the improved text (no explanations)`;

    const userPrompt = `Improve this text:\n\n${sanitizedContent}`;

    const completion = await aiProvider.generateCompletion(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.7, maxTokens: 1000 }
    );

    return res.status(200).json({ improvedContent: completion.trim() });
  } catch (error: any) {
    console.error("AI Block Copy Error:", error);
    return res.status(500).json({ error: "Failed to improve text content" });
  }
});

router.post("/ai/generateSEO", async (req, res) => {
  try {
    const { schoolId, pageContent, schoolName, pageTitle } = req.body;

    if (!schoolId || !pageContent) {
      return res.status(400).json({ error: "School ID and page content are required" });
    }

    const hasAccess = await checkAIFeatureAccess(schoolId);
    if (!hasAccess) {
      return res.status(403).json({ error: "AI features require a paid plan" });
    }

    const textContent = typeof pageContent === "string" 
      ? stripHTML(pageContent)
      : extractTextFromBlocks(pageContent);

    const systemPrompt = `You are an SEO expert for educational institutions. Generate compelling meta titles and descriptions.

Requirements:
- Meta title: 50-60 characters, include school name if provided
- Meta description: 150-160 characters, actionable and engaging
- Follow SEO best practices
- Return ONLY valid JSON: { "metaTitle": "...", "metaDescription": "..." }`;

    const userPrompt = `Generate SEO metadata for this page:
School: ${schoolName || "School"}
Page Title: ${pageTitle || "Page"}
Content: ${textContent.substring(0, 500)}`;

    const completion = await aiProvider.generateCompletion(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.6, maxTokens: 500 }
    );

    let seoData;
    try {
      const cleanedCompletion = completion.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      seoData = JSON.parse(cleanedCompletion);
    } catch (error) {
      return res.status(500).json({ error: "AI generated invalid JSON format" });
    }

    if (!seoData.metaTitle || !seoData.metaDescription) {
      return res.status(500).json({ error: "AI generated incomplete SEO data" });
    }

    return res.status(200).json(seoData);
  } catch (error: any) {
    console.error("AI SEO Error:", error);
    return res.status(500).json({ error: "Failed to generate SEO metadata" });
  }
});

router.post("/ai/generateAltText", async (req, res) => {
  try {
    const { schoolId, imageUrl, context } = req.body;

    if (!schoolId || !imageUrl) {
      return res.status(400).json({ error: "School ID and image URL are required" });
    }

    const hasAccess = await checkAIFeatureAccess(schoolId);
    if (!hasAccess) {
      return res.status(403).json({ error: "AI features require a paid plan" });
    }

    const sanitizedContext = context ? sanitizeUserInput(context) : "";

    const systemPrompt = `You are an accessibility expert. Generate WCAG 2.1 AA compliant alt text for images.

Requirements:
- Concise but descriptive (max 125 characters)
- Describe content and function
- No "image of" or "picture of" prefixes
- Context-aware when provided
- Return ONLY the alt text (no explanations)`;

    const userPrompt = `Generate alt text for this image:
URL: ${imageUrl}
Context: ${sanitizedContext || "Educational website"}`;

    const completion = await aiProvider.generateCompletion(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.5, maxTokens: 200 }
    );

    const altText = completion.trim().replace(/^["']|["']$/g, "");

    return res.status(200).json({ altText });
  } catch (error: any) {
    console.error("AI Alt Text Error:", error);
    return res.status(500).json({ error: "Failed to generate alt text" });
  }
});

router.post("/ai/summarize", async (req, res) => {
  try {
    const { schoolId, content, maxSentences } = req.body;

    if (!schoolId || !content) {
      return res.status(400).json({ error: "School ID and content are required" });
    }

    const hasAccess = await checkAIFeatureAccess(schoolId);
    if (!hasAccess) {
      return res.status(403).json({ error: "AI features require a paid plan" });
    }

    const validation = validateAIInput({ content });
    if (!validation.valid) {
      return res.status(400).json({ error: validation.errors.join(", ") });
    }

    const sanitizedContent = sanitizeUserInput(content);
    const sentences = maxSentences || 3;

    const systemPrompt = `You are a professional content summarizer for educational institutions.

Requirements:
- Create a concise ${sentences}-sentence summary
- Capture the main points
- Use clear, accessible language
- Return ONLY the summary (no explanations)`;

    const userPrompt = `Summarize this content:\n\n${sanitizedContent}`;

    const completion = await aiProvider.generateCompletion(
      [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      { temperature: 0.5, maxTokens: 500 }
    );

    return res.status(200).json({ summary: completion.trim() });
  } catch (error: any) {
    console.error("AI Summarize Error:", error);
    return res.status(500).json({ error: "Failed to summarize content" });
  }
});

export default router;
