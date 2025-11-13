import React from "react";
import { ContactSectionBlock as ContactSectionBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface ContactSectionBlockProps {
  block: ContactSectionBlockType;
  theme?: any;
}

export default function ContactSectionBlock({ block }: ContactSectionBlockProps) {
  const theme = useTheme();
  const { address, phone, email, mapEmbed } = block;

  return (
    <section 
      className="contact-section-block py-16 px-6"
      style={{ 
        backgroundColor: theme.colors.surface,
        padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 
              className="text-3xl font-bold mb-6"
              style={{ 
                fontFamily: theme.fonts.heading,
                color: theme.colors.text,
                marginBottom: theme.spacing.md,
              }}
            >
              Contact Us
            </h2>
            <div className="space-y-4">
              <div>
                <h3 
                  className="font-bold mb-2"
                  style={{ 
                    fontFamily: theme.fonts.heading,
                    color: theme.colors.text,
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  Address
                </h3>
                <p 
                  className="whitespace-pre-wrap"
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  {address}
                </p>
              </div>
              <div>
                <h3 
                  className="font-bold mb-2"
                  style={{ 
                    fontFamily: theme.fonts.heading,
                    color: theme.colors.text,
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  Phone
                </h3>
                <a 
                  href={`tel:${phone}`}
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.primary,
                  }}
                >
                  {phone}
                </a>
              </div>
              <div>
                <h3 
                  className="font-bold mb-2"
                  style={{ 
                    fontFamily: theme.fonts.heading,
                    color: theme.colors.text,
                    marginBottom: theme.spacing.xs,
                  }}
                >
                  Email
                </h3>
                <a 
                  href={`mailto:${email}`}
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.primary,
                  }}
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
          {mapEmbed && (
            <div 
              className="map-container"
              style={{ borderRadius: theme.radius.large }}
              dangerouslySetInnerHTML={{ __html: mapEmbed }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
