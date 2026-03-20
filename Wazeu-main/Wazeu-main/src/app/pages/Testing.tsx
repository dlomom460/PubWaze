import { useState } from "react";
import { ClipboardCheck, Camera, Monitor, Clock, AlertCircle, CheckCircle } from "lucide-react";

export function Testing() {
  const [invigilatorStatus, setInvigilatorStatus] = useState<"disconnected" | "connecting" | "connected">("disconnected");
  const [selectedTest, setSelectedTest] = useState<string | null>(null);

  const availableTests = [
    {
      id: "test1",
      name: "Machine Learning Midterm Exam",
      course: "Artificial Intelligence",
      duration: "120 minutes",
      questions: 50,
      startTime: "2026-03-10 09:00 AM",
      status: "scheduled",
    },
    {
      id: "test2",
      name: "Clinical Psychology Assessment",
      course: "Psychology",
      duration: "90 minutes",
      questions: 40,
      startTime: "2026-03-12 02:00 PM",
      status: "scheduled",
    },
    {
      id: "test3",
      name: "Digital Forensics Quiz",
      course: "Cybercrime and Digital Forensics",
      duration: "60 minutes",
      questions: 30,
      startTime: "Available Now",
      status: "available",
    },
  ];

  const handleConnectInvigilator = () => {
    setInvigilatorStatus("connecting");
    // Simulate connection
    setTimeout(() => {
      setInvigilatorStatus("connected");
    }, 2000);
  };

  const handleStartTest = (testId: string) => {
    if (invigilatorStatus !== "connected") {
      alert("Please connect to the invigilator system first!");
      return;
    }
    setSelectedTest(testId);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Testing Center</h1>
        <p className="text-gray-600">
          Take proctored exams with integrated invigilator monitoring
        </p>
      </div>

      {/* Invigilator Status */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Invigilator System Status</h2>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                invigilatorStatus === "connected"
                  ? "bg-green-100"
                  : invigilatorStatus === "connecting"
                  ? "bg-yellow-100"
                  : "bg-red-100"
              }`}
            >
              {invigilatorStatus === "connected" ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : (
                <AlertCircle className="w-6 h-6 text-red-600" />
              )}
            </div>
            <div>
              <p className="font-semibold text-gray-900">
                {invigilatorStatus === "connected"
                  ? "Connected to Invigilator"
                  : invigilatorStatus === "connecting"
                  ? "Connecting..."
                  : "Not Connected"}
              </p>
              <p className="text-sm text-gray-600">
                {invigilatorStatus === "connected"
                  ? "Camera and screen monitoring active"
                  : "Connect to start proctored exams"}
              </p>
            </div>
          </div>
          {invigilatorStatus !== "connected" && (
            <button
              onClick={handleConnectInvigilator}
              disabled={invigilatorStatus === "connecting"}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {invigilatorStatus === "connecting" ? "Connecting..." : "Connect"}
            </button>
          )}
        </div>

        {invigilatorStatus === "connected" && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <Camera className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Camera Monitoring</p>
                <p className="text-sm text-green-700">Active</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <Monitor className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Screen Recording</p>
                <p className="text-sm text-green-700">Active</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Available Tests */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Available Tests</h2>
        <div className="space-y-4">
          {availableTests.map((test) => (
            <div
              key={test.id}
              className="border border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <ClipboardCheck className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{test.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{test.course}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-medium text-gray-900 flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {test.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Questions</p>
                      <p className="font-medium text-gray-900">{test.questions}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Start Time</p>
                      <p className="font-medium text-gray-900">{test.startTime}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          test.status === "available"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {test.status}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleStartTest(test.id)}
                  disabled={test.status !== "available"}
                  className="ml-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {test.status === "available" ? "Start Test" : "Scheduled"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Test Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-blue-900 mb-3">Important Instructions</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>• Ensure your camera and microphone are working before starting</li>
          <li>• The invigilator system will monitor your screen and camera feed</li>
          <li>• Switching tabs or leaving fullscreen mode will be flagged</li>
          <li>• Ensure you have a stable internet connection</li>
          <li>• Your test session will be recorded and reviewed</li>
        </ul>
      </div>
    </div>
  );
}