// AttachMeetingNotesModal.tsx
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Upload, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { attachDocument } from '@/helpers/services/event.service';
import { useToast } from '@/components/ui/toast-context';

// Convert File to base64 string
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result);
    };
    reader.onerror = (error) => reject(error);
  });
}

type Props = {
  eventId: string;
  open: boolean;
  onClose: () => void;
};

export default function AttachMeetingNotesModal({ eventId, open, onClose }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const attachDocumentMutation = useMutation({
    mutationFn: async (documentUrl: string) => {
      return attachDocument(eventId, documentUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast({
        title: 'Success',
        description: 'Document attached successfully!',
      });
      setFile(null);
      onClose();
    },
    onError: (error: any) => {
      let message = 'Failed to attach document';
      if (error.userMessage) {
        message = error.userMessage;
      } else if (error.response?.data?.message) {
        message = error.response.data.message;
      } else if (error.message) {
        message = error.message;
      }
      toast({
        title: 'Error',
        description: message,
      });
    },
  });

  const handleSave = async () => {
    if (!file) return;
    
    try {
      const base64 = await fileToBase64(file);
      await attachDocumentMutation.mutateAsync(base64);
    } catch (error) {
      console.error('Error converting file:', error);
      toast({
        title: 'Error',
        description: 'Failed to process file. Please try again.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <h3 className="text-lg font-semibold mb-3">Meeting Notes</h3>

        {!file ? (
          <label className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center gap-2 cursor-pointer">
            <Upload />
            <span className="font-medium">Attach Notes</span>
            <span className="text-xs text-gray-400">File type: PDF, PPT, DOCX</span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>
        ) : (
          <div className="border rounded-lg p-4 flex justify-between items-center">
            <div>
              <p className="font-medium">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
            </div>
            <Trash2 className="text-red-500 cursor-pointer" onClick={() => setFile(null)} />
          </div>
        )}

        <Button
          className="w-full mt-4 bg-black! text-white!"
          disabled={!file || attachDocumentMutation.isPending}
          onClick={handleSave}
        >
          {attachDocumentMutation.isPending ? 'Uploading...' : 'Save'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
