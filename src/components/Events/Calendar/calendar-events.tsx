// components/Events/calendar/calendar-events.ts

import type { EventItem } from '../event-type';

export function getCalendarEventsByDate(events: EventItem[]): Record<string, EventItem[]> {
  const map: Record<string, EventItem[]> = {};

  events.forEach((event) => {
    // Use startDateTime if available (from API), otherwise try to parse the formatted date
    const eventDate = event.startDateTime || new Date(event.date);
    
    // Skip if date is invalid
    if (isNaN(eventDate.getTime())) return;

    const key = eventDate.toDateString();

    if (!map[key]) {
      map[key] = [];
    }
    map[key].push(event);
  });

  return map;
}
