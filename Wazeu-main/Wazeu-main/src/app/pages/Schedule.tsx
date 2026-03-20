import { useState } from "react";
import { Calendar, Clock, Download, Plus, ChevronLeft, ChevronRight } from "lucide-react";

export function Schedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<"week" | "month">("week");

  const events = [
    {
      id: 1,
      title: "Machine Learning Lecture",
      type: "class",
      startTime: "09:00",
      endTime: "11:00",
      date: "2026-03-08",
      location: "Lecture Hall A",
      professor: "Dr. Sarah Chen",
    },
    {
      id: 2,
      title: "Psychology Workshop",
      type: "class",
      startTime: "14:00",
      endTime: "16:00",
      date: "2026-03-08",
      location: "Psychology Lab",
      professor: "Dr. Senathi Fisha",
    },
    {
      id: 3,
      title: "Digital Forensics Lab",
      type: "class",
      startTime: "10:00",
      endTime: "12:00",
      date: "2026-03-09",
      location: "Computer Lab B",
      professor: "Prof. James Wilson",
    },
    {
      id: 4,
      title: "Football Practice",
      type: "extramural",
      startTime: "16:00",
      endTime: "18:00",
      date: "2026-03-09",
      location: "Sports Field",
    },
    {
      id: 5,
      title: "Assignment Due: Neural Networks",
      type: "deadline",
      startTime: "23:59",
      endTime: "23:59",
      date: "2026-03-10",
    },
    {
      id: 6,
      title: "Drama Club Meeting",
      type: "extramural",
      startTime: "15:00",
      endTime: "17:00",
      date: "2026-03-10",
      location: "Arts Building",
    },
    {
      id: 7,
      title: "Tourism Management Seminar",
      type: "class",
      startTime: "13:00",
      endTime: "15:00",
      date: "2026-03-11",
      location: "Conference Room 2",
      professor: "Dr. Portia Pearl Sifolo",
    },
  ];

  const eventTypeColors = {
    class: "bg-blue-100 border-blue-500 text-blue-900",
    extramural: "bg-green-100 border-green-500 text-green-900",
    deadline: "bg-red-100 border-red-500 text-red-900",
  };

  const getDaysInWeek = (date: Date) => {
    const days = [];
    const start = new Date(date);
    start.setDate(start.getDate() - start.getDay()); // Start from Sunday

    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const weekDays = getDaysInWeek(currentDate);

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return events.filter((event) => event.date === dateStr);
  };

  const handlePrevWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentDate(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentDate(newDate);
  };

  const handleSyncCalendar = (service: string) => {
    alert(`Syncing with ${service}... (This would connect to the actual calendar service)`);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Schedule</h1>
        <p className="text-gray-600">
          Manage your classes, extramural activities, and sync with external calendars
        </p>
      </div>

      {/* Calendar Sync Options */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Calendar Integration</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleSyncCalendar("Google Calendar")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50"
          >
            <Calendar className="w-4 h-4" />
            Sync with Google Calendar
          </button>
          <button
            onClick={() => handleSyncCalendar("Outlook")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50"
          >
            <Calendar className="w-4 h-4" />
            Sync with Outlook
          </button>
          <button
            onClick={() => handleSyncCalendar("Calendly")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50"
          >
            <Calendar className="w-4 h-4" />
            Sync with Calendly
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:border-blue-500 hover:bg-blue-50">
            <Download className="w-4 h-4" />
            Export to iCal
          </button>
        </div>
      </div>

      {/* Calendar View Controls */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrevWeek}
              className="p-2 hover:bg-gray-100 rounded-md"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-semibold text-gray-900">
              {weekDays[0].toLocaleDateString("en-US", { month: "long", day: "numeric" })} -{" "}
              {weekDays[6].toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </h3>
            <button
              onClick={handleNextWeek}
              className="p-2 hover:bg-gray-100 rounded-md"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Today
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              <Plus className="w-4 h-4" />
              Add Event
            </button>
          </div>
        </div>
      </div>

      {/* Week View */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="grid grid-cols-7 gap-px bg-gray-200">
          {weekDays.map((day, index) => {
            const isToday = day.toDateString() === new Date().toDateString();
            const dayEvents = getEventsForDate(day);

            return (
              <div key={index} className="bg-white">
                <div
                  className={`p-3 text-center border-b ${
                    isToday ? "bg-blue-600 text-white" : "bg-gray-50"
                  }`}
                >
                  <p className="text-xs font-medium">
                    {day.toLocaleDateString("en-US", { weekday: "short" })}
                  </p>
                  <p className={`text-lg font-bold ${isToday ? "text-white" : "text-gray-900"}`}>
                    {day.getDate()}
                  </p>
                </div>
                <div className="p-2 min-h-[200px] space-y-2">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className={`p-2 rounded border-l-4 text-xs ${
                        eventTypeColors[event.type as keyof typeof eventTypeColors]
                      }`}
                    >
                      <p className="font-semibold mb-1">{event.title}</p>
                      <p className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.startTime}
                        {event.endTime !== event.startTime && ` - ${event.endTime}`}
                      </p>
                      {event.location && (
                        <p className="mt-1 opacity-75">📍 {event.location}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Event Types</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-700">Classes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-700">Extramural Activities</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-700">Deadlines</span>
          </div>
        </div>
      </div>

      {/* Upcoming Events List */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
        <div className="space-y-3">
          {events.slice(0, 5).map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-500 transition-colors"
            >
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{event.title}</h4>
                <p className="text-sm text-gray-600">
                  {new Date(event.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  • {event.startTime}
                  {event.endTime !== event.startTime && ` - ${event.endTime}`}
                </p>
                {event.location && <p className="text-sm text-gray-600">📍 {event.location}</p>}
                {event.professor && (
                  <p className="text-sm text-gray-600">👨‍🏫 {event.professor}</p>
                )}
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  eventTypeColors[event.type as keyof typeof eventTypeColors]
                }`}
              >
                {event.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}