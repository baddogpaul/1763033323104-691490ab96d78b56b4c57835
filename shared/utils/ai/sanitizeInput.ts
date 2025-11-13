const PROFANITY_LIST = [
  // Basic filter - in production, use a comprehensive library
  "badword1",
  "badword2",
];

export function containsProfanity(text: string): boolean {
  const lowerText = text.toLowerCase();
  return PROFANITY_LIST.some((word) => lowerText.includes(word));
}

export function sanitizeUserInput(input: string): string {
  if (!input || typeof input !== "string") {
    return "";
  }

  return input
    .trim()
    .replace(/[<>]/g, "")
    .substring(0, 5000);
}

export function validateAIInput(input: {
  pageTitle?: string;
  tone?: string;
  audience?: string;
  content?: string;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (input.pageTitle && containsProfanity(input.pageTitle)) {
    errors.push("Input contains inappropriate language");
  }

  if (input.content && containsProfanity(input.content)) {
    errors.push("Content contains inappropriate language");
  }

  if (input.pageTitle && input.pageTitle.length > 200) {
    errors.push("Page title is too long (max 200 characters)");
  }

  const validTones = ["professional", "friendly", "formal", "casual", "enthusiastic"];
  if (input.tone && !validTones.includes(input.tone)) {
    errors.push(`Invalid tone. Must be one of: ${validTones.join(", ")}`);
  }

  const validAudiences = ["parents", "students", "staff", "general"];
  if (input.audience && !validAudiences.includes(input.audience)) {
    errors.push(`Invalid audience. Must be one of: ${validAudiences.join(", ")}`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
