import React, { useState, useEffect } from 'react';
import { 
  format, addMonths, subMonths, startOfMonth, 
  endOfMonth, startOfWeek, endOfWeek, isSameMonth, 
  isSameDay, addDays, isAfter, isBefore 
} from 'date-fns';
import { ChevronLeft, ChevronRight, Edit3, Plus, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import './CalendarWall.css';

const CalendarWall = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isFlipping, setIsFlipping] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  
  // State for notes
  const [notes, setNotes] = useState({
    general: "",
    specific: {}
  });

  const triggerFlip = (action) => {
    setIsFlipping(true);
    setTimeout(() => {
      action(); // switch month halfway
      setTimeout(() => {
        setIsFlipping(false);
      }, 50);
    }, 250);
  };

  const nextMonth = () => triggerFlip(() => setCurrentMonth(addMonths(currentMonth, 1)));
  const prevMonth = () => triggerFlip(() => setCurrentMonth(subMonths(currentMonth, 1)));

  const onDateClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  const onDateHover = (day) => {
    if (startDate && !endDate) {
      setHoverDate(day);
    }
  };


  const MONTH_IMAGES = [
    "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?w=800&q=80", // Jan (Snow)
    "https://images.unsplash.com/photo-1478719059408-592965723cbc?w=800&q=80", // Feb (Winter)
    "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80", // Mar (Spring)
    "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?w=800&q=80", // Apr (Green)
    "https://images.unsplash.com/photo-1460500063983-994d4c27756c?w=800&q=80", // May (Flowers replacing broken link)
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", // Jun (Beach)
    "https://images.unsplash.com/photo-1476673160081-cf065607f449?w=800&q=80", // Jul (Summer)
    "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800&q=80", // Aug (Fields)
    "https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?w=800&q=80", // Sep (Autumn)
    "https://images.unsplash.com/photo-1505820013142-f86a3439c5b2?w=800&q=80", // Oct (Leaves)
    "https://images.unsplash.com/photo-1443890923422-7819ed4101c0?w=800&q=80", // Nov (Mist)
    "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=800&q=80", // Dec (Holiday)
  ];

  const renderHeader = () => {
    const monthIndex = currentMonth.getMonth();
    return (
      <div className="header">
        <div className="header-image-container">
          <div className="header-blue-layer"></div>
          <img src={MONTH_IMAGES[monthIndex]} alt={`Landscape for ${format(currentMonth, 'MMMM')}`} className="header-image" />
          
          <div className="header-text-overlay">
            <div className="header-year">{format(currentMonth, 'yyyy')}</div>
            <div className="header-month">{format(currentMonth, 'MMMM')}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = "EEE";
    const startDate = startOfWeek(currentMonth, { weekStartsOn: 1 });

    for (let i = 0; i < 7; i++) {
      days.push(
        <div className="week-day-name" key={i}>
          {format(addDays(startDate, i), dateFormat).toUpperCase()}
        </div>
      );
    }
    return <div className="days-row">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDateView = startOfWeek(monthStart, { weekStartsOn: 1 });

    const rows = [];
    let days = [];
    let day = startDateView;
    let formattedDate = "";

    // Always loop exactly 6 weeks (42 days) to guarantee a perfectly fixed height
    for (let rowIndex = 0; rowIndex < 6; rowIndex++) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, "d");
        const cloneDay = day;
        
        const dateKey = format(cloneDay, 'yyyy-MM-dd');
        const hasNotes = notes.specific[dateKey] && notes.specific[dateKey].trim().length > 0;

        let isSelected = false;
        let isStart = false;
        let isEnd = false;
        let isInRange = false;

        if (startDate && isSameDay(cloneDay, startDate)) {
          isSelected = true;
          isStart = true;
        }
        if (endDate && isSameDay(cloneDay, endDate)) {
          isSelected = true;
          isEnd = true;
        }
        if (startDate && endDate && (isAfter(cloneDay, startDate) && isBefore(cloneDay, endDate))) {
          isInRange = true;
        }
        if (startDate && !endDate && hoverDate && (isAfter(cloneDay, startDate) && isBefore(cloneDay, hoverDate))) {
          isInRange = true;
        }
        if (startDate && !endDate && hoverDate && (isBefore(cloneDay, startDate) && isAfter(cloneDay, hoverDate))) {
          isInRange = true;
        }

        days.push(
          <div
            className={clsx(
              "col cell",
              !isSameMonth(day, monthStart) ? "disabled" : "valid",
              isSelected ? "selected" : "",
              isStart ? "range-start" : "",
              isEnd ? "range-end" : "",
              isInRange ? "in-range" : ""
            )}
            key={day}
            onClick={() => onDateClick(cloneDay)}
            onMouseEnter={() => onDateHover(cloneDay)}
          >
            <span className="number">{formattedDate}</span>
            {hasNotes && <div className="note-indicator" />}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="row" key={day}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="body">{rows}</div>;
  };

  const renderNotes = () => {
    let activeNoteText = notes.general;
    let noteTitle = "Notes";
    let isSpecific = false;
    let dateKey = null;

    if (startDate && !endDate) {
      dateKey = format(startDate, 'yyyy-MM-dd');
      activeNoteText = notes.specific[dateKey] || "";
      noteTitle = format(startDate, 'MMM do, yyyy');
      isSpecific = true;
    }

    const handleNoteChange = (e) => {
      const val = e.target.value;
      if (isSpecific) {
        setNotes(prev => ({ ...prev, specific: { ...prev.specific, [dateKey]: val } }));
      } else {
        setNotes(prev => ({ ...prev, general: val }));
      }
    };

    return (
      <div className="notes-section">
        <h3 className="notes-title">
          <Edit3 className="notes-icon" size={18} />
          {noteTitle}
        </h3>
        
        <textarea
           className="notes-textarea"
           value={activeNoteText}
           onChange={handleNoteChange}
           placeholder="Type here something.."
        />
      </div>
    );
  };

  return (
    <div className="calendar-wall-wrapper">
      {/* Binder Rings remain static above the flipping card */}
      <div className="binder-rings">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="ring-container">
            <div className="ring-hole"></div>
            <div className="ring-metal"></div>
            <div className="ring-hole bottom"></div>
          </div>
        ))}
      </div>

      <div className={clsx("calendar-card", isFlipping && "flipping")}>
        {renderHeader()}
        
        <div className="calendar-content">
          <div className="left-panel">
            {renderNotes()}
          </div>
          
          <div className="right-panel">
            <div className="calendar-controls">
              <button className="control-btn" onClick={prevMonth}>
                <ChevronLeft size={24} />
              </button>
              <h2 className="current-month-title">
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              <button className="control-btn" onClick={nextMonth}>
                <ChevronRight size={24} />
              </button>
            </div>
            
            <div className="calendar-grid">
              {renderDays()}
              {renderCells()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarWall;
