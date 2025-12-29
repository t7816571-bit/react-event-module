import { X } from 'lucide-react';
import type { EventItem } from '../event-type';

type Props = {
  date: Date;
  events: EventItem[];
  onClose: () => void;
  onEventClick: (event: EventItem) => void;
};

export default function SelectedDateEventsPanel({ date, events, onClose, onEventClick }: Props) {
  return (
    <div className="w-[340px] border-l bg-white h-full flex flex-col shadow-sm">
      {/* HEADER */}
      <div className="flex items-center justify-between px-4 py-3 border-b sticky top-0 bg-white">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {date.toLocaleDateString('default', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </p>
        </div>

        <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
          <X size={16} />
        </button>
      </div>

      {/* BODY */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {events.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
            <p className="text-sm font-medium">No events for this day</p>
          </div>
        )}

        {events.map((event) => (
          <div
            key={event.id}
            onClick={() => onEventClick(event)}
            className="border rounded-xl p-3 cursor-pointer hover:bg-gray-50 transition"
          >
            <p className="text-sm font-semibold text-gray-900">{event.title}</p>
            <p className="text-xs text-gray-500 mt-1">{event.time}</p>

            <span
              className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full
                ${
                  event.status === 'live'
                    ? 'bg-green-100 text-green-700'
                    : event.status === 'ended'
                      ? 'bg-orange-100 text-orange-700'
                      : 'bg-blue-100 text-blue-700'
                }`}
            >
              {event.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
