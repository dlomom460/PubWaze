import { useState } from "react";
import { Trophy, Users, Calendar, MapPin, Plus } from "lucide-react";

export function Extramural() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "sports" | "arts" | "academic" | "community">("all");

  const activities = [
    {
      id: 1,
      name: "University Football Team",
      category: "sports",
      description: "Competitive football team representing the university",
      schedule: "Tuesdays & Thursdays, 16:00 - 18:00",
      location: "Sports Field",
      members: 25,
      coach: "Coach Michael Johnson",
      enrolled: true,
    },
    {
      id: 2,
      name: "Drama Club",
      category: "arts",
      description: "Theatrical performances and creative expression",
      schedule: "Mondays & Wednesdays, 15:00 - 17:00",
      location: "Arts Building, Theater Hall",
      members: 18,
      coach: "Dr. Amanda Smith",
      enrolled: true,
    },
    {
      id: 3,
      name: "Debate Society",
      category: "academic",
      description: "Competitive debating and public speaking",
      schedule: "Wednesdays, 14:00 - 16:00",
      location: "Conference Room 1",
      members: 15,
      coach: "Prof. Robert Williams",
      enrolled: false,
    },
    {
      id: 4,
      name: "Basketball Team",
      category: "sports",
      description: "Varsity basketball team",
      schedule: "Mondays, Wednesdays, Fridays, 17:00 - 19:00",
      location: "Sports Complex",
      members: 20,
      coach: "Coach Sarah Davis",
      enrolled: false,
    },
    {
      id: 5,
      name: "Community Service Club",
      category: "community",
      description: "Volunteer work and community outreach programs",
      schedule: "Saturdays, 09:00 - 12:00",
      location: "Various community locations",
      members: 32,
      coach: "Dr. Lisa Anderson",
      enrolled: true,
    },
    {
      id: 6,
      name: "Chess Club",
      category: "academic",
      description: "Strategic thinking and chess competitions",
      schedule: "Fridays, 15:00 - 17:00",
      location: "Student Center",
      members: 12,
      coach: "Prof. David Chen",
      enrolled: false,
    },
    {
      id: 7,
      name: "Music Ensemble",
      category: "arts",
      description: "Orchestra and musical performances",
      schedule: "Tuesdays & Thursdays, 14:00 - 16:00",
      location: "Music Hall",
      members: 28,
      coach: "Maestro Elena Rodriguez",
      enrolled: false,
    },
    {
      id: 8,
      name: "Rugby Team",
      category: "sports",
      description: "University rugby squad",
      schedule: "Mondays & Wednesdays, 16:00 - 18:00",
      location: "Rugby Field",
      members: 30,
      coach: "Coach James Thompson",
      enrolled: false,
    },
    {
      id: 9,
      name: "Environmental Club",
      category: "community",
      description: "Sustainability initiatives and environmental awareness",
      schedule: "Thursdays, 13:00 - 15:00",
      location: "Green Campus Center",
      members: 22,
      coach: "Dr. Maria Garcia",
      enrolled: false,
    },
    {
      id: 10,
      name: "Photography Club",
      category: "arts",
      description: "Photography workshops and exhibitions",
      schedule: "Saturdays, 10:00 - 12:00",
      location: "Arts Building",
      members: 16,
      coach: "Prof. Kevin Lee",
      enrolled: false,
    },
  ];

  const filteredActivities = selectedCategory === "all"
    ? activities
    : activities.filter((activity) => activity.category === selectedCategory);

  const categoryColors = {
    sports: "bg-blue-100 text-blue-800 border-blue-500",
    arts: "bg-purple-100 text-purple-800 border-purple-500",
    academic: "bg-green-100 text-green-800 border-green-500",
    community: "bg-orange-100 text-orange-800 border-orange-500",
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Extramural Activities</h1>
        <p className="text-gray-600">
          Join sports teams, clubs, and societies for a well-rounded university experience
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Trophy className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{activities.length}</p>
              <p className="text-sm text-gray-600">Total Activities</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {activities.filter((a) => a.enrolled).length}
              </p>
              <p className="text-sm text-gray-600">Enrolled</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {activities.filter((a) => a.enrolled).length * 2}
              </p>
              <p className="text-sm text-gray-600">Weekly Sessions</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Trophy className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">2</p>
              <p className="text-sm text-gray-600">Competitions Won</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All Activities
          </button>
          <button
            onClick={() => setSelectedCategory("sports")}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === "sports"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sports
          </button>
          <button
            onClick={() => setSelectedCategory("arts")}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === "arts"
                ? "bg-purple-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Arts & Culture
          </button>
          <button
            onClick={() => setSelectedCategory("academic")}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === "academic"
                ? "bg-green-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Academic
          </button>
          <button
            onClick={() => setSelectedCategory("community")}
            className={`px-4 py-2 rounded-md transition-colors ${
              selectedCategory === "community"
                ? "bg-orange-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Community Service
          </button>
        </div>
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredActivities.map((activity) => (
          <div key={activity.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">{activity.name}</h3>
                  {activity.enrolled && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      Enrolled
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-3">{activity.description}</p>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium border ${
                  categoryColors[activity.category as keyof typeof categoryColors]
                }`}
              >
                {activity.category}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{activity.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{activity.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{activity.members} members</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>👨‍🏫 {activity.coach}</span>
              </div>
            </div>

            <div className="flex gap-3">
              {activity.enrolled ? (
                <>
                  <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200">
                    View Schedule
                  </button>
                  <button className="px-4 py-2 border border-red-300 text-red-700 rounded-md hover:bg-red-50">
                    Leave
                  </button>
                </>
              ) : (
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  <Plus className="w-4 h-4" />
                  Join Activity
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}