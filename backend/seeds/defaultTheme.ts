import payload from "payload";
import { Theme } from "../../shared/types/Theme";

/**
 * Seed Default Theme
 * 
 * Creates the default theme for the School CMS platform if it doesn't already exist.
 * This theme provides baseline styling for schools without custom themes.
 * 
 * Usage:
 *   import { seedDefaultTheme } from './seeds/defaultTheme';
 *   await seedDefaultTheme(payload);
 * 
 * @param payloadInstance - The initialized Payload instance
 * @returns Promise<Theme | null> - The created or existing theme, or null on error
 */
export async function seedDefaultTheme(payloadInstance: typeof payload): Promise<Theme | null> {
  try {
    // Check if Default Theme already exists
    const existingThemes = await payloadInstance.find({
      collection: "themes",
      where: {
        name: {
          equals: "Default Theme",
        },
      },
      limit: 1,
    });

    // If Default Theme exists, return it without creating duplicate
    if (existingThemes.docs.length > 0) {
      payloadInstance.logger.info("Default Theme already exists, skipping creation");
      return existingThemes.docs[0] as Theme;
    }

    // Create Default Theme with specified values
    const defaultTheme = await payloadInstance.create({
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

    payloadInstance.logger.info(`Default Theme created successfully with ID: ${defaultTheme.id}`);
    return defaultTheme as Theme;
  } catch (error) {
    payloadInstance.logger.error("Error creating Default Theme:", error);
    return null;
  }
}
