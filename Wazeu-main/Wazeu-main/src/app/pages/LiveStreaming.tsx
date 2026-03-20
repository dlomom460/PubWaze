import { useState, useEffect, useRef } from "react";
import { Video, Maximize, Volume2, Settings, Layers, Eye } from "lucide-react";
import { WebRTCService } from "../utils/webrtc";

export function LiveStreaming() {
  const [viewMode, setViewMode] = useState<"normal" | "vr" | "ar">("normal");
  const [arOverlayEnabled, setArOverlayEnabled] = useState(false);
  const [selectedStream, setSelectedStream] = useState<string | null>("stream1");
  const [isStreaming, setIsStreaming] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const webrtcService = useRef<WebRTCService | null>(null);

  useEffect(() => {
    if (selectedStream) {
      initializeWebRTC();
    }

    return () => {
      if (webrtcService.current) {
        webrtcService.current.closeConnection();
      }
    };
  }, [selectedStream]);

  const initializeWebRTC = async () => {
    try {
      webrtcService.current = new WebRTCService(selectedStream || "default-room");
      await webrtcService.current.initializeConnection();
      
      // For viewing (as a student), we poll for streams
      const pollInterval = setInterval(() => {
        if (webrtcService.current) {
          webrtcService.current.pollForUpdates();
        }
      }, 2000);

      return () => clearInterval(pollInterval);
    } catch (error) {
      console.error("WebRTC initialization error:", error);
    }
  };

  const liveStreams = [
    {
      id: "stream1",
      title: "Machine Learning Lecture - Neural Networks",
      professor: "Dr. Sarah Chen",
      course: "Artificial Intelligence",
      viewers: 145,
      quality: "1080p",
      camera: "Main Lecture Hall - Camera 1",
    },
    {
      id: "stream2",
      title: "Clinical Psychology Workshop",
      professor: "Dr. Senathi Fisha",
      course: "Psychology",
      viewers: 89,
      quality: "720p",
      camera: "Psychology Lab - Camera 2",
    },
    {
      id: "stream3",
      title: "Digital Forensics Practical Session",
      professor: "Prof. James Wilson",
      course: "Cybercrime and Digital Forensics",
      viewers: 67,
      quality: "1080p",
      camera: "Computer Lab A - Camera 3",
    },
  ];

  const arOverlayMaterials = [
    { id: 1, type: "PDF", title: "Neural Networks Chapter 5" },
    { id: 2, type: "Diagram", title: "Backpropagation Flowchart" },
    { id: 3, type: "Code", title: "TensorFlow Implementation" },
    { id: 4, type: "Notes", title: "Professor's Lecture Notes" },
  ];

  const activeStream = liveStreams.find((s) => s.id === selectedStream);

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Streaming</h1>
        <p className="text-gray-600">
          Watch live classes with VR/AR support and extended reality features
        </p>
      </div>

      {/* View Mode Toggle */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <Eye className="w-5 h-5 text-gray-600" />
            <span className="font-medium text-gray-900">View Mode:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("normal")}
                className={`px-4 py-2 rounded-md transition-colors ${
                  viewMode === "normal"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Normal
              </button>
              <button
                onClick={() => setViewMode("vr")}
                className={`px-4 py-2 rounded-md transition-colors ${
                  viewMode === "vr"
                    ? "bg-purple-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Virtual Reality
              </button>
              <button
                onClick={() => setViewMode("ar")}
                className={`px-4 py-2 rounded-md transition-colors ${
                  viewMode === "ar"
                    ? "bg-green-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Augmented Reality
              </button>
            </div>
          </div>

          {viewMode === "ar" && (
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={arOverlayEnabled}
                onChange={(e) => setArOverlayEnabled(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">Enable AR Overlay Materials</span>
            </label>
          )}
        </div>

        {viewMode === "vr" && (
          <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-sm text-purple-800">
              <strong>VR Mode:</strong> Put on your VR headset for an immersive 360° classroom
              experience. You'll feel like you're sitting in the actual lecture hall.
            </p>
          </div>
        )}

        {viewMode === "ar" && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>AR Mode:</strong> Enhanced with augmented reality overlays. Teaching materials,
              diagrams, and references will appear alongside the video stream.
            </p>
          </div>
        )}
      </div>

      {/* Main Video Player */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div
          className={`relative bg-black aspect-video flex items-center justify-center ${
            viewMode === "vr" ? "rounded-full max-w-2xl mx-auto" : ""
          }`}
        >
          {/* Video Element for WebRTC */}
          <video
            id="remote-video"
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Fallback placeholder */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center text-white">
              <Video className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg mb-2">
                {viewMode === "vr"
                  ? "VR Stream Active"
                  : viewMode === "ar"
                  ? "AR Enhanced Stream"
                  : "Live Stream"}
              </p>
              <p className="text-sm opacity-75">{activeStream?.title}</p>
              <p className="text-xs opacity-50 mt-2">WebRTC connection establishing...</p>
            </div>
          </div>

          {/* AR Overlay Materials */}
          {viewMode === "ar" && arOverlayEnabled && (
            <div className="absolute right-4 top-4 w-64 bg-white bg-opacity-90 rounded-lg p-4 space-y-2">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                AR Materials
              </h3>
              {arOverlayMaterials.map((material) => (
                <button
                  key={material.id}
                  className="w-full text-left p-2 hover:bg-blue-50 rounded border border-gray-200 transition-colors"
                >
                  <p className="text-xs text-blue-600 font-medium">{material.type}</p>
                  <p className="text-sm text-gray-900">{material.title}</p>
                </button>
              ))}
            </div>
          )}

          {/* Video Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-4">
                <button className="hover:text-blue-400">
                  <Volume2 className="w-5 h-5" />
                </button>
                <span className="text-sm">🔴 LIVE</span>
              </div>
              <div className="flex items-center gap-4">
                <button className="hover:text-blue-400">
                  <Settings className="w-5 h-5" />
                </button>
                <button className="hover:text-blue-400">
                  <Maximize className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stream Info */}
        {activeStream && (
          <div className="p-6 border-t border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-2">{activeStream.title}</h2>
            <div className="flex items-center gap-6 text-sm text-gray-600 flex-wrap">
              <span>👨‍🏫 {activeStream.professor}</span>
              <span>📚 {activeStream.course}</span>
              <span>👥 {activeStream.viewers} viewers</span>
              <span>📹 {activeStream.camera}</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
                {activeStream.quality}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Available Live Streams */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Other Live Streams</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveStreams
            .filter((stream) => stream.id !== selectedStream)
            .map((stream) => (
              <button
                key={stream.id}
                onClick={() => setSelectedStream(stream.id)}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <div className="aspect-video bg-gray-200 rounded mb-3 flex items-center justify-center">
                  <Video className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{stream.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{stream.professor}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>👥 {stream.viewers}</span>
                  <span className="px-2 py-1 bg-red-100 text-red-800 rounded">LIVE</span>
                </div>
              </button>
            ))}
        </div>
      </div>

      {/* Extended Reality Info */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Extended Reality Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium text-purple-900 mb-2">🥽 Virtual Reality</h4>
            <p className="text-sm text-gray-700">
              Immersive 360° classroom experience with spatial audio and interactive elements
            </p>
          </div>
          <div>
            <h4 className="font-medium text-green-900 mb-2">📱 Augmented Reality</h4>
            <p className="text-sm text-gray-700">
              Overlay teaching materials, diagrams, and references directly on your screen for enhanced
              learning
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}