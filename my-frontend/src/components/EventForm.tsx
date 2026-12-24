
import { useState } from "react";

interface AddEventProps {
    selectedDay: number;
    onClose: () => void;
    onAddEvent: (day: number, title: string, color: string) => void;
}



export default function AddEvent({ selectedDay, onClose, onAddEvent }: AddEventProps)
{

    const today = new Date();

    // Get the date the user selected 
    const selectedDate = new Date(today.getFullYear(), today.getMonth(), selectedDay);
    const monthName = selectedDate.toLocaleDateString('en-US', { month: 'long'});

    const [title, setTitle] = useState('');
    const [color, setColor] = useState('#FFFFFF')
    const [error, setError] = useState('');
    

    const handleSave = () => {
        if (!title.trim()) {
            setError("Please enter an event title");
            return;
        }

        onAddEvent(selectedDay, title, color);
        onClose();
    }

    return (
        <div className="event-manager">
            <h3>Add an event for {monthName} {selectedDay} </h3>
            <label className="event-label">
                Event Name:
                <input 
                    type='text'
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        if (error) setError('');
                    }}
                    
                 /> 
            </label>
            {error && <p className='error-message'>{error}</p>}
            <label className="customize-label">
                Label:
                <input
                    type='color'
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                />
            </label>
            <button type="button" className="exit-button" onClick={onClose}>
                X
            </button>

            <button type="button" className="add-event" onClick={handleSave}>
                Add Event
            </button>
        </div>
    )
}