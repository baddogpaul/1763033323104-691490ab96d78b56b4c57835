import payload from "payload";
import { createSchool } from "./createSchool";
import { assignDefaultTheme } from "./assignDefaultTheme";
import { seedMedia } from "./seedMedia";
import { createDefaultPages } from "./createDefaultPages";
import { createDefaultNavigation } from "./createDefaultNavigation";
import { inviteAdminUser } from "./inviteAdminUser";

/**
 * Onboard School - Main Orchestrator
 * 
 * Executes the complete school onboarding process in the correct order:
 * 1. Create school record
 * 2. Assign default theme
 * 3. Seed media (placeholder images)
 * 4. Create default pages with blocks
 * 5. Create default navigation (header + footer)
 * 6. Invite admin user
 * 
 * @param payloadInstance - The Payload CMS instance
 * @param data - Onboarding data containing school and admin information
 * @returns Promise<Object> - Complete onboarding result with all created resources
 */
export async function onboardSchool(
  payloadInstance: typeof payload,
  data: {
    schoolName: string;
    schoolSlug: string;
    schoolDomain: string;
    adminEmail: string;
    adminName: string;
    adminPassword: string;
  }
) {
  try {
    payloadInstance.logger.info("=== STARTING SCHOOL ONBOARDING PROCESS ===");
    payloadInstance.logger.info(`School: ${data.schoolName}`);
    payloadInstance.logger.info(`Domain: ${data.schoolDomain}`);
    payloadInstance.logger.info(`Admin: ${data.adminEmail}`);

    payloadInstance.logger.info("\n[STEP 1/6] Creating school record...");
    const school = await createSchool({
      name: data.schoolName,
      slug: data.schoolSlug,
      domain: data.schoolDomain,
      adminEmail: data.adminEmail,
    });

    payloadInstance.logger.info("\n[STEP 2/6] Assigning default theme...");
    const theme = await assignDefaultTheme(school.id);

    payloadInstance.logger.info("\n[STEP 3/6] Seeding media...");
    const media = await seedMedia(school.id);

    payloadInstance.logger.info("\n[STEP 4/6] Creating default pages...");
    const pages = await createDefaultPages(school.id);

    payloadInstance.logger.info("\n[STEP 5/6] Creating default navigation...");
    const navigation = await createDefaultNavigation(school.id, pages);

    payloadInstance.logger.info("\n[STEP 6/6] Creating admin user...");
    const adminUser = await inviteAdminUser(
      school.id,
      data.adminEmail,
      data.adminName,
      data.adminPassword
    );

    const result = {
      success: true,
      school: {
        id: school.id,
        name: school.name,
        slug: school.slug,
        domain: school.domain,
      },
      theme: {
        id: theme.id,
        name: theme.name,
      },
      media,
      pages: pages.map((p) => ({ id: p.id, slug: p.slug, title: p.title })),
      navigation: {
        header: navigation.header,
        footer: navigation.footer,
      },
      admin: {
        id: adminUser.id,
        email: adminUser.email,
        name: adminUser.name,
      },
    };

    payloadInstance.logger.info("\n=== SCHOOL ONBOARDING COMPLETED SUCCESSFULLY ===");
    payloadInstance.logger.info(`School ID: ${school.id}`);
    payloadInstance.logger.info(`Pages Created: ${pages.length}`);
    payloadInstance.logger.info(`Admin User: ${adminUser.email}`);
    return result;
  } catch (error) {
    payloadInstance.logger.error("\n=== SCHOOL ONBOARDING FAILED ===");
    payloadInstance.logger.error("Error:", error);
    throw new Error(`School onboarding failed: ${error.message}`);
  }
}
