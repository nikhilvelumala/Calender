
        const events = [
            {
                id: 1,
                date: "2025-11-05",
                startTime: "00:00",
                endTime: "01:30",
                color: "#f6be23",
                title: "Daily Standup",
                description: "Team daily standup meeting"
            },
            {
                id: 2,
                date: "2025-11-05",
                startTime: "16:30",
                endTime: "19:30",
                color: "#f6501e",
                title: "Weekly catchup",
                description: "Weekly team catchup session"
            },
            {
                id: 3,
                date: "2025-11-06",
                startTime: "11:00",
                endTime: "14:00",
                color: "#4895ef",
                title: "Collaboration session",
                description: "Team collaboration and brainstorming"
            },
            {
                id: 4,
                date: "2025-11-06",
                startTime: "15:00",
                endTime: "16:00",
                color: "#4cc9f0",
                title: "Lunch",
                description: "Team lunch meeting"
            },
            {
                id: 5,
                date: "2025-11-07",
                startTime: "00:00",
                endTime: "23:59",
                color: "#f6be23",
                title: "Christmas Eve",
                description: "Christmas Eve celebration"
            },
            {
                id: 6,
                date: "2025-11-07",
                startTime: "13:00",
                endTime: "14:20",
                color: "#f6501e",
                title: "Worship Stand Up",
                description: "Weekly worship and standup"
            },
            {
                id: 7,
                date: "2025-11-07",
                startTime: "11:30",
                endTime: "12:00",
                color: "#4895ef",
                title: "Team alignment",
                description: "Team alignment meeting"
            },
            {
                id: 8,
                date: "2025-11-08",
                startTime: "10:15",
                endTime: "11:30",
                color: "#4cc9f0",
                title: "Collaboration session",
                description: "Team collaboration session"
            },
            {
                id: 9,
                date: "2025-11-08",
                startTime: "16:00",
                endTime: "16:45",
                color: "#f6be23",
                title: "Lunch with Sabrina",
                description: "Lunch meeting with Sabrina"
            },
            {
                id: 10,
                date: "2025-11-09",
                startTime: "11:00",
                endTime: "11:30",
                color: "#f6501e",
                title: "Review work place safety",
                description: "Workplace safety review meeting"
            },
            {
                id: 11,
                date: "2025-11-09",
                startTime: "11:30",
                endTime: "12:00",
                color: "#4895ef",
                title: "Team alignment",
                description: "Team alignment meeting"
            },
            {
                id: 12,
                date: "2025-11-10",
                startTime: "11:00",
                endTime: "11:30",
                color: "#4cc9f0",
                title: "Review work place safety",
                description: "Workplace safety review meeting"
            },
            {
                id: 13,
                date: "2025-11-10",
                startTime: "11:30",
                endTime: "12:00",
                color: "#f6be23",
                title: "Team alignment",
                description: "Team alignment meeting"
            },
            {
                id: 14,
                date: "2025-11-11",
                startTime: "08:00",
                endTime: "09:00",
                color: "#f6501e",
                title: "Breakfast with Steven",
                description: "Breakfast meeting with Steven"
            },
            {
                id: 15,
                date: "2025-11-11",
                startTime: "22:00",
                endTime: "23:59",
                color: "#4895ef",
                title: "Oilers vs Flames",
                description: "Hockey game: Oilers vs Flames"
            },
            {
                id: 16,
                date: "2025-11-02",
                startTime: "10:00",
                endTime: "11:00",
                color: "#4cc9f0",
                title: "Weekend Planning",
                description: "Weekly planning session"
            }
        ];

        let currentDate = new Date(2025, 10, 1); 
        const today = new Date(2025, 10, 5); 

        const calendarGrid = document.getElementById('calendar-grid');
        const currentMonthElement = document.getElementById('current-month');
        const prevMonthButton = document.getElementById('prev-month');
        const nextMonthButton = document.getElementById('next-month');
        const todayButton = document.getElementById('today-btn');
        const upcomingEventsElement = document.getElementById('upcoming-events');
        const eventModal = new bootstrap.Modal(document.getElementById('eventModal'));


        function initCalendar() {
            renderCalendar();
            renderUpcomingEvents();
            
            
            prevMonthButton.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });
            
            nextMonthButton.addEventListener('click', () => {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });
            
            todayButton.addEventListener('click', () => {
                currentDate = new Date(2025, 10, 1); 5
                renderCalendar();
            });
        }

        
        function renderCalendar() {
            calendarGrid.innerHTML = '';
            
            currentMonthElement.textContent = currentDate.toLocaleString('default', { 
                month: 'long', 
                year: 'numeric' 
            });
            
            const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), -1);
            const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
            const daysInMonth = lastDay.getDate();
            const startingDay = firstDay.getDay(); 
            
            const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
            
            let dayCount = 0;
            
            for (let i = 0; i < startingDay; i++) {
                const dayElement = createDayElement(prevMonthLastDay - startingDay + i + 1, true);
                calendarGrid.appendChild(dayElement);
                dayCount++;
            }
            
            for (let i = 1; i <= daysInMonth; i++) {
                const dayElement = createDayElement(i, false);
                calendarGrid.appendChild(dayElement);
                dayCount++;
            }
            
            const remainingDays = 42 - dayCount;
            for (let i = 1; i <= remainingDays; i++) {
                const dayElement = createDayElement(i, true);
                calendarGrid.appendChild(dayElement);
            }
        }

        function createDayElement(dayNumber, isOtherMonth) {
            const dayElement = document.createElement('div');
            dayElement.className = 'day';
            
            if (isOtherMonth) {
                dayElement.classList.add('other-month');
            }
            
            if (
                !isOtherMonth &&
                dayNumber === today.getDate() &&
                currentDate.getMonth() === today.getMonth() &&
                currentDate.getFullYear() === today.getFullYear()
            ) {
                dayElement.classList.add('today');
            }
            
            const dayNumberElement = document.createElement('div');
            dayNumberElement.className = 'day-number';
            dayNumberElement.textContent = dayNumber;
            dayElement.appendChild(dayNumberElement);
            
            if (!isOtherMonth) {
                const dateString = formatDate(currentDate.getFullYear(), currentDate.getMonth() + 1, dayNumber);
                const dayEvents = getEventsForDate(dateString);
                
                if (dayEvents.length > 0) {
                
                    dayEvents.sort((a, b) => a.startTime.localeCompare(b.startTime));
                    
                
                    const hasConflict = checkForConflicts(dayEvents);
                    
                
                    const eventsToShow = dayEvents.slice(0, 2);
                    eventsToShow.forEach(event => {
                        const eventElement = document.createElement('div');
                        eventElement.className = 'event';
                        eventElement.style.backgroundColor = event.color;
                        
                        if (hasConflict) {
                            eventElement.classList.add('event-conflict');
                        }
                        
                        eventElement.textContent = `${formatTime(event.startTime)} ${event.title}`;
                        eventElement.addEventListener('click', () => showEventDetails(event));
                        dayElement.appendChild(eventElement);
                    });
                    
        
                    if (dayEvents.length > 2) {
                        const moreElement = document.createElement('div');
                        moreElement.className = 'event-more';
                        moreElement.textContent = `+${dayEvents.length - 2} more`;
                        moreElement.addEventListener('click', () => showDayEvents(dateString, dayEvents));
                        dayElement.appendChild(moreElement);
                    }
                }
            }
            
            return dayElement;
        }

    
        function getEventsForDate(dateString) {
            return events.filter(event => event.date === dateString);
        }

        function checkForConflicts(dayEvents) {
            for (let i = 0; i < dayEvents.length - 1; i++) {
                for (let j = i + 1; j < dayEvents.length; j++) {
                    if (isTimeOverlap(dayEvents[i], dayEvents[j])) {
                        return true;
                    }
                }
            }
            return false;
        }


        function isTimeOverlap(event1, event2) {
            const start1 = timeToMinutes(event1.startTime);
            const end1 = timeToMinutes(event1.endTime);
            const start2 = timeToMinutes(event2.startTime);
            const end2 = timeToMinutes(event2.endTime);
            
            return (start1 < end2 && end1 > start2);
        }

        function timeToMinutes(timeStr) {
            const [hours, minutes] = timeStr.split(':').map(Number);
            return hours * 60 + minutes;
        }

        // Format date as YYYY-MM-DD
        function formatDate(year, month, day) {
            return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
        }

        // Format time for display (convert 24h to 12h)
        function formatTime(timeStr) {
            const [hours, minutes] = timeStr.split(':').map(Number);
            const period = hours >= 12 ? 'PM' : 'AM';
            const displayHours = hours % 12 || 12;
            return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
        }

        function showEventDetails(event) {
            const modalBody = document.getElementById('eventModalBody');
            modalBody.innerHTML = `
                <div class="mb-3">
                    <span class="event-color" style="background-color: ${event.color};"></span>
                    <strong>${event.title}</strong>
                </div>
                <div class="mb-2">
                    <small class="text-muted">Date</small>
                    <div>${formatDisplayDate(event.date)}</div>
                </div>
                <div class="mb-2">
                    <small class="text-muted">Time</small>
                    <div>${formatTime(event.startTime)} - ${formatTime(event.endTime)}</div>
                </div>
                <div class="mb-2">
                    <small class="text-muted">Description</small>
                    <div>${event.description}</div>
                </div>
            `;
            
            document.getElementById('eventModalLabel').textContent = event.title;
            eventModal.show();
        }

        function showDayEvents(dateString, dayEvents) {
            const modalBody = document.getElementById('eventModalBody');
            let eventsHTML = `<h6 class="mb-3">Events for ${formatDisplayDate(dateString)}</h6>`;
            
            dayEvents.forEach(event => {
                eventsHTML += `
                    <div class="event-list-item mb-2 p-2" style="border-left-color: ${event.color};">
                        <div class="d-flex justify-content-between">
                            <strong>${event.title}</strong>
                            <small>${formatTime(event.startTime)} - ${formatTime(event.endTime)}</small>
                        </div>
                        <div class="small text-muted">${event.description}</div>
                    </div>
                `;
            });
            
            modalBody.innerHTML = eventsHTML;
            document.getElementById('eventModalLabel').textContent = `Events for ${formatDisplayDate(dateString)}`;
            eventModal.show();
        }

        // Format date for display
        function formatDisplayDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }

        function renderUpcomingEvents() {
            // Sort events by date and time
            const sortedEvents = [...events].sort((a, b) => {
                const dateCompare = a.date.localeCompare(b.date);
                if (dateCompare !== 0) return dateCompare;
                return a.startTime.localeCompare(b.startTime);
            });
            
            const upcomingEvents = sortedEvents.slice(0, 5);
            
            upcomingEventsElement.innerHTML = '';
            
            if (upcomingEvents.length === 0) {
                upcomingEventsElement.innerHTML = '<p class="text-muted">No upcoming events</p>';
                return;
            }
            
            upcomingEvents.forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.className = 'event-list-item';
                eventElement.style.borderLeftColor = event.color;
                eventElement.innerHTML = `
                    <div class="d-flex justify-content-between align-items-start">
                        <div>
                            <strong>${event.title}</strong>
                            <div class="small text-muted">${formatDisplayDate(event.date)}</div>
                        </div>
                        <small>${formatTime(event.startTime)}</small>
                    </div>
                `;
                eventElement.addEventListener('click', () => showEventDetails(event));
                upcomingEventsElement.appendChild(eventElement);
            });
        }

        document.addEventListener('DOMContentLoaded', initCalendar);
   