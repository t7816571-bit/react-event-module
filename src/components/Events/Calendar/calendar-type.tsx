// components/Events/calendar/calendar-types.ts

import type { EventItem } from '../event-type';

export type CalendarDay = {
  date: Date;
  isCurrentMonth: boolean;
  events: EventItem[];
};

export type CalendarWeek = CalendarDay[];
