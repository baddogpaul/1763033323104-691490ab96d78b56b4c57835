import React from "react";
import { EventsListBlock as EventsListBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface EventsListBlockProps {
  block: EventsListBlockType;
  theme?: any;
}

export default function EventsListBlock({ block }: EventsListBlockProps) {
  const theme = useTheme();
  const { limit, dateRange } = block;

  // TODO: Fetch events from backend based on limit and dateRange
  const events = [
    { id: 1, title: "School Assembly", date: "2024-02-20", time: "9:00 AM", location: "Main Hall" },
    { id: 2, title: "Parent-Teacher Meeting", date: "2024-02-25", time: "3:00 PM", location: "Classrooms" },
    { id: 3, title: "Sports Day", date: "2024-03-05", time: "10:00 AM", location: "Stadium" },
  ].slice(0, limit);

  const heading = dateRange === "upcoming" ? "Upcoming Events" : dateRange === "past" ? "Past Events" : "All Events";

  return (
    <section 
      className="events-list-block py-16 px-6"
      style={{ padding: `${theme.spacing.xl} ${theme.spacing.lg}` }}
    >
      <div className="max-w-7xl mx-auto">
        <h2 
          className="text-3xl font-bold mb-8"
          style={{ 
            fontFamily: theme.fonts.heading,
            color: theme.colors.text,
            marginBottom: theme.spacing.lg,
          }}
        >
          {heading}
        </h2>
        <div className="space-y-4">
          {events.map((event) => (
            <div 
              key={event.id}
              className="event-item flex gap-4"
              style={{
                backgroundColor: theme.colors.surface,
                padding: theme.spacing.md,
                borderRadius: theme.radius.medium,
              }}
            >
              <div 
                className="event-date text-center"
                style={{
                  backgroundColor: theme.colors.primary,
                  color: "white",
                  padding: theme.spacing.sm,
                  borderRadius: theme.radius.small,
                  minWidth: "80px",
                }}
              >
                <div className="text-2xl font-bold">
                  {new Date(event.date).getDate()}
                </div>
                <div className="text-sm">
                  {new Date(event.date).toLocaleString('default', { month: 'short' })}
                </div>
              </div>
              <div className="flex-1">
                <h3 
                  className="text-xl font-bold mb-1"
                  style={{ 
                    fontFamily: theme.fonts.heading,
                    color: theme.colors.text,
                  }}
                >
                  {event.title}
                </h3>
                <p 
                  className="text-sm"
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                    opacity: 0.7,
                  }}
                >
                  {event.time} • {event.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
