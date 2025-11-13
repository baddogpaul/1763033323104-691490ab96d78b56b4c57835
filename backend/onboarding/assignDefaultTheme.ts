import payload from "payload";

/**
 * Assign Default Theme
 * 
 * Finds the "Default Theme" and assigns it to the newly created school.
 * If Default Theme does not exist, creates one first.
 * 
 * @param schoolId - The ID of the school to assign the theme to
 * @returns Promise<Theme> - The assigned theme
 */
export async function assignDefaultTheme(schoolId: string) {
  try {
    let defaultTheme = await payload.find({
      collection: "themes",
      where: {
        name: {
          equals: "Default Theme",
        },
      },
      limit: 1,
    });

    if (defaultTheme.docs.length === 0) {
      payload.logger.info("Default Theme not found, creating it now...");
      const newTheme = await payload.create({
        collection: "themes",
        data: {
          name: "Default Theme",
          colors: {
            primary: "#0047AB",
            secondary: "#FFB703",
            background: "#FFFFFF",
            surface: "#F7F7F7",
            text: "#333333",
          },
          fonts: {
            heading: "Inter",
            body: "Inter",
          },
          radius: {
            small: "4px",
            medium: "8px",
            large: "16px",
          },
          spacing: {
            xs: "4px",
            sm: "8px",
            md: "16px",
            lg: "24px",
            xl: "32px",
          },
        },
      });

      defaultTheme.docs.push(newTheme);
    }

    const theme = defaultTheme.docs[0];

    await payload.update({
      collection: "schools",
      id: schoolId,
      data: {
        theme: theme.id,
      },
    });

    payload.logger.info(`Default theme assigned to school ${schoolId}`);
    return theme;
  } catch (error) {
    payload.logger.error("Error assigning default theme:", error);
    throw new Error(`Failed to assign default theme: ${error.message}`);
  }
}
