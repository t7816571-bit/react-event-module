import api from "@/lib/api";
import type { BackendEvent } from "@/helpers/utils/event-transforms";

// Backend DTO type for creating/updating events
export interface CreateEventDto {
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
}

export interface UpdateEventDto {
  title?: string;
  description?: string;
  startDateTime?: string;
  endDateTime?: string;
  repeatFrequency?: string;
  meetingUrl?: string;
  capacity?: number;
  sendNotification?: boolean;
  showParticipantList?: boolean;
}

// 1️⃣ Create Event
export const createEvent = (data: CreateEventDto) => {
  return api.post<BackendEvent>("/events", data);
};

// 2️⃣ Get All Events (List)
export const getEvents = () => {
  return api.get<BackendEvent[]>("/events");
};

// 3️⃣ Calendar Events
export const getCalendarEvents = (from: string, to: string) => {
  return api.get<BackendEvent[]>("/events/calendar", {
    params: { from, to },
  });
};

// 4️⃣ Update Event
export const updateEvent = (id: string, data: UpdateEventDto) => {
  return api.put<BackendEvent>(`/events/${id}`, data);
};

// 5️⃣ Delete Event
export const deleteEvent = (id: string) => {
  return api.delete(`/events/${id}`);
};

// 6️⃣ Attach Document to Event
export const attachDocument = (id: string, documentUrl: string) => {
  return api.post(`/events/${id}/document`, { documentUrl });
};