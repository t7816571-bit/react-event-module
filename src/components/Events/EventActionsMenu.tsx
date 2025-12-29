import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreVertical, Paperclip, Trash2, Pencil } from 'lucide-react';
import { useState } from 'react';
import AttachMeetingNotesModal from './AttachMeetingNotesModal';
import EditEventModal from './EditEventModal';
import type { EventItem } from './event-type';

type Props = {
  event: EventItem;
  status: 'live' | 'upcoming' | 'ended';
  onDelete: () => void;
};

export default function EventActionsMenu({ event, status, onDelete }: Props) {
  const [openNotes, setOpenNotes] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1 rounded-md hover:bg-gray-100">
            <MoreVertical size={16} />
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56">
          {(status === 'live' || status === 'upcoming') && (
            <DropdownMenuItem className="flex items-center gap-2" onClick={() => setOpenEdit(true)}>
              <Pencil size={14} />
              Edit
            </DropdownMenuItem>
          )}

          {status === 'ended' && (
            <DropdownMenuItem
              onClick={() => setOpenNotes(true)}
              className="flex items-center gap-2"
            >
              <Paperclip size={14} />
              Attach Meeting Notes
            </DropdownMenuItem>
          )}

          <DropdownMenuItem className="flex items-center gap-2 text-red-600" onClick={onDelete}>
            <Trash2 size={14} />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* ✅ EDIT MODAL */}
      <EditEventModal
        open={openEdit}
        event={event}
        onClose={() => setOpenEdit(false)}
      />

      {/* ✅ NOTES MODAL */}
      <AttachMeetingNotesModal
        eventId={event.id}
        open={openNotes}
        onClose={() => setOpenNotes(false)}
      />
    </>
  );
}
