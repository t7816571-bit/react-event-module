import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useForm, FormProvider } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useToast } from '@/components/ui/toast-context';
import { updateEvent } from '@/helpers/services/event.service';
import type { EventItem } from './event-type';
import StepBasicDetails from './CreateEvent/StepBasicDetails';
import StepSchedule from './CreateEvent/StepSchedule';
import StepAccess from './CreateEvent/StepAccess';
import { Button } from '@/components/ui/button';
import { transformFormDataToCreateEventDto, type EventFormData } from '@/helpers/utils/event-transforms';

type Props = {
  open: boolean;
  event: EventItem;
  onClose: () => void;
};

export default function EditEventModal({ open, event, onClose }: Props) {
  const [step, setStep] = useState(1);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Convert EventItem to form data format
  const getDefaultValues = () => {
    const startDate = event.startDateTime || new Date();
    const endDate = event.endDateTime || new Date();
    
    // Format dates for form inputs
    const dateStr = startDate.toISOString().split('T')[0];
    const startTime = startDate.toTimeString().slice(0, 5);
    const endTime = endDate.toTimeString().slice(0, 5);

    return {
      title: event.title,
      description: event.description,
      image: null, // Image would need to be handled separately
      eventType: event.type,
      date: dateStr,
      startingDate: dateStr,
      startTime,
      endTime,
      repeatFrequency: event.recurrenceText || 'Daily',
      recurrence: 1,
      meetingUrl: event.meetingLink || '',
      capacity: '',
      sendNotification: false,
      showParticipantList: false,
    };
  };

  const methods = useForm({
    defaultValues: getDefaultValues(),
    mode: 'onChange',
  });

  const updateEventMutation = useMutation({
    mutationFn: async (formData: EventFormData) => {
      const dto = await transformFormDataToCreateEventDto(formData);
      // Only send fields that should be updated
      const updateDto: {
        title?: string;
        description?: string;
        startDateTime?: string;
        endDateTime?: string;
        repeatFrequency?: string;
        meetingUrl?: string;
        capacity?: number;
        sendNotification?: boolean;
        showParticipantList?: boolean;
      } = {};

      if (dto.title) updateDto.title = dto.title;
      if (dto.description) updateDto.description = dto.description;
      if (dto.startDateTime) updateDto.startDateTime = dto.startDateTime;
      if (dto.endDateTime) updateDto.endDateTime = dto.endDateTime;
      if (dto.repeatFrequency) updateDto.repeatFrequency = dto.repeatFrequency;
      if (dto.meetingUrl) updateDto.meetingUrl = dto.meetingUrl;
      if (dto.capacity) updateDto.capacity = dto.capacity;
      updateDto.sendNotification = dto.sendNotification;
      updateDto.showParticipantList = dto.showParticipantList;

      return updateEvent(event.id, updateDto);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast({
        title: 'Success',
        description: 'Event updated successfully!',
      });
      onClose();
    },
    onError: (error: any) => {
      let message = 'Failed to update event';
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
    const formData = methods.getValues() as EventFormData;
    await updateEventMutation.mutateAsync(formData);
  };

  function nextStep() {
    setStep((prev) => prev + 1);
  }
  function prevStep() {
    setStep((prev) => Math.max(1, prev - 1));
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Edit Event</h2>
        
        <FormProvider {...methods}>
          <div className="space-y-6">
            {step === 1 && <StepBasicDetails onNext={nextStep} />}
            {step === 2 && <StepSchedule onNext={nextStep} prevStep={prevStep} />}
            {step === 3 && (
              <>
                <StepAccess onNext={nextStep} prevStep={prevStep} isEditMode={true} />
                <div className="flex justify-end gap-3 mt-6">
                  <Button variant="outline" onClick={onClose} disabled={updateEventMutation.isPending}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={updateEventMutation.isPending}
                    className="bg-[#15243B]! text-white!"
                  >
                    {updateEventMutation.isPending ? 'Saving...' : 'Save Changes'}
                  </Button>
                </div>
              </>
            )}
          </div>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

