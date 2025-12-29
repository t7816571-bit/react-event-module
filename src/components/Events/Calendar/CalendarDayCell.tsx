// components/Events/calendar/CalendarDayCell.tsx
import type { EventItem } from '../event-type';

type Props = {
  date: Date;
  isCurrentMonth: boolean;
  events: EventItem[];
  isSelected: boolean;
  onSelect: (date: Date) => void;
};

export default function CalendarDayCell({
  date,
  isCurrentMonth,
  events,
  isSelected,
  onSelect,
}: Props) {
  return (
    <div
      onClick={() => onSelect(date)}
      className={`
        relative cursor-pointer rounded-xl border p-2 min-h-[100px] transition
        ${isCurrentMonth ? 'bg-white' : 'bg-gray-50 text-gray-400'}
        ${isSelected ? 'border-black ring-1 ring-black' : 'border-gray-200 hover:bg-gray-50'}
      `}
    >
      {/* DATE */}
      <div className="text-xs font-medium text-gray-700 mb-2">{date.getDate()}</div>

      {/* EVENTS */}
      <div className="space-y-1">
        {events.slice(0, 1).map((event) => (
          <div
            key={event.id}
            className="text-[11px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 truncate"
          >
            {event.title}
          </div>
        ))}

        {events.length > 1 && (
          <div className="text-[11px] text-blue-600 font-medium">+{events.length - 1}</div>
        )}
      </div>
    </div>
  );
}
