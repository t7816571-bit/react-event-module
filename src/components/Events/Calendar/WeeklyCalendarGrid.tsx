// WeeklyCalendarGrid.tsx
import type { EventItem } from '../event-type';

type Props = {
  weekDates: Date[];
  eventsByDate: Record<string, EventItem[]>;
  onEventClick: (event: EventItem) => void;
};

export default function WeeklyCalendarGrid({ weekDates, eventsByDate, onEventClick }: Props) {
  return (
    <div className="grid grid-cols-7 gap-4 mt-4">
      {weekDates.map((date) => {
        const key = date.toDateString();
        const events = eventsByDate[key] || [];

        return (
          <div key={key} className="border rounded-xl p-3 min-h-[180px] bg-white">
            {/* DAY HEADER */}
            <div className="text-sm font-semibold mb-2">
              {date.toLocaleDateString('en-US', {
                weekday: 'short',
                day: 'numeric',
              })}
            </div>

            {/* EVENTS */}
            <div className="space-y-2">
              {events.length === 0 && <div className="text-xs text-gray-400">No events</div>}

              {events.map((event) => (
                <div
                  key={event.id}
                  onClick={() => onEventClick(event)}
                  className="cursor-pointer text-xs px-2 py-1 rounded-md bg-blue-50 hover:bg-blue-100"
                >
                  {event.title}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
