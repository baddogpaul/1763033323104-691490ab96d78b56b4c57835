import payload from "payload";

/**
 * Seed Media
 * 
 * Creates placeholder media records for the new school.
 * In production, you might upload actual placeholder images here.
 * 
 * @param schoolId - The ID of the school to seed media for
 * @returns Promise<Object> - Object containing created media IDs
 */
export async function seedMedia(schoolId: string) {
  try {
    payload.logger.info(`Seeding media for school ${schoolId}...`);
    const mediaRecords = {
      placeholderLogo: null,
    };

    payload.logger.info(`Media seeding completed for school ${schoolId}`);
    return mediaRecords;
  } catch (error) {
    payload.logger.error("Error seeding media:", error);
    throw new Error(`Failed to seed media: ${error.message}`);
  }
}
