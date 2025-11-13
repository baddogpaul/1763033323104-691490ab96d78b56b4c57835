export function stripHTML(html: string): string {
  if (!html || typeof html !== "string") {
    return "";
  }

  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return text.substring(0, maxLength - 3) + "...";
}

export function extractTextFromBlocks(blocks: any[]): string {
  if (!Array.isArray(blocks)) {
    return "";
  }

  return blocks
    .map((block) => {
      let text = "";

      if (block.heading) text += stripHTML(block.heading) + " ";
      if (block.subheading) text += stripHTML(block.subheading) + " ";
      if (block.content) text += stripHTML(block.content) + " ";
      if (block.ctaText) text += stripHTML(block.ctaText) + " ";

      if (block.items && Array.isArray(block.items)) {
        block.items.forEach((item: any) => {
          if (item.title) text += stripHTML(item.title) + " ";
          if (item.description) text += stripHTML(item.description) + " ";
        });
      }

      return text.trim();
    })
    .filter((text) => text.length > 0)
    .join(" ");
}
