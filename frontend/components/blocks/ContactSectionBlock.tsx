import React from "react";

interface ContactSectionBlockProps {
  block: {
    blockType: string;
    heading?: string;
    description?: string;
    email?: string;
    phone?: string;
    address?: string;
    mapEmbed?: string;
  };
  theme?: any;
}

export default function ContactSectionBlock({ block, theme }: ContactSectionBlockProps) {
  const { heading, description, email, phone, address } = block;

  return (
    <section className="contact-section-block py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-center mb-6" style={{ color: theme?.colors?.text }}>
            {heading}
          </h2>
        )}
        {description && (
          <p className="text-center text-gray-600 mb-12">{description}</p>
        )}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {email && (
            <div>
              <h3 className="font-semibold mb-2" style={{ color: theme?.colors?.text }}>Email</h3>
              <a href={`mailto:${email}`} className="text-gray-600 hover:underline">
                {email}
              </a>
            </div>
          )}
          {phone && (
            <div>
              <h3 className="font-semibold mb-2" style={{ color: theme?.colors?.text }}>Phone</h3>
              <a href={`tel:${phone}`} className="text-gray-600 hover:underline">
                {phone}
              </a>
            </div>
          )}
          {address && (
            <div>
              <h3 className="font-semibold mb-2" style={{ color: theme?.colors?.text }}>Address</h3>
              <p className="text-gray-600">{address}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
