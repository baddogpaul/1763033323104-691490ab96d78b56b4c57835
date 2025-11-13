import payload from "payload";

/**
 * Create School
 * 
 * Creates a new school record with basic information.
 * Theme will be assigned in the next step (assignDefaultTheme).
 * 
 * @param data - School creation data (name, slug, domain, adminEmail)
 * @returns Promise<School> - The created school record
 */
export async function createSchool(data: {
  name: string;
  slug: string;
  domain: string;
  adminEmail: string;
}) {
  try {
    const school = await payload.create({
      collection: "schools",
      data: {
        name: data.name,
        slug: data.slug,
        domain: data.domain,
        adminEmail: data.adminEmail,
      },
    });

    payload.logger.info(`School created successfully: ${school.name} (ID: ${school.id})`);
    return school;
  } catch (error) {
    payload.logger.error("Error creating school:", error);
    throw new Error(`Failed to create school: ${error.message}`);
  }
}
