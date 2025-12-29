export type EventStatus = 'live' | 'upcoming' | 'ended';
export type EventType = 'recurring' | 'one-time';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  date: string; // Formatted date string for display
  time: string;
  status: EventStatus;
  type: EventType;
  isRecurring: boolean;
  recurrenceText?: string;
  addedToCalendar: boolean;
  attendees: string[];
  isGoing: false;
  meetingLink?: string;
  startDateTime?: Date; // Original date for calendar matching
  endDateTime?: Date; // Original end date
  documentUrl?: string; // Document attachment URL
}
