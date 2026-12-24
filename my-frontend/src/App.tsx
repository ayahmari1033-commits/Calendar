import { useState } from 'react';
import DateHeader from './components/DateHeader';
import CalendarGrid from './components/CalendarGrid';
import AddEvent from './components/EventForm';
import './App.css';

export interface CalendarEvent {
  day: number;
  title: string;
  color: string;
}

function App() {
  const [daySelected, setDaySelected] = useState(0);
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  const handleAddEvent = (day: number, title: string, color: string) => {
    setEvents((prevEvents) => [...prevEvents, {day, title, color}]);
  };

  return (
    <>
      <section className="calendar">
        <DateHeader />
        <CalendarGrid onDaySelect={setDaySelected} events={events}/> 
      </section>

      {daySelected > 0 && (
        <AddEvent 
        selectedDay={daySelected}
        onClose={() => setDaySelected(0)}
        onAddEvent={handleAddEvent}
        />
      )}
    </>
  );
}

export default App;