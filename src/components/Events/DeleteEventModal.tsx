// components/Events/DeleteEventModal.tsx
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteEvent } from '@/helpers/services/event.service';
import { useToast } from '@/components/ui/toast-context';

type Props = {
  eventId: string;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function DeleteEventModal({ eventId, open, onClose, onSuccess }: Props) {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const deleteEventMutation = useMutation({
    mutationFn: () => deleteEvent(eventId),
    onSuccess: () => {
      // Invalidate and refetch events
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast({
        title: 'Success',
        description: 'Event deleted successfully!',
      });
      onClose();
      // Call optional onSuccess callback (e.g., to close parent modal)
      if (onSuccess) {
        onSuccess();
      }
    },
    onError: (error: any) => {
      let message = 'Failed to delete event';
      
      if (error.userMessage) {
        // Network/CORS error from interceptor
        message = error.userMessage;
      } else if (error.response?.data?.message) {
        // Server error message
        message = error.response.data.message;
      } else if (error.response?.data?.error) {
        message = error.response.data.error;
      } else if (error.message) {
        message = error.message;
      }
      
      console.error('Delete event error:', error);
      
      toast({
        title: 'Error',
        description: message,
      });
    },
  });

  const handleDelete = () => {
    deleteEventMutation.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-xl px-8 py-8">
        {/* ICON */}
        <div className="flex justify-center mb-4">
          <div className="h-14 w-14 rounded-full bg-red-500 flex items-center justify-center">
            <AlertTriangle className="text-white" size={26} />
          </div>
        </div>

        {/* TITLE */}
        <h2 className="text-center text-lg font-semibold text-gray-900">Delete this Event?</h2>

        {/* DESCRIPTION */}
        <p className="text-center text-sm text-gray-500 mt-2">
          Are you sure you want to delete this event? This action cannot be undone.
        </p>

        {/* ACTIONS */}
        <div className="flex justify-center gap-4 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={deleteEventMutation.isPending}
            className="px-6"
          >
            Cancel
          </Button>

          <Button
            onClick={handleDelete}
            disabled={deleteEventMutation.isPending}
            className="px-6 bg-black! text-white! hover:bg-black/90! disabled:opacity-50"
          >
            {deleteEventMutation.isPending ? 'Deleting...' : 'Delete Event'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
