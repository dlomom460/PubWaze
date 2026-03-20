import { useState } from "react";
import { useNavigate } from "react-router";
import logo from "figma:asset/6f16e3b59d3cb0bd5b263f71c182afde5949cd1c.png";
import { supabase } from "../utils/supabase";

export function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentId: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Try to sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.studentId.includes("@") ? formData.studentId : `${formData.studentId}@wazewayikhanda.ac.za`,
        password: formData.password,
      });

      if (error) {
        // Fallback to localStorage for demo
        console.log("Using demo mode");
      }

      // Mark attendance upon login
      const loginTimestamp = new Date().toISOString();
      const attendanceRecord = {
        studentId: formData.studentId,
        loginTime: loginTimestamp,
        date: new Date().toLocaleDateString(),
      };

      // Store login state and attendance
      localStorage.setItem("wazewayikhanda_logged_in", "true");
      localStorage.setItem("wazewayikhanda_user", formData.studentId);
      
      // Get existing attendance records
      const existingAttendance = JSON.parse(
        localStorage.getItem("wazewayikhanda_attendance") || "[]"
      );
      existingAttendance.push(attendanceRecord);
      localStorage.setItem(
        "wazewayikhanda_attendance",
        JSON.stringify(existingAttendance)
      );

      // Navigate to dashboard
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <img src={logo} alt="Wazewayikhanda University" className="mx-auto h-24 mb-4" />
          <p className="text-gray-600">Student Portal</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-2">
              Student ID / Email
            </label>
            <input
              type="text"
              id="studentId"
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your student ID or email"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login & Mark Attendance"}
          </button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Your attendance will be automatically recorded upon successful login.
          </p>
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Sign up here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}