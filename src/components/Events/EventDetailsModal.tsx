import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Link2, FileText, Download } from 'lucide-react';
import type { EventItem } from './event-type';
import { useState } from 'react';
import AttendeesModal from './attendance-model';
import AttachMeetingNotesModal from './AttachMeetingNotesModal';
import EditEventModal from './EditEventModal';
import DeleteEventModal from './DeleteEventModal';

type Props = {
  open: boolean;
  event: EventItem | null;
  onClose: () => void;
};

export default function EventDetailsModal({ open, event, onClose }: Props) {
  const [openAttendees, setOpenAttendees] = useState(false);
  const [openNotes, setOpenNotes] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  if (!event) return null;

  const isLive = event.status === 'live';
  const isUpcoming = event.status === 'upcoming';
  const isEnded = event.status === 'ended';

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-xl p-6">
          {/* HEADER */}
          <div className="flex  items-start mb-4">
            <h2 className="text-lg font-semibold gap-4">{event.title}</h2>
            <span>
              {isLive && <StatusBadge label="Live" color="green" />}
              {isUpcoming && <StatusBadge label="Upcoming" color="blue" />}
              {isEnded && <StatusBadge label="Ended" color="orange" />}
            </span>
          </div>
          <div>{isLive && <Button className="bg-black! text-white!">Start</Button>}</div>

          {/* DETAILS CARD */}
          <div className="border rounded-lg p-4 space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              {event.date}
            </div>

            <div className="flex items-center gap-2">
              <Clock size={16} />
              {event.time}
            </div>

            <div>
              <b>Event Type:</b> {event.isRecurring ? 'Recurring' : 'One Time'}
            </div>

            {event.recurrenceText && (
              <div>
                <b>Recurring:</b> {event.recurrenceText}
              </div>
            )}

            {event.meetingLink && (
              <div className="flex items-center gap-2 text-blue-600">
                <Link2 size={16} />
                <a href={event.meetingLink} target="_blank" rel="noopener noreferrer">
                  {event.meetingLink}
                </a>
              </div>
            )}

            {event.documentUrl && (
              <div className="flex items-center gap-2 text-blue-600">
                <FileText size={16} />
                <a
                  href={event.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:underline"
                >
                  View Document
                  <Download size={14} />
                </a>
              </div>
            )}
          </div>

          {/* ADD TO CALENDAR */}
          <div className="text-sm text-blue-600 mt-3 cursor-pointer">+ Add to Google Calendar</div>
          {/* ✅ SAME ATTENDANCE UI AS EVENT CARD */}
          <div
            onClick={() => setOpenAttendees(true)}
            className="flex items-center gap-3 bg-blue-50 px-4 py-3 rounded-xl cursor-pointer hover:bg-blue-100 transition"
          >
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

            <div className="text-xs text-gray-700">
              <span className="font-medium">
                {event.attendees[0]}
                {event.attendees.length > 1 && `, ${event.attendees[1]}`}
              </span>
              {event.attendees.length > 2 && (
                <span className="ml-1 font-medium">+{event.attendees.length - 2}</span>
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div className="flex gap-3 mt-6">
            {/* ENDED → Attach Notes */}
            {isEnded && (
              <Button variant="outline" onClick={() => setOpenNotes(true)}>
                Attach Meeting Notes
              </Button>
            )}

            <div className="flex-1" />

            {/* LIVE / UPCOMING → Edit */}
            {!isEnded && (
              <Button variant="outline" onClick={() => setOpenEdit(true)}>
                Edit
              </Button>
            )}

            {/* ALL STATES → Delete */}
            <Button className="bg-red-600! text-white!" onClick={() => setOpenDelete(true)}>
              Delete Event
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* EDIT MODAL */}
      <EditEventModal open={openEdit} event={event} onClose={() => setOpenEdit(false)} />

      {/* ATTENDEES MODAL */}
      <AttendeesModal open={openAttendees} onClose={() => setOpenAttendees(false)} />
      <AttachMeetingNotesModal
        eventId={event.id}
        open={openNotes}
        onClose={() => setOpenNotes(false)}
      />

      {/* DELETE MODAL */}
      <DeleteEventModal
        eventId={event.id}
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        onSuccess={() => {
          // Close the event details modal after successful deletion
          onClose();
        }}
      />
    </>
  );
}

function StatusBadge({ label, color }: { label: string; color: 'green' | 'blue' | 'orange' }) {
  const map = {
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
    orange: 'bg-orange-100 text-orange-700',
  };

  return <span className={`px-3 py-1 text-xs rounded-full ${map[color]}`}>{label}</span>;
}
