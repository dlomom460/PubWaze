import { useState, useEffect } from "react";
import { TrendingUp, CheckCircle, XCircle, Award, Calendar, FileText } from "lucide-react";
import { apiCall, supabase } from "../utils/supabase";

export function Statistics() {
  const [studentData, setStudentData] = useState<any>(null);
  const [attendanceRate, setAttendanceRate] = useState(0);
  const [assignmentRate, setAssignmentRate] = useState(0);
  const [dulyPerformed, setDulyPerformed] = useState(0);
  const [stage, setStage] = useState("enrolled");

  useEffect(() => {
    loadStudentData();
  }, []);

  const loadStudentData = async () => {
    try {
      const session = await supabase.auth.getSession();
      const userId = session.data.session?.user?.id;

      if (userId) {
        const data = await apiCall(`/student/${userId}`);
        setStudentData(data.student);
        setStage(data.student?.stage || "enrolled");

        // Calculate attendance rate
        const totalClasses = 50; // Mock total classes
        const attendedClasses = data.student?.attendance?.length || 42;
        const attRate = (attendedClasses / totalClasses) * 100;
        setAttendanceRate(attRate);

        // Calculate assignment submission rate
        const totalAssignments = 20; // Mock total assignments
        const submittedAssignments = 17; // Mock submitted
        const assRate = (submittedAssignments / totalAssignments) * 100;
        setAssignmentRate(assRate);

        // Calculate Duly Performed (1:1 weight)
        const dp = (attRate * 0.5) + (assRate * 0.5);
        setDulyPerformed(dp);
      }
    } catch (error) {
      console.error("Error loading student data:", error);
      // Use mock data
      setAttendanceRate(88);
      setAssignmentRate(85);
      setDulyPerformed(86.5);
      setStage("enrolled");
    }
  };

  const isDulyPerformed = attendanceRate >= 80 && assignmentRate >= 80;

  const stages = [
    { key: "signup", label: "Sign Up", completed: true },
    { key: "accepted", label: "Accepted", completed: true },
    { key: "enrolled", label: "Enrolled", completed: stage === "enrolled" || stage === "graduated" },
    { key: "graduated", label: "Graduated", completed: stage === "graduated" },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Academic Statistics</h1>
        <p className="text-gray-600">
          Track your performance, attendance, and progression through university
        </p>
      </div>

      {/* Student Stage Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Academic Journey</h2>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            {stages.map((s, index) => (
              <div key={s.key} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold ${
                      s.completed
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {s.completed ? <CheckCircle className="w-6 h-6" /> : index + 1}
                  </div>
                  <p className={`mt-2 text-sm font-medium ${s.completed ? "text-green-600" : "text-gray-600"}`}>
                    {s.label}
                  </p>
                </div>
                {index < stages.length - 1 && (
                  <div
                    className={`h-1 flex-1 ${
                      stages[index + 1].completed ? "bg-green-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Duly Performed Status */}
      <div className={`rounded-lg shadow-sm p-6 ${
        isDulyPerformed
          ? "bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-500"
          : "bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-500"
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isDulyPerformed ? (
              <div className="bg-green-600 p-4 rounded-full">
                <Award className="w-8 h-8 text-white" />
              </div>
            ) : (
              <div className="bg-red-600 p-4 rounded-full">
                <XCircle className="w-8 h-8 text-white" />
              </div>
            )}
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Duly Performed Status</h2>
              <p className={`text-lg ${isDulyPerformed ? "text-green-800" : "text-red-800"}`}>
                {isDulyPerformed ? "✓ Requirements Met" : "✗ Requirements Not Met"}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold text-gray-900">{dulyPerformed.toFixed(1)}%</p>
            <p className="text-sm text-gray-600">Overall Score</p>
          </div>
        </div>
        
        <div className="mt-6 bg-white bg-opacity-50 rounded-lg p-4">
          <p className="text-sm text-gray-800 mb-2">
            <strong>Duly Performed Calculation:</strong> Minimum 80% class attendance AND 80% assignment submissions required
          </p>
          <p className="text-sm text-gray-700">
            Formula: (Attendance Rate × 50%) + (Assignment Rate × 50%) = {dulyPerformed.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attendance */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${attendanceRate >= 80 ? "bg-green-100" : "bg-red-100"}`}>
                <Calendar className={`w-6 h-6 ${attendanceRate >= 80 ? "text-green-600" : "text-red-600"}`} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Class Attendance</h3>
                <p className="text-sm text-gray-600">Minimum required: 80%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900">{attendanceRate.toFixed(1)}%</p>
              {attendanceRate >= 80 ? (
                <CheckCircle className="w-6 h-6 text-green-600 ml-auto" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 ml-auto" />
              )}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className={`h-4 rounded-full ${attendanceRate >= 80 ? "bg-green-600" : "bg-red-600"}`}
              style={{ width: `${Math.min(attendanceRate, 100)}%` }}
            />
          </div>
          <p className="text-sm text-gray-600">
            42 out of 50 classes attended
          </p>
        </div>

        {/* Assignments */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-lg ${assignmentRate >= 80 ? "bg-green-100" : "bg-red-100"}`}>
                <FileText className={`w-6 h-6 ${assignmentRate >= 80 ? "text-green-600" : "text-red-600"}`} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Assignment Submissions</h3>
                <p className="text-sm text-gray-600">Minimum required: 80%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-900">{assignmentRate.toFixed(1)}%</p>
              {assignmentRate >= 80 ? (
                <CheckCircle className="w-6 h-6 text-green-600 ml-auto" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 ml-auto" />
              )}
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div
              className={`h-4 rounded-full ${assignmentRate >= 80 ? "bg-green-600" : "bg-red-600"}`}
              style={{ width: `${Math.min(assignmentRate, 100)}%` }}
            />
          </div>
          <p className="text-sm text-gray-600">
            17 out of 20 assignments submitted
          </p>
        </div>
      </div>

      {/* Academic Performance */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Course Performance</h2>
        <div className="space-y-3">
          {[
            { course: "Machine Learning", percentage: 92, grade: "A" },
            { course: "Clinical Psychology", percentage: 88, grade: "A-" },
            { course: "Digital Forensics", percentage: 85, grade: "B+" },
            { course: "Tourism Management", percentage: 91, grade: "A" },
            { course: "Strategic Management", percentage: 82, grade: "B" },
          ].map((course, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{course.course}</h3>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-gray-900">{course.grade}</span>
                  <span className="text-gray-600">{course.percentage}%</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${course.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-blue-800 font-medium">Current Stage:</p>
            <p className="text-blue-900 capitalize">{stage}</p>
          </div>
          <div>
            <p className="text-blue-800 font-medium">Average Grade:</p>
            <p className="text-blue-900">87.6% (B+)</p>
          </div>
          <div>
            <p className="text-blue-800 font-medium">Duly Performed:</p>
            <p className={isDulyPerformed ? "text-green-900 font-semibold" : "text-red-900 font-semibold"}>
              {isDulyPerformed ? "YES" : "NO"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
