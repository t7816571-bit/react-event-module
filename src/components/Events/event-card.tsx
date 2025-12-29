 //mport { Button } from "@/components/ui/button";
import { CalendarPlus, FileText } from 'lucide-react';
import type { EventItem } from './event-type';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AttendeesModal from './attendance-model';
import EventActionsMenu from './EventActionsMenu';

import DeleteEventModal from './DeleteEventModal';

type Props = {
  event: EventItem;
};

export default function EventCard({ event }: Props) {
  const [openAttendees, setOpenAttendees] = useState(false);
  const [added, setAdded] = useState(event.addedToCalendar);
  // const [isGoing, setIsGoing] = useState<boolean>(event.isGoing);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const navigate = useNavigate();

  const handleAddToCalendar = () => {
    setAdded(true);
    // Navigate to calendar view with event ID
    navigate(`/events?view=calendar&eventId=${event.id}`);
  };

  // Fallback placeholder image
  const imageUrl = event.image || 'https://via.placeholder.com/64x64?text=Event';

  return (
    <div className="bg-white border rounded-2xl p-5 shadow-md">
      <div className="flex gap-4 mb-2">
        <img 
          src={imageUrl} 
          alt={event.title} 
          className="w-16 h-16 rounded-xl object-cover"
          onError={(e) => {
            // Fallback if image fails to load
            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64x64?text=Event';
          }}
        />

        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-[15px] leading-snug">{event.title}</h3>
              <p className="text-sm text-gray-500">{event.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <StatusBadge status={event.status} />
              <EventActionsMenu
                event={event}
                status={event.status}
                onDelete={() => setDeleteOpen(true)}
              />
            </div>
          </div>

          <div className="text-sm text-gray-600 mt-2">
            {event.time} · {event.date}
            {event.isRecurring && (
              <span className="ml-2 text-gray-400">• {event.recurrenceText}</span>
            )}
          </div>

          <div className="flex items-center gap-4 mt-2">
            <div
              className="text-xs text-blue-600 flex items-center gap-1 cursor-pointer hover:text-blue-800"
              onClick={handleAddToCalendar}
            >
              <CalendarPlus size={14} />
              {added ? 'Added to Calendar' : 'Add to Calendar'}
            </div>
            
            {event.status === 'ended' && event.documentUrl && (
              <a
                href={event.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-green-600 flex items-center gap-1 hover:text-green-800"
                onClick={(e) => e.stopPropagation()}
              >
                <FileText size={14} />
                View Document
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div
          onClick={() => setOpenAttendees(true)}
          className="flex items-center gap-3 bg-blue-50 px-4 py-3 rounded-xl  w-full cursor-pointer hover:bg-blue-100 transition">
          <div className="flex -space-x-2">
            {event.attendees.slice(0, 2).map((name, index) => (
              <img
                key={index}
                src={`https://i.pravatar.cc/40?u=${name}`}
                alt={name}
                className="w-7 h-7 rounded-full border-2 border-white"
              />
            ))}
          </div>

          {/* TEXT */}
          <div className="text-xs text-gray-700">
            <span className="font-medium">
              {event.attendees[0]}
              {event.attendees.length > 1 && `, ${event.attendees[1]}`}
            </span>
            {event.attendees.length > 2 && (
              <span className="ml-1 font-medium">+{event.attendees.length - 2}
                +{event.attendees.length - 2}
              </span>
            )}
          </div>
        </div>

        {/* {event.status === "live" ? (
                  <Button
              size="sm"
              type="button"
              onClick={() => setDetailsOpen(true)}
              className="px-5 bg-green-600! text-white! hover:bg-green-700!"
            >
              Join Now
            </Button>
          ) : event.status === "ended" ? (
            <Button
              size="sm"
              type="button"
              onClick={() => setDetailsOpen(true)}
              className="px-5 bg-gray-200! text-gray-700! hover:bg-gray-300!"

            >
              View
            </Button>
          ) : (
            <Button
              size="sm"
              type="button"
              onClick={() => setIsGoing(!isGoing)}
              className={`px-5 ${
                isGoing
                  ? "bg-green-600! text-white! hover:bg-green-700!"
                  : "bg-blue-600! text-white! hover:bg-blue-700!"
              }`}
            >
              {isGoing ? "Going" : "Mark as Going"}
            </Button>
          )} */}

        <AttendeesModal open={openAttendees} onClose={() => setOpenAttendees(false)} />
        <DeleteEventModal
          eventId={event.id}
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: EventItem['status'] }) {
  if (status === 'live') {
    return (
      <span
        className="px-4 py-1 text-xs font-medium rounded-full
                       border border-green-200 text-green-500 bg-white"
      >
        Live
      </span>
    );
  }

  if (status === 'ended') {
    return (
      <span
        className="px-4 py-1 text-sm font-medium rounded-full
                 border border-orange-200 text-orange-500 bg-white"
      >
        Ended
      </span>
    );
  }

  return (
    <span
      className="px-4 py-1 text-xs font-medium rounded-full
                     border border-blue-200 text-blue-500 bg-white"
    >
      Upcoming
    </span>
  );
}
