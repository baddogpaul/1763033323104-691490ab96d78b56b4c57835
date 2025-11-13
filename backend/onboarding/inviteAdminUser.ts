import payload from "payload";

/**
 * Invite Admin User
 * 
 * Creates an admin user account for the new school with school_admin role.
 * The user can log in using the provided email and password.
 * 
 * @param schoolId - The ID of the school
 * @param adminEmail - Email address for the admin user
 * @param adminName - Full name of the admin user
 * @param adminPassword - Password for the admin user
 * @returns Promise<User> - The created admin user
 */
export async function inviteAdminUser(
  schoolId: string,
  adminEmail: string,
  adminName: string,
  adminPassword: string
) {
  try {
    payload.logger.info(`Creating admin user for school ${schoolId}...`);

    const existingUser = await payload.find({
      collection: "users",
      where: {
        email: {
          equals: adminEmail,
        },
      },
      limit: 1,
    });

    if (existingUser.docs.length > 0) {
      payload.logger.warn(`User with email ${adminEmail} already exists. Skipping user creation.`);
      return existingUser.docs[0];
    }

    const adminUser = await payload.create({
      collection: "users",
      data: {
        email: adminEmail,
        password: adminPassword,
        name: adminName,
        role: "school_admin",
        school: schoolId,
      },
    });

    payload.logger.info(`Admin user created successfully: ${adminUser.email} (ID: ${adminUser.id})`);
    return adminUser;
  } catch (error) {
    payload.logger.error("Error creating admin user:", error);
    throw new Error(`Failed to create admin user: ${error.message}`);
  }
}
