import React from "react";
import { StaffListBlock as StaffListBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface StaffListBlockProps {
  block: StaffListBlockType;
  theme?: any;
}

export default function StaffListBlock({ block }: StaffListBlockProps) {
  const theme = useTheme();
  // Parse staff if it's a string (from editor JSON input)
  let staff = block.staff;
  if (typeof staff === "string") {
    try {
      staff = JSON.parse(staff);
    } catch (error) {
      console.error("Failed to parse staff members:", error);
      staff = [];
    }
  }

  if (!Array.isArray(staff) || staff.length === 0) {
    return null;
  }

  return (
    <section 
      className="staff-list-block py-16 px-6"
      style={{ padding: `${theme.spacing.xl} ${theme.spacing.lg}` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {staff.map((member, index) => (
            <div 
              key={index} 
              className="staff-card text-center"
              style={{
                backgroundColor: theme.colors.surface,
                padding: theme.spacing.lg,
                borderRadius: theme.radius.large,
              }}
            >
              {member.image && (
                <img
                  src={typeof member.image === "string" ? member.image : member.image?.url}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  style={{ borderRadius: "50%" }}
                />
              )}
              <h4 
                className="staff-name text-lg font-bold mb-2"
                style={{ 
                  fontFamily: theme.fonts.heading,
                  color: theme.colors.text,
                  marginBottom: theme.spacing.xs,
                }}
              >
                {member.name}
              </h4>
              <p 
                className="staff-role text-sm"
                style={{ 
                  fontFamily: theme.fonts.body,
                  color: theme.colors.text,
                  opacity: 0.7,
                }}
              >
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
