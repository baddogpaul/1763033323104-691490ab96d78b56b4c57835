import DOMPurify from "isomorphic-dompurify";

/**
 * Sanitize HTML content to prevent XSS attacks
 */
function sanitizeHTML(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["iframe"],
    ALLOWED_ATTR: ["src", "width", "height", "frameborder", "allowfullscreen", "style"],
  });
}

/**
 * Sanitize URL to ensure it's valid
 */
function sanitizeURL(url: string): string {
  try {
    const parsed = new URL(url);
    // Only allow http and https protocols
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "";
    }
    return url;
  } catch {
    return "";
  }
}

/**
 * Sanitize text content to prevent XSS
 */
function sanitizeText(text: string): string {
  return text.replace(/[<>]/g, "");
}

/**
 * Validate and sanitize block data before saving
 */
export const validateBlocks = async ({ data, req }) => {
  if (!data.blocks || !Array.isArray(data.blocks)) {
    return data;
  }

  const sanitizedBlocks = data.blocks.map((block) => {
    const sanitized = { ...block };

    // Sanitize text fields
    if (sanitized.heading) sanitized.heading = sanitizeText(sanitized.heading);
    if (sanitized.subheading) sanitized.subheading = sanitizeText(sanitized.subheading);
    if (sanitized.headline) sanitized.headline = sanitizeText(sanitized.headline);
    if (sanitized.text) sanitized.text = sanitizeText(sanitized.text);
    if (sanitized.ctaText) sanitized.ctaText = sanitizeText(sanitized.ctaText);
    if (sanitized.buttonText) sanitized.buttonText = sanitizeText(sanitized.buttonText);

    // Sanitize textarea fields
    if (sanitized.body) sanitized.body = sanitizeText(sanitized.body);
    if (sanitized.content) sanitized.content = sanitizeText(sanitized.content);
    if (sanitized.address) sanitized.address = sanitizeText(sanitized.address);

    // Sanitize URL fields
    if (sanitized.ctaLink) sanitized.ctaLink = sanitizeURL(sanitized.ctaLink);
    if (sanitized.buttonLink) sanitized.buttonLink = sanitizeURL(sanitized.buttonLink);

    // Sanitize embedded HTML (mapEmbed)
    if (sanitized.mapEmbed) {
      sanitized.mapEmbed = sanitizeHTML(sanitized.mapEmbed);
    }

    // Sanitize repeater fields
    if (sanitized.items && Array.isArray(sanitized.items)) {
      sanitized.items = sanitized.items.map((item) => ({
        ...item,
        title: item.title ? sanitizeText(item.title) : item.title,
        description: item.description ? sanitizeText(item.description) : item.description,
      }));
    }

    if (sanitized.staff && Array.isArray(sanitized.staff)) {
      sanitized.staff = sanitized.staff.map((member) => ({
        ...member,
        name: member.name ? sanitizeText(member.name) : member.name,
        role: member.role ? sanitizeText(member.role) : member.role,
      }));
    }

    if (sanitized.images && Array.isArray(sanitized.images)) {
      sanitized.images = sanitized.images.map((img) => ({
        ...img,
        caption: img.caption ? sanitizeText(img.caption) : img.caption,
        alt: img.alt ? sanitizeText(img.alt) : img.alt,
      }));
    }

    return sanitized;
  });

  return {
    ...data,
    blocks: sanitizedBlocks,
  };
};

export default validateBlocks;
