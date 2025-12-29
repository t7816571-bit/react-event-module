import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { STUDENTS } from './student-data';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function InviteStudentsModal({ open, onClose }: Props) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const filtered = STUDENTS.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  const toggleSelect = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        {/* HEADER */}
        <DialogHeader className="mb-2">
          <div className="flex items-center gap-2">
            <ArrowLeft size={18} className="cursor-pointer" onClick={onClose} />
            <DialogTitle>Invite Students</DialogTitle>
          </div>
        </DialogHeader>

        {/* SEARCH */}
        <Input
          placeholder="Search students"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* LIST */}
        <div className="mt-4 max-h-60 overflow-y-auto space-y-3">
          {filtered.map((student) => (
            <label key={student.id} className="flex items-center gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={selected.includes(student.id)}
                onChange={() => toggleSelect(student.id)}
              />
              {student.name}
            </label>
          ))}

          {filtered.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-4">No students found</p>
          )}
        </div>

        {/* FOOTER BUTTON */}
        <Button
          className="mt-4 w-full !bg-black !text-white hover:!bg-black/90"
          disabled={selected.length === 0}
        >
          Send Invites
        </Button>
      </DialogContent>
    </Dialog>
  );
}
