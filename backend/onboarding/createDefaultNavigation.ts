import payload from "payload";

/**
 * Create Default Navigation
 * 
 * Creates default header and footer navigation for a new school.
 * 
 * Header Navigation:
 * - Home, About, News, Events, Staff, Contact
 * 
 * Footer Navigation:
 * - Column 1: About, Policies
 * - Column 2: Contact, Enrolment
 * 
 * @param schoolId - The ID of the school to create navigation for
 * @param pages - Array of created page objects with IDs
 * @returns Promise<Object> - Object containing header and footer navigation IDs
 */
export async function createDefaultNavigation(schoolId: string, pages: any[]) {
  try {
    payload.logger.info(`Creating default navigation for school ${schoolId}...`);

    const pageMap = {};
    pages.forEach((page) => {
      pageMap[page.slug] = page.id;
    });

    const headerNav = await payload.create({
      collection: "navigation",
      data: {
        school: schoolId,
        name: "Main Header Navigation",
        location: "header",
        items: [
          {
            title: "Home",
            type: "page",
            page: pageMap["index"],
          },
          {
            title: "About",
            type: "page",
            page: pageMap["about"],
          },
          {
            title: "News",
            type: "page",
            page: pageMap["news"],
          },
          {
            title: "Events",
            type: "page",
            page: pageMap["events"],
          },
          {
            title: "Staff",
            type: "page",
            page: pageMap["staff"],
          },
          {
            title: "Contact",
            type: "page",
            page: pageMap["contact"],
          },
        ],
      },
    });

    const footerNav = await payload.create({
      collection: "navigation",
      data: {
        school: schoolId,
        name: "Main Footer Navigation",
        location: "footer",
        items: [
          {
            title: "About Us",
            type: "page",
            page: pageMap["about"],
            children: [
              {
                title: "Policies",
                type: "page",
                page: pageMap["policies"],
              },
            ],
          },
          {
            title: "Get Involved",
            type: "page",
            page: pageMap["contact"],
            children: [
              {
                title: "Enrolment",
                type: "page",
                page: pageMap["enrolment"],
              },
            ],
          },
        ],
      },
    });

    payload.logger.info(`Successfully created navigation for school ${schoolId}`);
    return {
      header: { id: headerNav.id, name: headerNav.name },
      footer: { id: footerNav.id, name: footerNav.name },
    };
  } catch (error) {
    payload.logger.error("Error creating default navigation:", error);
    throw new Error(`Failed to create default navigation: ${error.message}`);
  }
}
