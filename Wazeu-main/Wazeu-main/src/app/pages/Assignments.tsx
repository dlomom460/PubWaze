import { useState } from "react";
import { Users, FileText, UserPlus, UserMinus, Check, Clock } from "lucide-react";

export function Assignments() {
  const [selectedTab, setSelectedTab] = useState<"individual" | "group">("individual");
  const [showTutorModal, setShowTutorModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<string | null>(null);

  const individualAssignments = [
    {
      id: "assign1",
      title: "Neural Networks Implementation",
      course: "Artificial Intelligence",
      dueDate: "2026-03-15",
      status: "pending",
      professor: "Dr. Sarah Chen",
      tutors: ["TA John Smith"],
    },
    {
      id: "assign2",
      title: "Case Study Analysis",
      course: "Clinical Psychology",
      dueDate: "2026-03-12",
      status: "submitted",
      professor: "Dr. Senathi Fisha",
      tutors: ["TA Emily Johnson"],
    },
  ];

  const groupAssignments = [
    {
      id: "group1",
      title: "Tourism Marketing Campaign",
      course: "Tourism",
      dueDate: "2026-03-20",
      status: "in-progress",
      professor: "Dr. Portia Pearl Sifolo",
      groupMembers: ["Alice Brown", "Bob Wilson", "Charlie Davis", "You"],
      tutors: ["TA Maria Garcia", "TA David Lee"],
      teachingAssistants: ["TA Sarah Johnson"],
    },
    {
      id: "group2",
      title: "Digital Forensics Project",
      course: "Cybercrime and Digital Forensics",
      dueDate: "2026-03-25",
      status: "pending",
      professor: "Prof. James Wilson",
      groupMembers: ["Eve Martinez", "Frank Thompson", "You"],
      tutors: ["TA Kevin Brown"],
      teachingAssistants: [],
    },
  ];

  const availableTutors = [
    { id: "tutor1", name: "TA John Smith", expertise: "AI & Machine Learning" },
    { id: "tutor2", name: "TA Emily Johnson", expertise: "Psychology" },
    { id: "tutor3", name: "TA Maria Garcia", expertise: "Tourism & Hospitality" },
    { id: "tutor4", name: "TA David Lee", expertise: "Business Management" },
    { id: "tutor5", name: "TA Kevin Brown", expertise: "Computer Science" },
    { id: "tutor6", name: "TA Sarah Johnson", expertise: "General Studies" },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Assignments & Group Work</h1>
        <p className="text-gray-600">
          Manage your assignments, collaborate with groups, and connect with tutors
        </p>
      </div>

      {/* Tab Selector */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedTab("individual")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              selectedTab === "individual"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FileText className="w-4 h-4" />
            Individual Assignments
          </button>
          <button
            onClick={() => setSelectedTab("group")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              selectedTab === "group"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <Users className="w-4 h-4" />
            Group Work
          </button>
        </div>
      </div>

      {/* Individual Assignments */}
      {selectedTab === "individual" && (
        <div className="space-y-4">
          {individualAssignments.map((assignment) => (
            <div key={assignment.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{assignment.title}</h3>
                  <p className="text-gray-600 mb-2">{assignment.course}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>👨‍🏫 {assignment.professor}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    assignment.status === "submitted"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {assignment.status === "submitted" ? "Submitted" : "Pending"}
                </span>
              </div>

              {/* Linked Tutors */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Linked Tutors</h4>
                <div className="flex flex-wrap gap-2">
                  {assignment.tutors.map((tutor, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full"
                    >
                      <span className="text-sm text-blue-900">{tutor}</span>
                      <button className="text-blue-600 hover:text-blue-800">
                        <UserMinus className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      setSelectedAssignment(assignment.id);
                      setShowTutorModal(true);
                    }}
                    className="flex items-center gap-1 px-3 py-1 border border-dashed border-gray-300 rounded-full text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600"
                  >
                    <UserPlus className="w-3 h-3" />
                    Add Tutor
                  </button>
                </div>
              </div>

              <div className="flex gap-3">
                {assignment.status === "pending" && (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Submit Assignment
                  </button>
                )}
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Group Assignments */}
      {selectedTab === "group" && (
        <div className="space-y-4">
          {groupAssignments.map((assignment) => (
            <div key={assignment.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{assignment.title}</h3>
                  <p className="text-gray-600 mb-2">{assignment.course}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>👨‍🏫 {assignment.professor}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    assignment.status === "in-progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {assignment.status === "in-progress" ? "In Progress" : "Pending"}
                </span>
              </div>

              {/* Group Members */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Group Members</h4>
                <div className="flex flex-wrap gap-2">
                  {assignment.groupMembers.map((member, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 bg-purple-50 border border-purple-200 rounded-full"
                    >
                      <span className="text-sm text-purple-900">{member}</span>
                    </div>
                  ))}
                  <button className="flex items-center gap-1 px-3 py-1 border border-dashed border-gray-300 rounded-full text-sm text-gray-600 hover:border-purple-500 hover:text-purple-600">
                    <UserPlus className="w-3 h-3" />
                    Add Member
                  </button>
                </div>
              </div>

              {/* Linked Tutors and TAs */}
              <div className="mb-4">
                <h4 className="font-medium text-gray-900 mb-2">Linked Tutors & Teaching Assistants</h4>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Tutors:</p>
                    <div className="flex flex-wrap gap-2">
                      {assignment.tutors.map((tutor, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full"
                        >
                          <span className="text-sm text-green-900">{tutor}</span>
                          <button className="text-green-600 hover:text-green-800">
                            <UserMinus className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                      <button
                        onClick={() => {
                          setSelectedAssignment(assignment.id);
                          setShowTutorModal(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1 border border-dashed border-gray-300 rounded-full text-sm text-gray-600 hover:border-green-500 hover:text-green-600"
                      >
                        <UserPlus className="w-3 h-3" />
                        Add Tutor
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Teaching Assistants:</p>
                    <div className="flex flex-wrap gap-2">
                      {assignment.teachingAssistants.length > 0 ? (
                        assignment.teachingAssistants.map((ta, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full"
                          >
                            <span className="text-sm text-blue-900">{ta}</span>
                            <button className="text-blue-600 hover:text-blue-800">
                              <UserMinus className="w-3 h-3" />
                            </button>
                          </div>
                        ))
                      ) : (
                        <span className="text-sm text-gray-500 italic">No TAs assigned</span>
                      )}
                      <button className="flex items-center gap-1 px-3 py-1 border border-dashed border-gray-300 rounded-full text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600">
                        <UserPlus className="w-3 h-3" />
                        Add TA
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  Open Collaboration Space
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tutor Selection Modal */}
      {showTutorModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Add Tutor / Teaching Assistant</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {availableTutors.map((tutor) => (
                <button
                  key={tutor.id}
                  className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <p className="font-medium text-gray-900">{tutor.name}</p>
                  <p className="text-sm text-gray-600">{tutor.expertise}</p>
                </button>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setShowTutorModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}