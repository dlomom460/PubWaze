import { useState } from "react";
import { Search, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { courses } from "../data/courses";
import { curriculumSubjects } from "../data/curriculum";

export function Courses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCourse, setExpandedCourse] = useState<string | null>(null);

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sample subjects for each course (using curriculum as example)
  const getSampleSubjects = () => {
    return curriculumSubjects.slice(0, 8);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Catalog</h1>
        <p className="text-gray-600">
          Browse through our comprehensive selection of {courses.length} courses
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-4">
        {filteredCourses.map((course) => {
          const isExpanded = expandedCourse === course.id;
          return (
            <div key={course.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div
                className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setExpandedCourse(isExpanded ? null : course.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <BookOpen className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{course.name}</h3>
                      <p className="text-gray-600 mt-1">{course.description}</p>
                      {course.faculty && (
                        <p className="text-sm text-blue-600 mt-2">Faculty: {course.faculty}</p>
                      )}
                    </div>
                  </div>
                  <button className="ml-4 p-2 hover:bg-gray-100 rounded-full">
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <h4 className="font-semibold text-gray-900 mb-4">Sample Curriculum</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {getSampleSubjects().map((subject) => (
                      <div
                        key={subject.id}
                        className="bg-white p-3 rounded-lg border border-gray-200"
                      >
                        <p className="font-medium text-gray-900">{subject.name}</p>
                        <p className="text-sm text-gray-600">{subject.department}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                      Enroll Now
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50">
                      View Full Curriculum
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-gray-600">No courses found matching your search.</p>
        </div>
      )}
    </div>
  );
}