interface Block {
  blockType: string;
  [key: string]: any;
}

const validBlockTypes = [
  "hero",
  "text",
  "gallery",
  "featureGrid",
  "split",
  "ctaBanner",
  "staffList",
  "newsList",
  "eventsList",
  "contactSection",
];

const blockSchemas: Record<string, string[]> = {
  hero: ["heading", "subheading"],
  text: ["content"],
  gallery: ["images"],
  featureGrid: ["items"],
  split: ["leftContent", "rightContent"],
  ctaBanner: ["heading", "ctaText"],
  staffList: ["staff"],
  newsList: ["news"],
  eventsList: ["events"],
  contactSection: ["contactInfo"],
};

export function validateBlockSchema(block: Block): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!block.blockType) {
    errors.push("Block must have a blockType property");
    return { valid: false, errors };
  }

  if (!validBlockTypes.includes(block.blockType)) {
    errors.push(
      `Invalid blockType: ${block.blockType}. Must be one of: ${validBlockTypes.join(", ")}`
    );
    return { valid: false, errors };
  }

  const requiredFields = blockSchemas[block.blockType] || [];
  for (const field of requiredFields) {
    if (!(field in block)) {
      errors.push(`Block type "${block.blockType}" requires field: ${field}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validatePageBlocks(blocks: Block[]): {
  valid: boolean;
  errors: string[];
} {
  const allErrors: string[] = [];

  if (!Array.isArray(blocks)) {
    return {
      valid: false,
      errors: ["Blocks must be an array"],
    };
  }

  blocks.forEach((block, index) => {
    const { valid, errors } = validateBlockSchema(block);
    if (!valid) {
      allErrors.push(`Block ${index}: ${errors.join(", ")}`);
    }
  });

  return {
    valid: allErrors.length === 0,
    errors: allErrors,
  };
}
