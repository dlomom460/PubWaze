import { useState } from "react";
import { FileText, Calendar, TrendingUp, Download, Filter } from "lucide-react";

export function Reports() {
  const [selectedReport, setSelectedReport] = useState<"attendance" | "duties" | "performance">("attendance");

  // Get attendance data from localStorage
  const attendanceRecords = JSON.parse(
    localStorage.getItem("wazewayikhanda_attendance") || "[]"
  );

  const mockDuties = [
    { id: 1, duty: "Library Assistant", date: "2026-03-05", hours: 4, status: "Completed" },
    { id: 2, duty: "Lab Monitor", date: "2026-03-03", hours: 3, status: "Completed" },
    { id: 3, duty: "Peer Tutor", date: "2026-03-01", hours: 2, status: "Completed" },
    { id: 4, duty: "Event Volunteer", date: "2026-02-28", hours: 5, status: "Completed" },
  ];

  const mockPerformance = [
    { course: "Machine Learning", grade: "A", percentage: 92, credits: 4 },
    { course: "Clinical Psychology", grade: "A-", percentage: 88, credits: 3 },
    { course: "Digital Forensics", grade: "B+", percentage: 85, credits: 3 },
    { course: "Tourism Management", grade: "A", percentage: 91, credits: 3 },
    { course: "Strategic Management", grade: "B", percentage: 82, credits: 4 },
  ];

  const calculateAttendanceRate = () => {
    // Mock calculation
    return "95%";
  };

  const totalDutyHours = mockDuties.reduce((sum, duty) => sum + duty.hours, 0);
  const averageGrade = (
    mockPerformance.reduce((sum, course) => sum + course.percentage, 0) / mockPerformance.length
  ).toFixed(1);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reports & Analytics</h1>
        <p className="text-gray-600">
          View your attendance, duties performed, and academic performance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Attendance Rate</p>
              <p className="text-2xl font-bold text-gray-900">{calculateAttendanceRate()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-100 p-3 rounded-lg">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Duty Hours</p>
              <p className="text-2xl font-bold text-gray-900">{totalDutyHours}h</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Average Grade</p>
              <p className="text-2xl font-bold text-gray-900">{averageGrade}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedReport("attendance")}
              className={`px-4 py-2 rounded-md transition-colors ${
                selectedReport === "attendance"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Attendance
            </button>
            <button
              onClick={() => setSelectedReport("duties")}
              className={`px-4 py-2 rounded-md transition-colors ${
                selectedReport === "duties"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Duties Performed
            </button>
            <button
              onClick={() => setSelectedReport("performance")}
              className={`px-4 py-2 rounded-md transition-colors ${
                selectedReport === "performance"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Performance
            </button>
          </div>
        </div>
      </div>

      {/* Report Content */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {selectedReport === "attendance"
              ? "Attendance Register"
              : selectedReport === "duties"
              ? "Duties Performed"
              : "Academic Performance"}
          </h2>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>

        {/* Attendance Report */}
        {selectedReport === "attendance" && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Student ID
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Login Time
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.length > 0 ? (
                  attendanceRecords.map((record: any, index: number) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-900">{record.date}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">{record.studentId}</td>
                      <td className="py-3 px-4 text-sm text-gray-900">
                        {new Date(record.loginTime).toLocaleTimeString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          Present
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-600">
                      No attendance records yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Duties Report */}
        {selectedReport === "duties" && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Duty</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Hours</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                </tr>
              </thead>
              <tbody>
                {mockDuties.map((duty) => (
                  <tr key={duty.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{duty.duty}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{duty.date}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{duty.hours}h</td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        {duty.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Performance Report */}
        {selectedReport === "performance" && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Course</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Grade</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Percentage
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">
                    Credits
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockPerformance.map((course, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{course.course}</td>
                    <td className="py-3 px-4 text-sm font-semibold text-gray-900">{course.grade}</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{course.percentage}%</td>
                    <td className="py-3 px-4 text-sm text-gray-900">{course.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}