import { BookOpen, ClipboardCheck, Calendar, Video, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router";

export function Dashboard() {
  const userName = localStorage.getItem("wazewayikhanda_user") || "Student";
  const attendanceRecords = JSON.parse(
    localStorage.getItem("wazewayikhanda_attendance") || "[]"
  );
  const todayAttendance = attendanceRecords.filter(
    (record: any) => record.date === new Date().toLocaleDateString()
  );

  const quickStats = [
    { label: "Enrolled Courses", value: "8", icon: BookOpen, color: "bg-blue-500" },
    { label: "Pending Assignments", value: "3", icon: ClipboardCheck, color: "bg-orange-500" },
    { label: "Upcoming Tests", value: "2", icon: Calendar, color: "bg-red-500" },
    { label: "Live Sessions", value: "1", icon: Video, color: "bg-green-500" },
    { label: "Group Projects", value: "2", icon: Users, color: "bg-purple-500" },
    { label: "Attendance Rate", value: "95%", icon: TrendingUp, color: "bg-teal-500" },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {userName}!
        </h1>
        <p className="text-gray-600">
          Today is {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
        {todayAttendance.length > 0 && (
          <div className="mt-4 p-4 bg-green-50 rounded-md border border-green-200">
            <p className="text-green-800">
              ✓ Attendance marked at {new Date(todayAttendance[0].loginTime).toLocaleTimeString()}
            </p>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/courses"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <BookOpen className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Browse Courses</h3>
            <p className="text-sm text-gray-600">View all available courses</p>
          </Link>
          <Link
            to="/testing"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <ClipboardCheck className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Take a Test</h3>
            <p className="text-sm text-gray-600">Start a proctored exam</p>
          </Link>
          <Link
            to="/streaming"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Video className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">Join Live Class</h3>
            <p className="text-sm text-gray-600">Watch live streaming</p>
          </Link>
          <Link
            to="/schedule"
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
          >
            <Calendar className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-medium text-gray-900">View Schedule</h3>
            <p className="text-sm text-gray-600">Check your calendar</p>
          </Link>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="bg-blue-100 p-2 rounded-full">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Completed reading: AI Ethics Chapter 3</p>
              <p className="text-sm text-gray-600">2 hours ago</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="bg-green-100 p-2 rounded-full">
              <ClipboardCheck className="w-5 h-5 text-green-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Submitted assignment: Machine Learning Project</p>
              <p className="text-sm text-gray-600">Yesterday</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="bg-purple-100 p-2 rounded-full">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-900">Joined group: Research Team Alpha</p>
              <p className="text-sm text-gray-600">2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}