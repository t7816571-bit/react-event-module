// components/Events/calendar/CalendarGrid.tsx
import CalendarDayCell from './CalendarDayCell';
import type { EventItem } from '../event-type';

type Props = {
  dates: Date[];
  eventsByDate: Record<string, EventItem[]>;
  currentMonth: Date;
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
};

export default function CalendarGrid({
  dates,
  eventsByDate,
  currentMonth,
  selectedDate,
  onSelectDate,
}: Props) {
  return (
    <div className="grid grid-cols-7 gap-3 mt-4">
      {dates.map((date) => {
        const key = date.toDateString();

        return (
          <CalendarDayCell
            key={key}
            date={date}
            isCurrentMonth={date.getMonth() === currentMonth.getMonth()}
            events={eventsByDate[key] || []}
            isSelected={selectedDate?.toDateString() === key}
            onSelect={onSelectDate}
          />
        );
      })}
    </div>
  );
}
