import type { CalendarEvent } from '../App';

interface CalendarGridProps {
  onDaySelect: (day: number) => void;
  events: CalendarEvent[];
}

export default function CalendarGrid({ onDaySelect, events }: CalendarGridProps) {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth();

  const daysOfTheWeek = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const blanks = Array.from({ length: firstDayIndex }, (_, i) => (
    <div key={`blank-${i}`} className="calendar-cell empty" />
  ));

  const calendarCellClicked = (dayNumber: number) => {
    onDaySelect(dayNumber);
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNumber = i + 1;
    const isToday = dayNumber === today.getDate();
    const dayEvents = events.filter((event) => event.day === dayNumber);

    return (
      <button
        type="button"
        onClick={() => calendarCellClicked(dayNumber)}
        key={dayNumber}
        className={`calendar-cell${isToday ? '-today' : ''}`}
      >
        <p className="date-number">{dayNumber}</p>
        <div className="cell-events">
          {dayEvents.map((event, index) => {
            const textColor =
              event.color.toLowerCase() === '#ffffff' ? '#000000' : '#ffffff';

            return (
              <div
                key={index}
                className="event-badge"
                style={{ backgroundColor: event.color, color: textColor }}
              >
                {event.title}
              </div>
            );
          })}
        </div>
      </button>
    );
  });

  return (
    <div className="calendar-grid">
      {daysOfTheWeek.map((day) => (
        <div key={day} className="calendar-weekday">
          {day}
        </div>
      ))}
      {blanks}
      {days}
    </div>
  );
}
