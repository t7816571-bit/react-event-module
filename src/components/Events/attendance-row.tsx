// components/Events/AttendeeRow.tsx

import type { Attendee } from './attendance-data';

type Props = {
  attendee: Attendee;
};

export default function AttendeeRow({ attendee }: Props) {
  return (
    <div className="flex items-center gap-3 py-2 cursor-pointer hover:bg-gray-50 rounded-md px-2">
      <div className="relative">
        <img src={attendee.avatar} alt={attendee.name} className="h-8 w-8 rounded-full" />
        <span
          className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white ${
            attendee.online ? 'bg-green-500' : 'bg-gray-400'
          }`}
        />
      </div>

      <span className="text-sm font-medium">{attendee.name}</span>
    </div>
  );
}
