import type { EventItem } from '@/components/Events/event-type';

// Backend Event type (what comes from API)
export interface BackendEvent {
  id: string;
  title: string;
  description: string;
  image?: string | null;
  startDateTime: string; // ISO string
  endDateTime: string; // ISO string
  repeatFrequency: string;
  meetingUrl?: string | null;
  capacity?: number | null;
  sendNotification: boolean;
  showParticipantList: boolean;
  documentUrl?: string | null;
  createdAt: string;
}

// Form data type (what the form collects)
export interface EventFormData {
  title: string;
  description: string;
  image: File | null;
  eventType: 'one-time' | 'recurring';
  date?: string; // YYYY-MM-DD
  startingDate?: string; // YYYY-MM-DD for recurring
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  repeatFrequency?: string;
  recurrence?: number;
  meetingUrl?: string;
  capacity?: string;
  sendNotification: boolean;
  showParticipantList: boolean;
}

// Compute event status from dates
function computeStatus(startDateTime: Date, endDateTime: Date): 'live' | 'upcoming' | 'ended' {
  const now = new Date();
  if (now < startDateTime) return 'upcoming';
  if (now > endDateTime) return 'ended';
  return 'live';
}

// Format date for display
function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format time range for display
function formatTimeRange(start: Date, end: Date): string {
  const startTime = start.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  const endTime = end.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${startTime} – ${endTime}`;
}

// Transform backend event to frontend EventItem
export function transformBackendEventToEventItem(backendEvent: BackendEvent): EventItem {
  const startDate = new Date(backendEvent.startDateTime);
  const endDate = new Date(backendEvent.endDateTime);
  const status = computeStatus(startDate, endDate);
  const isRecurring = backendEvent.repeatFrequency !== 'None' && backendEvent.repeatFrequency !== '';

  return {
    id: backendEvent.id,
    title: backendEvent.title,
    description: backendEvent.description,
    image: backendEvent.image || '',
    date: formatDate(startDate),
    time: formatTimeRange(startDate, endDate),
    status,
    type: isRecurring ? 'recurring' : 'one-time',
    isRecurring,
    recurrenceText: isRecurring ? backendEvent.repeatFrequency : undefined,
    addedToCalendar: false, // This would come from user preferences/API
    attendees: [], // This would come from a separate API call
    isGoing: false, // This would come from user's RSVP status
    meetingLink: backendEvent.meetingUrl || undefined,
    startDateTime: startDate, // Store original date for calendar matching
    endDateTime: endDate, // Store original end date
    documentUrl: backendEvent.documentUrl || undefined,
  };
}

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

// Transform form data to backend DTO
export async function transformFormDataToCreateEventDto(
  formData: EventFormData
): Promise<{
  title: string;
  description: string;
  image?: string;
  startDateTime: string;
  endDateTime: string;
  repeatFrequency: string;
  meetingUrl?: string;
  capacity?: number;
  sendNotification: boolean;
  showParticipantList: boolean;
}> {
  // Determine the date to use
  const dateStr = formData.eventType === 'one-time' ? formData.date : formData.startingDate;
  if (!dateStr) {
    throw new Error('Date is required');
  }

  // Combine date and time into ISO datetime strings
  const startDateTime = new Date(`${dateStr}T${formData.startTime}`);
  const endDateTime = new Date(`${dateStr}T${formData.endTime}`);

  // If end time is before start time, assume it's the next day
  if (endDateTime <= startDateTime) {
    endDateTime.setDate(endDateTime.getDate() + 1);
  }

  const dto: {
    title: string;
    description: string;
    image?: string;
    startDateTime: string;
    endDateTime: string;
    repeatFrequency: string;
    meetingUrl?: string;
    capacity?: number;
    sendNotification: boolean;
    showParticipantList: boolean;
  } = {
    title: formData.title,
    description: formData.description,
    startDateTime: startDateTime.toISOString(),
    endDateTime: endDateTime.toISOString(),
    repeatFrequency: formData.eventType === 'recurring' ? formData.repeatFrequency || 'Daily' : 'None',
    sendNotification: formData.sendNotification,
    showParticipantList: formData.showParticipantList,
  };

  if (formData.meetingUrl) {
    dto.meetingUrl = formData.meetingUrl;
  }

  if (formData.capacity) {
    dto.capacity = parseInt(formData.capacity, 10);
  }

  // Convert image File to base64 string
  if (formData.image && formData.image instanceof File) {
    try {
      dto.image = await fileToBase64(formData.image);
    } catch (error) {
      console.error('Error converting image to base64:', error);
      // Continue without image if conversion fails
    }
  }

  return dto;
}

