import MainLayout from '@/components/layout/MainLayout';
import { FilterDropdown } from '@/components/Events/event-filter';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import EventList from '@/components/Events/event-list';
import CalendarView from '@/components/Events/Calendar/CalendarView';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getEvents } from '@/helpers/services/event.service';
import { transformBackendEventToEventItem } from '@/helpers/utils/event-transforms';
import type { EventItem } from '@/components/Events/event-type';

function EventPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const eventId = searchParams.get('eventId');
  const viewParam = searchParams.get('view');
  
  // Derive activeTab from URL params
  const activeTab: 'list' | 'calendar' = viewParam === 'calendar' || eventId ? 'calendar' : 'list';
  
  const [type, setType] = useState('All');
  const [status, setStatus] = useState('All');
  const navigate = useNavigate();

  // Handle tab change by updating URL params
  const handleTabChange = (tab: 'list' | 'calendar') => {
    const newParams = new URLSearchParams(searchParams);
    if (tab === 'calendar') {
      newParams.set('view', 'calendar');
      // Clear eventId when switching FROM list tab to calendar tab
      // This prevents the modal from auto-opening when clicking calendar tab normally
      // If eventId exists and we're already on calendar, it means we came from "Add to Calendar", so preserve it
      if (activeTab === 'list') {
        newParams.delete('eventId');
      }
    } else {
      // List tab: clear both view and eventId
      newParams.delete('view');
      newParams.delete('eventId');
    }
    setSearchParams(newParams, { replace: true });
  };

  // Fetch events from API
  const { data: eventsData, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: async () => {
      const response = await getEvents();
      return response.data.map(transformBackendEventToEventItem);
    },
  });

  const events: EventItem[] = eventsData || [];

  const filteredEvents = events.filter((event) => {
    if (status !== 'All') {
      if (status === 'Upcoming' && event.status !== 'upcoming') return false;
      if (status === 'Completed' && event.status !== 'ended') return false;
    }
    if (type !== 'All') {
      if (type === 'Online' && event.type !== 'recurring') return false;
      if (type === 'Offline' && event.type !== 'one-time') return false;
    }
    return true;
  });

  return (
    <MainLayout activePage="events" searchPlaceholder="Search events...">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex gap-6">
          <span
            onClick={() => handleTabChange('list')}
            className={`pb-3 cursor-pointer font-semibold 
        text-[18px] leading-28px
        ${
          activeTab === 'list' ? 'text-[#15243B] border-b-[3px] border-[#15243B]' : 'text-gray-400'
        }`}
          >
            List
          </span>

          <span
            onClick={() => handleTabChange('calendar')}
            className={`pb-3 cursor-pointer font-semibold
        text-[18px] leading-28px
        ${
          activeTab === 'calendar'
            ? 'text-[#15243B] border-b-[3px] border-[#15243B]'
            : 'text-gray-400'
        }`}
          >
            Calendar
          </span>
        </div>
      </div>

      {/* Filters */}
      {activeTab === 'list' && (
        <div className="flex justify-end mt-4">
          <div className="flex items-center gap-3">
            <FilterDropdown
              label="Type"
              value={type}
              options={['All', 'Online', 'Offline']}
              onChange={setType}
            />

            <FilterDropdown
              label="Status"
              value={status}
              options={['All', 'Upcoming', 'Completed']}
              onChange={setStatus}
            />

            <Button
              variant="default"
              size="sm"
              onClick={() => navigate('/event/create')}
              className="flex items-center gap-2 bg-black! text-white! hover:bg-black/90!"
            >
              <Plus size={14} />
              New Event
            </Button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="text-center text-sm text-gray-500 mt-12">Loading events...</div>
      )}

      {error && (
        <div className="text-center text-sm text-red-500 mt-12">
          Error loading events. Please try again later.
        </div>
      )}

      {!isLoading && !error && activeTab === 'list' && <EventList events={filteredEvents} />}

      {!isLoading && !error && activeTab === 'calendar' && (
        <CalendarView eventId={eventId || undefined} />
      )}
    </MainLayout>
  );
}

export default EventPage;
