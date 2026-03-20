import { useState, useEffect } from "react";
import { Bell, FileText, Trophy, ClipboardCheck, Calendar, Filter } from "lucide-react";
import { apiCall } from "../utils/supabase";

export function Notifications() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [filter, setFilter] = useState<"all" | "assignment" | "sports" | "circular" | "general">("all");

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      const data = await apiCall("/notifications");
      // Add sample notifications if none exist
      const sampleNotifications = [
        {
          id: "1",
          title: "Assignment Due: Machine Learning Project",
          message: "Your Machine Learning project is due on March 15, 2026. Please submit via the assignments portal.",
          type: "assignment",
          createdAt: new Date(2026, 2, 8).toISOString(),
          read: false,
        },
        {
          id: "2",
          title: "Football Match This Saturday",
          message: "Wazewayikhanda University vs. Tech Institute - Saturday 3PM at Main Stadium. All students invited!",
          type: "sports",
          createdAt: new Date(2026, 2, 7).toISOString(),
          read: false,
        },
        {
          id: "3",
          title: "CIRCULAR: Mid-Semester Break Notice",
          message: "The university will observe a mid-semester break from March 20-27, 2026. Classes resume on March 28.",
          type: "circular",
          createdAt: new Date(2026, 2, 5).toISOString(),
          read: true,
        },
        {
          id: "4",
          title: "Basketball Tournament Registration Open",
          message: "Register your team for the annual inter-faculty basketball tournament. Deadline: March 12.",
          type: "sports",
          createdAt: new Date(2026, 2, 4).toISOString(),
          read: false,
        },
        {
          id: "5",
          title: "Assignment Submitted: Digital Forensics Case Study",
          message: "Your assignment has been successfully submitted and is under review by Prof. Wilson.",
          type: "assignment",
          createdAt: new Date(2026, 2, 3).toISOString(),
          read: true,
        },
        {
          id: "6",
          title: "CIRCULAR: Library Extended Hours",
          message: "The library will now be open until 10 PM on weekdays to support your studies during exam preparation.",
          type: "circular",
          createdAt: new Date(2026, 2, 2).toISOString(),
          read: true,
        },
        {
          id: "7",
          title: "Drama Club Performance This Friday",
          message: "Join us for the Drama Club's production of 'The Tempest' at the Arts Building Theater, 7 PM.",
          type: "sports",
          createdAt: new Date(2026, 2, 1).toISOString(),
          read: false,
        },
        {
          id: "8",
          title: "Reminder: Psychology Assignment Due Tomorrow",
          message: "Don't forget to submit your Clinical Psychology case study by 11:59 PM tomorrow.",
          type: "assignment",
          createdAt: new Date(2026, 2, 1).toISOString(),
          read: false,
        },
        {
          id: "9",
          title: "CIRCULAR: Fee Payment Deadline Extended",
          message: "The fee payment deadline has been extended to March 31, 2026. Visit the Fee Management portal for details.",
          type: "circular",
          createdAt: new Date(2026, 1, 28).toISOString(),
          read: true,
        },
        {
          id: "10",
          title: "Chess Club Tournament Results",
          message: "Congratulations to all participants in the Chess Club tournament! View full results on the notice board.",
          type: "sports",
          createdAt: new Date(2026, 1, 26).toISOString(),
          read: true,
        },
      ];

      setNotifications(data.notifications?.length > 0 ? data.notifications : sampleNotifications);
    } catch (error) {
      console.error("Error loading notifications:", error);
      // Use sample data as fallback
      setNotifications([]);
    }
  };

  const filteredNotifications = filter === "all"
    ? notifications
    : notifications.filter((n) => n.type === filter);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "assignment":
        return <ClipboardCheck className="w-5 h-5 text-blue-600" />;
      case "sports":
        return <Trophy className="w-5 h-5 text-green-600" />;
      case "circular":
        return <FileText className="w-5 h-5 text-purple-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "assignment":
        return "bg-blue-100 text-blue-800 border-blue-500";
      case "sports":
        return "bg-green-100 text-green-800 border-green-500";
      case "circular":
        return "bg-purple-100 text-purple-800 border-purple-500";
      default:
        return "bg-gray-100 text-gray-800 border-gray-500";
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Notifications & Circulars</h1>
            <p className="text-gray-600">
              Stay updated with assignments, sports events, and university announcements
            </p>
          </div>
          {unreadCount > 0 && (
            <div className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">
              {unreadCount} New
            </div>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Filter className="w-5 h-5 text-gray-600" />
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter("assignment")}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === "assignment"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Assignments
          </button>
          <button
            onClick={() => setFilter("sports")}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === "sports"
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sports & Activities
          </button>
          <button
            onClick={() => setFilter("circular")}
            className={`px-4 py-2 rounded-md transition-colors ${
              filter === "circular"
                ? "bg-purple-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Circulars
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white rounded-lg shadow-sm p-4 border-l-4 ${
              notification.read ? "opacity-75" : ""
            } ${getTypeColor(notification.type)}`}
          >
            <div className="flex items-start gap-4">
              <div className="bg-white p-2 rounded-lg">{getIcon(notification.type)}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                  {!notification.read && (
                    <span className="ml-2 w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></span>
                  )}
                </div>
                <p className="text-gray-700 mb-2">{notification.message}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(notification.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(
                      notification.type
                    )}`}
                  >
                    {notification.type}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredNotifications.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No notifications in this category</p>
        </div>
      )}
    </div>
  );
}
