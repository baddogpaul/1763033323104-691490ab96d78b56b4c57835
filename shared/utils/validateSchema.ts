export function validateBlockSchema(block: any) {
  if (!block.blockType) {
    throw new Error("Block must have a blockType field");
  }

  const requiredFields = ["blockType", "id"];
  for (const field of requiredFields) {
    if (!block[field]) {
      throw new Error(`Block is missing required field: ${field}`);
    }
  }

  return true;
}
