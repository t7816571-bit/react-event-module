import EventCard from './event-card';
import type { EventItem } from './event-type';

type Props = {
  events: EventItem[];
};

export default function EventList({ events }: Props) {
  if (events.length === 0) {
    return (
      <div className="text-center text-sm text-gray-500 mt-12">
        No events found for the selected criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
