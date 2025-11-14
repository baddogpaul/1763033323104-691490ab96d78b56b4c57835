import React from "react";

interface Event {
  title: string;
  date: string;
  time?: string;
  location?: string;
  description?: string;
}

interface EventsListBlockProps {
  block: {
    blockType: string;
    heading?: string;
    events?: Event[];
    limit?: number;
    dateRange?: "upcoming" | "past" | "all";
  };
  theme?: any;
}

export default function EventsListBlock({ block, theme }: EventsListBlockProps) {
  const { heading, limit = 10 } = block;
  const events = block.events || [];

  return (
    <section className="events-list-block py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: theme?.colors?.text }}>
            {heading}
          </h2>
        )}
        <div className="space-y-6">
          {events.slice(0, limit).map((event, index) => (
            <div key={index} className="event-item bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold" style={{ color: theme?.colors?.text }}>
                  {event.title}
                </h3>
                <span className="text-sm text-gray-500">{event.date}</span>
              </div>
              {event.time && (
                <p className="text-gray-600 mb-2">Time: {event.time}</p>
              )}
              {event.location && (
                <p className="text-gray-600 mb-2">Location: {event.location}</p>
              )}
              {event.description && (
                <p className="text-gray-600">{event.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
