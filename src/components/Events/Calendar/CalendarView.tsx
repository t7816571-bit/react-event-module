import { useState, useMemo, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getMonthCalendar, getWeekDates } from './calendar-utils';
import { getCalendarEventsByDate } from './calendar-events';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import WeeklyCalendarGrid from './WeeklyCalendarGrid';
import SelectedDateEventsPanel from './SelectedDateEventsPanel';
import EventDetailsModal from '../EventDetailsModal';
import { getCalendarEvents } from '@/helpers/services/event.service';
import { transformBackendEventToEventItem } from '@/helpers/utils/event-transforms';
import type { EventItem } from '../event-type';

type CalendarViewProps = {
  eventId?: string;
};

export default function CalendarView({ eventId }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'monthly' | 'weekly'>('monthly');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const dates = getMonthCalendar(currentDate);
  const weekDates = getWeekDates(currentDate);

  // Calculate date range based on current view
  // If eventId is provided, expand range to ensure we can find the event
  const { from, to } = useMemo(() => {
    if (eventId) {
      // Expand range to cover a full year to ensure we find the event
      const startOfYear = new Date(currentDate.getFullYear(), 0, 1);
      const endOfYear = new Date(currentDate.getFullYear(), 11, 31);
      return {
        from: startOfYear.toISOString().split('T')[0],
        to: endOfYear.toISOString().split('T')[0],
      };
    }
    
    if (view === 'monthly') {
      const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
      const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
      return {
        from: firstDay.toISOString().split('T')[0],
        to: lastDay.toISOString().split('T')[0],
      };
    } else {
      // Weekly view
      const weekStart = new Date(weekDates[0]);
      const weekEnd = new Date(weekDates[weekDates.length - 1]);
      return {
        from: weekStart.toISOString().split('T')[0],
        to: weekEnd.toISOString().split('T')[0],
      };
    }
  }, [currentDate, view, weekDates, eventId]);

  // Fetch calendar events
  const { data: calendarEventsData, isLoading } = useQuery({
    queryKey: ['calendar-events', from, to, eventId],
    queryFn: async () => {
      const response = await getCalendarEvents(from, to);
      return response.data.map(transformBackendEventToEventItem);
    },
  });

  const calendarEvents: EventItem[] = calendarEventsData || [];
  const eventsByDate = getCalendarEventsByDate(calendarEvents);

  // Auto-select event when eventId is provided, or reset when eventId is cleared
  useEffect(() => {
    if (eventId && calendarEvents.length > 0) {
      const eventToSelect = calendarEvents.find((e) => e.id === eventId);
      if (eventToSelect && eventToSelect.startDateTime) {
        const eventDate = eventToSelect.startDateTime;
        
        // Set current date to event's month
        setCurrentDate(new Date(eventDate.getFullYear(), eventDate.getMonth(), 1));
        
        // Select the event's date
        setSelectedDate(eventDate);
        
        // Open event details modal
        setSelectedEvent(eventToSelect);
        
        // Ensure monthly view for better event visibility
        setView('monthly');
      } else if (eventId && !eventToSelect) {
        // Event ID exists but event not found (e.g., after deletion)
        // Clear selection
        setSelectedEvent(null);
        setSelectedDate(null);
      }
    } else if (!eventId) {
      // Reset selection when eventId is cleared (e.g., when switching to list tab)
      setSelectedEvent(null);
      setSelectedDate(null);
    }
  }, [eventId, calendarEvents]);

  const selectedEvents =
    selectedDate && eventsByDate[selectedDate.toDateString()]
      ? eventsByDate[selectedDate.toDateString()]
      : [];

  const isPanelOpen = view === 'monthly' && selectedDate && selectedEvents.length > 0;

  return (
    <div className="mt-4">
      {isLoading && (
        <div className="text-center text-sm text-gray-500 mt-12">Loading calendar events...</div>
      )}
      
      {!isLoading && (
        <div
          className={`grid gap-4 transition-all duration-300 ${
            isPanelOpen ? 'grid-cols-12' : 'grid-cols-1'
          }`}
        >
          <div className={isPanelOpen ? 'col-span-9' : 'col-span-12'}>
            <CalendarHeader
            currentMonth={currentDate}
            view={view}
            onViewChange={(v) => {
              setView(v);
              setSelectedDate(null);
              setSelectedEvent(null);
            }}
           onPrev={() => {
            const d = new Date(currentDate);

            if (view === 'monthly') {
              d.setMonth(d.getMonth() - 1);
            } else {
              d.setDate(d.getDate() - 7);
            }
            setCurrentDate(d);
            }}
            onNext={() => {
            const d = new Date(currentDate);

            if (view === 'monthly') {
              d.setMonth(d.getMonth() + 1);
            } else {
              d.setDate(d.getDate() + 7);
            }

            setCurrentDate(d);
            }}
          />
          {view === 'monthly' && (
            <CalendarGrid
              dates={dates}
              eventsByDate={eventsByDate}
              currentMonth={currentDate}
              selectedDate={selectedDate}
              onSelectDate={(date) => {
                if (selectedDate?.toDateString() === date.toDateString()) {
                  setSelectedDate(null);
                  setSelectedEvent(null);
                } else {
                  setSelectedDate(date);
                  setSelectedEvent(null);
                }
              }}
            />
          )}
          {view === 'weekly' && (
            <WeeklyCalendarGrid
              weekDates={weekDates}
              eventsByDate={eventsByDate}
              onEventClick={(event) => setSelectedEvent(event)}
            />
          )}
          </div>

          {/* RIGHT PANEL (MONTHLY ONLY) */}
          {isPanelOpen && (
            <div className="col-span-3">
              <SelectedDateEventsPanel
                date={selectedDate!}
                events={selectedEvents}
                onClose={() => setSelectedDate(null)}
                onEventClick={(event) => setSelectedEvent(event)}
              />
            </div>
          )}
        </div>
      )}

      {/* EVENT DETAILS MODAL */}
      {selectedEvent && (
        <EventDetailsModal
          open={true}
          event={selectedEvent}
          onClose={() => {
            setSelectedEvent(null);
            setSelectedDate(null);
          }}
        />
      )}
    </div>
  );
}
