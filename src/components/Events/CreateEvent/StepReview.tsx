import { useFormContext } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '@/helpers/services/event.service';
import { transformFormDataToCreateEventDto, type EventFormData } from '@/helpers/utils/event-transforms';
import { useToast } from '@/components/ui/toast-context';

type StepReviewProps = {
  prevStep: () => void;
  goToStep?: (step: number) => void;
};

function StepReview({ prevStep, goToStep }: StepReviewProps) {
  const { watch, getValues } = useFormContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const title = watch('title');
  const description = watch('description');
  const image = watch('image');

  const eventType = watch('eventType');
  const date = watch('date');
  const startingDate = watch('startingDate');
  const startTime = watch('startTime');
  const endTime = watch('endTime');
  const repeatFrequency = watch('repeatFrequency');
  const recurrence = watch('recurrence');

  const meetingUrl = watch('meetingUrl');
  const capacity = watch('capacity');
  const sendNotification = watch('sendNotification');
  const showParticipantList = watch('showParticipantList');

  const imagePreview = image && image instanceof File ? URL.createObjectURL(image) : null;

  // Mutation for creating event
  const createEventMutation = useMutation({
    mutationFn: async (formData: EventFormData) => {
      const dto = await transformFormDataToCreateEventDto(formData);
      return createEvent(dto);
    },
    onSuccess: () => {
      // Invalidate and refetch events
      queryClient.invalidateQueries({ queryKey: ['events'] });
      queryClient.invalidateQueries({ queryKey: ['calendar-events'] });
      toast({
        title: 'Success',
        description: 'Event created successfully!',
      });
      navigate('/events');
    },
    onError: (error: any) => {
      let message = 'Failed to create event';
      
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
      
      console.error('Create event error:', error);
      
      toast({
        title: 'Error',
        description: message,
      });
    },
  });

  const handlePublish = async () => {
    try {
      const formData = getValues() as EventFormData;
      await createEventMutation.mutateAsync(formData);
    } catch (error) {
      // Error is handled in onError callback
    }
  };

  return (
    <div className="w-full max-w-[650px] mx-auto px-2 py-4">
      <h2 className="text-[22px] font-semibold text-[#15243B] mb-6">Review Your Event</h2>

      {/* SECTION: BASIC DETAILS */}
      <div className="mb-8 border-b pb-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[16px] font-semibold text-[#15243B]">Basic Details</h3>
          <button className="text-[#15243B] underline text-sm" onClick={() => goToStep?.(1)}>
            Edit
          </button>
        </div>

        <p className="mt-2 text-[14px]">
          <b>Title:</b> {title}
        </p>
        <p className="text-[14px]">
          <b>Description:</b> {description}
        </p>

        {imagePreview && (
          <img src={imagePreview} className="w-[180px] h-[100px] object-cover rounded-md mt-2" />
        )}
      </div>

      {/* SECTION: SCHEDULE */}
      <div className="mb-8 border-b pb-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[16px] font-semibold text-[#15243B]">Schedule</h3>
          <button className="text-[#15243B] underline text-sm" onClick={() => goToStep?.(2)}>
            Edit
          </button>
        </div>

        {eventType === 'one-time' ? (
          <>
            <p className="mt-2 text-[14px]">
              <b>Type:</b> One-time Event
            </p>
            <p className="text-[14px]">
              <b>Date:</b> {date}
            </p>
          </>
        ) : (
          <>
            <p className="mt-2 text-[14px]">
              <b>Type:</b> Recurring Event
            </p>
            <p className="text-[14px]">
              <b>Repeat:</b> {repeatFrequency}
            </p>
            <p className="text-[14px]">
              <b>Recurrence:</b> {recurrence} times
            </p>
            <p className="text-[14px]">
              <b>Starting Date:</b> {startingDate}
            </p>
          </>
        )}

        <p className="text-[14px]">
          <b>Start Time:</b> {startTime}
        </p>
        <p className="text-[14px]">
          <b>End Time:</b> {endTime}
        </p>
      </div>

      {/* SECTION: ACCESS */}
      <div className="mb-10">
        <div className="flex justify-between items-center">
          <h3 className="text-[16px] font-semibold text-[#15243B]">Access & Participants</h3>
          <button className="text-[#15243B] underline text-sm" onClick={() => goToStep?.(3)}>
            Edit
          </button>
        </div>

        <p className="mt-2 text-[14px]">
          <b>Meeting URL:</b> {meetingUrl || '---'}
        </p>
        <p className="text-[14px]">
          <b>Capacity:</b> {capacity}
        </p>
        <p className="text-[14px]">
          <b>Send Notifications:</b> {sendNotification ? 'Yes' : 'No'}
        </p>
        <p className="text-[14px]">
          <b>Show Participants:</b> {showParticipantList ? 'Yes' : 'No'}
        </p>
      </div>

      {/* BUTTONS */}
      <div className="flex justify-between mt-10">
        <button
          onClick={prevStep}
          disabled={createEventMutation.isPending}
          className="px-6 py-3 rounded-md border text-white bg-[#15243B]! font-medium disabled:opacity-50"
        >
          Back
        </button>

        <button
          onClick={handlePublish}
          disabled={createEventMutation.isPending}
          className="px-8 py-3 rounded-md font-medium text-white bg-[#15243B]! disabled:opacity-50"
        >
          {createEventMutation.isPending ? 'Publishing...' : 'Publish Event'}
        </button>
      </div>
    </div>
  );
}

export default StepReview;
