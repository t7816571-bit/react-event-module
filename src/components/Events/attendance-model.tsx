// components/Events/AttendeesModal.tsx
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import AttendeeRow from './attendance-row';
import { ATTENDEES } from './attendance-data';
import InviteStudentsModal from './inviteStudentModel-data';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function AttendeesModal({ open, onClose }: Props) {
  const [search, setSearch] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);

  const filtered = ATTENDEES.filter((a) => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          {/* HEADER */}
          <DialogHeader>
            <DialogTitle>Attendees</DialogTitle>
          </DialogHeader>

          {/* SEARCH */}
          <Input
            placeholder="Find attendees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* INVITE CTA */}
          <button
            className="mt-3 flex items-center gap-2 text-sm font-medium text-black"
            onClick={() => setInviteOpen(true)}
          >
            <span className="text-lg leading-none">+</span>
            Invite Students
          </button>

          {/* LIST */}
          <div className="mt-4 max-h-64 overflow-y-auto space-y-1">
            {filtered.map((attendee) => (
              <AttendeeRow key={attendee.id} attendee={attendee} />
            ))}

            {filtered.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No attendees found</p>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* INVITE MODAL */}
      <InviteStudentsModal open={inviteOpen} onClose={() => setInviteOpen(false)} />
    </>
  );
}
