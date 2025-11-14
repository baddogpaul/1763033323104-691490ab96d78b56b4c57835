import React from "react";

interface StaffMember {
  name: string;
  role: string;
  image?: string | { url: string };
  bio?: string;
}

interface StaffListBlockProps {
  block: {
    blockType: string;
    heading?: string;
    staff: StaffMember[];
  };
  theme?: any;
}

export default function StaffListBlock({ block, theme }: StaffListBlockProps) {
  const { heading, staff } = block;

  return (
    <section className="staff-list-block py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: theme?.colors?.text }}>
            {heading}
          </h2>
        )}
        <div className="grid md:grid-cols-3 gap-8">
          {staff.map((member, index) => {
            const imageUrl = typeof member.image === "string" ? member.image : member.image?.url;
            return (
              <div key={index} className="staff-member text-center">
                {imageUrl && (
                  <img 
                    src={imageUrl} 
                    alt={member.name} 
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  />
                )}
                <h3 className="text-xl font-semibold" style={{ color: theme?.colors?.text }}>
                  {member.name}
                </h3>
                <p className="text-gray-600 mb-2">{member.role}</p>
                {member.bio && <p className="text-sm text-gray-500">{member.bio}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
