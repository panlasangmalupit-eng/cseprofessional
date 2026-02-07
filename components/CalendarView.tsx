import React, { useState } from 'react';
import { getLocalDateStr } from '../utils';
import './CalendarView.css';

interface CalendarViewProps {
  schedule: Record<string, 'EXAM' | 'REVIEW'>;
  onToggleSchedule: (dateStr: string) => void;
  onDownloadICS: () => void;
  userName?: string;
}

const CalendarView: React.FC<CalendarViewProps> = ({ schedule, onToggleSchedule, onDownloadICS, userName }) => {
  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'Year' | 'Month' | 'Week' | 'Day' | 'Events'>('Month');
  const [showSyncInfo, setShowSyncInfo] = useState(false);

  // Helper: Date formatting
  const formatDateFull = (date: Date) => date.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' });
  const formatMonthYear = (date: Date) => date.toLocaleString('default', { month: 'long', year: 'numeric' }).toUpperCase();

  // Navigation Handlers
  const handlePrev = () => {
    if (viewMode === 'Year') {
      setCalendarDate(new Date(calendarDate.getFullYear() - 1, 0, 1));
    } else if (viewMode === 'Month') {
      setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
    } else if (viewMode === 'Week') {
      const newDate = new Date(calendarDate);
      newDate.setDate(calendarDate.getDate() - 7);
      setCalendarDate(newDate);
    } else if (viewMode === 'Day') {
      const newDate = new Date(calendarDate);
      newDate.setDate(calendarDate.getDate() - 1);
      setCalendarDate(newDate);
      setSelectedDate(newDate);
    }
  };

  const handleNext = () => {
    if (viewMode === 'Year') {
      setCalendarDate(new Date(calendarDate.getFullYear() + 1, 0, 1));
    } else if (viewMode === 'Month') {
      setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
    } else if (viewMode === 'Week') {
      const newDate = new Date(calendarDate);
      newDate.setDate(calendarDate.getDate() + 7);
      setCalendarDate(newDate);
    } else if (viewMode === 'Day') {
      const newDate = new Date(calendarDate);
      newDate.setDate(calendarDate.getDate() + 1);
      setCalendarDate(newDate);
      setSelectedDate(newDate);
    }
  };

  // Icons
  const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width: '20px', height: '20px'}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
  );

  const ChevronRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{width: '20px', height: '20px'}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
  );

  const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{width: '22px', height: '22px'}}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  );

  // --- Renderers ---

  const renderHeader = () => {
    if (viewMode === 'Events') return null; // No nav for all events list

    // Special Header for Year View to match design
    if (viewMode === 'Year') {
        return (
            <div className="calendar-header-year">
                <button className="nav-btn-simple" onClick={handlePrev}><ChevronLeftIcon /></button>
                <div className="year-title" style={{margin: '0 2rem'}}>{calendarDate.getFullYear()}</div>
                <button className="nav-btn-simple" onClick={handleNext}><ChevronRightIcon /></button>
            </div>
        );
    }

    let title = '';
    if (viewMode === 'Month') title = formatMonthYear(calendarDate);
    else if (viewMode === 'Week') {
      // Get start of week (Sunday)
      const startOfWeek = new Date(calendarDate);
      startOfWeek.setDate(calendarDate.getDate() - calendarDate.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(startOfWeek.getDate() + 6);
      
      const startMonth = startOfWeek.toLocaleString('default', { month: 'short' });
      const endMonth = endOfWeek.toLocaleString('default', { month: 'short' });
      
      if (startMonth === endMonth) {
        title = `${startMonth.toUpperCase()} ${startOfWeek.getFullYear()}`;
      } else {
        title = `${startMonth.toUpperCase()} - ${endMonth.toUpperCase()} ${endOfWeek.getFullYear()}`;
      }
    } else if (viewMode === 'Day') {
      title = formatDateFull(calendarDate).toUpperCase();
    }

    return (
      <div className="calendar-header-simple">
         <div className="calendar-nav-simple">
            <button className="nav-btn-simple" onClick={handlePrev}><ChevronLeftIcon /></button>
            <span className="current-month">{title}</span>
            <button className="nav-btn-simple" onClick={handleNext}><ChevronRightIcon /></button>
         </div>
         <button 
            className="btn-sync-icon"
            onClick={() => setShowSyncInfo(true)}
            title="Sync to Phone"
         >
            <CalendarIcon />
         </button>
      </div>
    );
  };

  const renderYearView = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const currentYear = calendarDate.getFullYear();
    const today = new Date();
    const currentMonthIdx = today.getMonth();
    const currentYearVal = today.getFullYear();

    const renderMiniMonth = (monthName: string, monthIndex: number) => {
        const daysInMonth = new Date(currentYear, monthIndex + 1, 0).getDate();
        // Get start day (0=Sun, 1=Mon...). We want Mon=0, Sun=6.
        const firstDayObj = new Date(currentYear, monthIndex, 1);
        const startDay = (firstDayObj.getDay() + 6) % 7; 

        const days = [];
        // Empty slots for start offset
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className="mini-day empty"></div>);
        }

        // Days
        for (let d = 1; d <= daysInMonth; d++) {
            const dateObj = new Date(currentYear, monthIndex, d);
            const dateStr = getLocalDateStr(dateObj);
            const isToday = currentYear === currentYearVal && monthIndex === currentMonthIdx && d === today.getDate();
            // Check if selected (visual feedback)
            const isSelected = getLocalDateStr(selectedDate) === dateStr;
            const hasEvent = schedule[dateStr];
            
            let dayClass = 'mini-day';
            if (isToday) dayClass += ' today';
            else if (isSelected) dayClass += ' selected'; // Only show selected if not today (or handle priority)
            
            // Optional: Event indicator dot could be added here if desired
            
            days.push(
                <div 
                    key={d} 
                    className={dayClass}
                    onClick={(e) => {
                        e.stopPropagation();
                        setCalendarDate(new Date(currentYear, monthIndex, d));
                        setSelectedDate(new Date(currentYear, monthIndex, d));
                        // Optional: Switch to day view or just select? User prompt implies seeing the year view mostly.
                        // We'll keep them in Year view but update selection, or maybe switch to Month view?
                        // "ito ung kalalabasan pag ma pindot ung yearly" -> implies this IS the view.
                        // Clicking a month usually drills down. Let's make clicking the *header* drill down.
                    }}
                >
                    {d}
                </div>
            );
        }

        return (
            <div key={monthName} className="mini-month-card">
                <div 
                    className={`mini-month-title ${monthIndex === currentMonthIdx && currentYear === currentYearVal ? 'current' : ''}`}
                    onClick={() => {
                        setCalendarDate(new Date(currentYear, monthIndex, 1));
                        setViewMode('Month');
                    }}
                >
                    {monthName}
                </div>
                <div className="mini-week-header">
                    {weekDays.map((d, i) => <span key={i}>{d}</span>)}
                </div>
                <div className="mini-days-grid">
                    {days}
                </div>
            </div>
        );
    };

    return (
      <div className="calendar-year-grid-detailed">
        {months.map((month, index) => renderMiniMonth(month, index))}
      </div>
    );
  };

  const renderMonthView = () => {
    const getDaysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    const getFirstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

    const daysInMonth = getDaysInMonth(calendarDate);
    const firstDay = getFirstDayOfMonth(calendarDate);
    const emptySlots = Array.from({ length: firstDay });
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
      <>
        <div className="week-days">
           {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
               <div key={day} className="week-day">{day}</div>
           ))}
        </div>
        <div className="days-grid">
           {emptySlots.map((_, i) => <div key={`empty-${i}`} />)}
           {days.map(day => renderDayCell(day))}
        </div>
      </>
    );
  };

  const renderWeekView = () => {
    // Calculate week days starting from Sunday
    const startOfWeek = new Date(calendarDate);
    startOfWeek.setDate(calendarDate.getDate() - calendarDate.getDay());
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      weekDays.push(d);
    }

    return (
      <>
        <div className="week-days">
           {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
               <div key={day} className="week-day">{day}</div>
           ))}
        </div>
        <div className="days-grid">
           {weekDays.map((date, i) => {
             // We reuse renderDayCell but need to handle it being a specific date object, not just a day number
             // So let's adapt renderDayCell or create a specific one.
             // Easier to adapt logic:
             return renderDayCell(date.getDate(), date); // Pass explicit date object
           })}
        </div>
      </>
    );
  };

  const renderDayCell = (day: number, explicitDate?: Date) => {
    // If explicitDate is provided (Week view), use it. Otherwise construct from calendarDate (Month view).
    const dateObj = explicitDate || new Date(calendarDate.getFullYear(), calendarDate.getMonth(), day);
    const dateStr = getLocalDateStr(dateObj);
    const isToday = getLocalDateStr(new Date()) === dateStr;
    const isSelected = getLocalDateStr(selectedDate) === dateStr;
    const status = schedule[dateStr];

    let dayClass = 'calendar-day';
    if (isToday) dayClass += ' today';
    if (isSelected) dayClass += ' selected';
    if (status) dayClass += ` has-event type-${status.toLowerCase()}`;

    return (
      <div 
        key={dateStr} 
        onClick={() => {
          setSelectedDate(dateObj);
          if (viewMode === 'Month') {
            // Only toggle schedule in Month view context usually, but OK to do here too?
            // User might expect to just select. Let's keep toggle behavior.
            onToggleSchedule(dateStr);
          } else {
             // In week view, maybe just select?
             onToggleSchedule(dateStr);
          }
        }}
        className={dayClass}
      >
        <div className="calendar-day-number">{day}</div>
        {status && (
          <div className={`calendar-dot ${status === 'EXAM' ? 'dot-danger' : 'dot-success'}`}></div>
        )}
      </div>
    );
  };

  const renderDayView = () => {
    // In Day view, we just show the events section but larger/different?
    // Actually, user wants "Year Month Week Day Events" tabs.
    // "Day" view usually shows hourly slots. But we don't have hourly data.
    // So "Day" view will just be the detailed event card for that day.
    return (
        <div className="calendar-day-detail-view">
             {/* We can reuse the event card logic but maybe add more details or "Add Event" button if empty */}
             {renderEventsSection(true)} 
        </div>
    );
  };

  const renderEventsView = () => {
    // List all future events
    const todayStr = getLocalDateStr(new Date());
    const events = Object.entries(schedule)
        .filter(([dateStr]) => dateStr >= todayStr)
        .sort(([a], [b]) => a.localeCompare(b));

    if (events.length === 0) {
        return (
            <div className="empty-state-container">
                <div className="event-card event-empty">
                    <div className="event-details" style={{textAlign: 'center', padding: '2rem'}}>
                        <div className="event-title">No upcoming events</div>
                        <div className="event-subtitle">Schedule a review session to get started!</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="events-list-view">
            {events.map(([dateStr, status]) => {
                const date = new Date(dateStr);
                return (
                    <div key={dateStr} className="event-list-item">
                        <div className="event-list-date">
                            <span className="event-day">{date.getDate()}</span>
                            <span className="event-month">{date.toLocaleString('default', { month: 'short' }).toUpperCase()}</span>
                        </div>
                        <div className={`event-card ${status === 'EXAM' ? 'event-exam' : 'event-review'}`} style={{flex: 1}}>
                            <div className="event-time">All day</div>
                            <div className="event-details">
                                <div className="event-title">
                                    {status === 'EXAM' ? 'Civil Service Exam' : 'Scheduled Review Session'}
                                </div>
                                <div className="event-subtitle">
                                    {date.toLocaleDateString('default', { weekday: 'long' })}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
  };

  const renderEventsSection = (isDayView = false) => {
    // In Day view, show for calendarDate (which moves with nav). 
    // In other views, show for selectedDate (clicked by user).
    const targetDate = isDayView ? calendarDate : selectedDate;
    const targetDateStr = getLocalDateStr(targetDate);
    const status = schedule[targetDateStr];
    const isToday = getLocalDateStr(new Date()) === targetDateStr;

    return (
        <div className="calendar-events-section">
            <div className="events-header-row">
                <h3 className="events-header">
                {isToday ? 'TODAY' : targetDate.toLocaleDateString('default', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}
                </h3>
                {status && (
                    <div className="event-legend">
                        <span className={`legend-dot ${status === 'EXAM' ? 'legend-exam' : 'legend-review'}`}></span>
                        <span className="legend-text">{status === 'EXAM' ? 'Exam Day' : 'Review Day'}</span>
                    </div>
                )}
            </div>
            
            <div className="events-list">
              {status ? (
                <div className={`event-card ${status === 'EXAM' ? 'event-exam' : 'event-review'}`}>
                  <div className="event-time">All day</div>
                  <div className="event-details">
                    <div className="event-title">
                      {status === 'EXAM' ? 'Civil Service Exam' : 'Scheduled Review Session'}
                    </div>
                    <div className="event-subtitle">
                      {status === 'EXAM' ? 'Good luck! You got this.' : 'Focus on your weak areas.'}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="event-card event-empty" onClick={() => !isDayView && onToggleSchedule(targetDateStr)}>
                  <div className="event-time">All day</div>
                  <div className="event-details">
                    <div className="event-title">No events scheduled</div>
                    <div className="event-subtitle">Tap to add a study schedule</div>
                  </div>
                </div>
              )}
            </div>
          </div>
    );
  };

  return (
    <div className="calendar-view-container animate-fade-in">
      {/* Top Tabs */}
      <div className="calendar-tabs-container">
        <div className="calendar-tabs">
          {['Year', 'Month', 'Week', 'Day', 'Events'].map((mode) => (
            <div 
              key={mode}
              className={`calendar-tab ${viewMode === mode ? 'active' : ''}`}
              onClick={() => {
                  setViewMode(mode as any);
                  // Reset calendar date to selected date when switching views for continuity
                  // except for Year view which defaults to current year
                  if (mode !== 'Year' && mode !== 'Events') {
                      setCalendarDate(selectedDate); 
                  }
              }}
            >
              {mode}
            </div>
          ))}
        </div>
      </div>

      {showSyncInfo && (
        <div className="alert alert-info" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
                <strong>Sync Instructions:</strong> Download the .ics file and open it to add to your Google/Apple Calendar.
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-sm btn-primary" onClick={() => { onDownloadICS(); setShowSyncInfo(false); }}>Download Now</button>
                <button className="btn btn-sm btn-outline" onClick={() => setShowSyncInfo(false)}>Close</button>
            </div>
        </div>
      )}

      <div className="calendar-container">
          {/* Header (Nav) */}
          {renderHeader()}
          
          {/* Main Content Area with Transition */}
          <div key={viewMode} className="calendar-content-transition">
            {viewMode === 'Year' && renderYearView()}
            {viewMode === 'Month' && renderMonthView()}
            {viewMode === 'Week' && renderWeekView()}
            {viewMode === 'Day' && renderDayView()}
            {viewMode === 'Events' && renderEventsView()}
          </div>
          
          {/* Events Section (Only for Month/Week views as auxiliary info) */}
          {(viewMode === 'Month' || viewMode === 'Week') && renderEventsSection()}
      </div>
    </div>
  );
};

export default CalendarView;
