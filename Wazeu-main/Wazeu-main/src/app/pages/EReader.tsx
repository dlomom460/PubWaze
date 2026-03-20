import { useState } from "react";
import { BookReader, Search, BookmarkPlus, ZoomIn, ZoomOut, Bookmark, ChevronLeft, ChevronRight } from "lucide-react";

export function EReader() {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [fontSize, setFontSize] = useState(16);
  const [searchTerm, setSearchTerm] = useState("");

  const library = [
    {
      id: "book1",
      title: "Introduction to Machine Learning",
      author: "Dr. Sarah Chen",
      course: "Artificial Intelligence",
      pages: 342,
      cover: "blue",
      progress: 65,
    },
    {
      id: "book2",
      title: "Clinical Psychology: Theory and Practice",
      author: "Dr. Senathi Fisha",
      course: "Psychology",
      pages: 456,
      cover: "green",
      progress: 45,
    },
    {
      id: "book3",
      title: "Digital Forensics Fundamentals",
      author: "Prof. James Wilson",
      course: "Cybercrime and Digital Forensics",
      pages: 289,
      cover: "purple",
      progress: 80,
    },
    {
      id: "book4",
      title: "Tourism and Hospitality Management",
      author: "Dr. Portia Pearl Sifolo",
      course: "Tourism",
      pages: 378,
      cover: "orange",
      progress: 30,
    },
    {
      id: "book5",
      title: "Strategic Business Administration",
      author: "Prof. Anderson",
      course: "Business Administration",
      pages: 412,
      cover: "red",
      progress: 55,
    },
    {
      id: "book6",
      title: "Nursing Care Essentials",
      author: "Nombuso Ramokgopa",
      course: "Nursing",
      pages: 524,
      cover: "teal",
      progress: 20,
    },
  ];

  const filteredLibrary = library.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeBook = library.find((book) => book.id === selectedBook);

  const handleNextPage = () => {
    if (activeBook && currentPage < activeBook.pages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const colorClasses = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
    teal: "bg-teal-500",
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">E-Reader</h1>
        <p className="text-gray-600">
          Access your digital library of course materials and textbooks
        </p>
      </div>

      {!selectedBook ? (
        <>
          {/* Search Bar */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search books by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Library Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLibrary.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div
                  className={`h-48 ${colorClasses[book.cover as keyof typeof colorClasses]} flex items-center justify-center`}
                >
                  <BookReader className="w-16 h-16 text-white opacity-50" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{book.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                  <p className="text-xs text-blue-600 mb-3">{book.course}</p>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{book.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${book.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                    <span>{book.pages} pages</span>
                    <span>Page {Math.floor((book.progress / 100) * book.pages)}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedBook(book.id);
                      setCurrentPage(Math.floor((book.progress / 100) * book.pages) || 1);
                    }}
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    {book.progress > 0 ? "Continue Reading" : "Start Reading"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* Reader Interface */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            {/* Reader Controls */}
            <div className="border-b border-gray-200 p-4 flex items-center justify-between">
              <button
                onClick={() => setSelectedBook(null)}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
              >
                ← Back to Library
              </button>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setFontSize(Math.max(12, fontSize - 2))}
                  className="p-2 hover:bg-gray-100 rounded-md"
                  title="Decrease font size"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-600">{fontSize}px</span>
                <button
                  onClick={() => setFontSize(Math.min(24, fontSize + 2))}
                  className="p-2 hover:bg-gray-100 rounded-md"
                  title="Increase font size"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-md" title="Add bookmark">
                  <BookmarkPlus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Book Content */}
            <div className="p-8 md:p-12 max-w-4xl mx-auto min-h-[600px]">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{activeBook?.title}</h1>
              <p className="text-gray-600 mb-6">by {activeBook?.author}</p>

              <div
                className="prose max-w-none"
                style={{ fontSize: `${fontSize}px`, lineHeight: 1.8 }}
              >
                <h2>Chapter {Math.ceil(currentPage / 20)}: Sample Content</h2>
                <p>
                  This is a sample page from the e-reader. In a real implementation, this would
                  display the actual content from the selected book. The e-reader supports various
                  features including adjustable font sizes, bookmarking, search functionality, and
                  progress tracking.
                </p>
                <p>
                  Students can access all their course materials in one centralized location,
                  making it easy to study and reference materials across different subjects. The
                  system tracks reading progress automatically and syncs across devices.
                </p>
                <p>
                  Additional features include highlighting, note-taking, and the ability to share
                  annotations with study groups. The platform supports various formats including
                  PDF, EPUB, and interactive educational content.
                </p>
              </div>
            </div>

            {/* Page Navigation */}
            <div className="border-t border-gray-200 p-4 flex items-center justify-between bg-gray-50">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <span className="text-sm text-gray-700">
                Page {currentPage} of {activeBook?.pages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={currentPage === activeBook?.pages}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bookmarks Sidebar */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Bookmark className="w-5 h-5" />
              Bookmarks
            </h2>
            <div className="space-y-2">
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50">
                <p className="font-medium text-gray-900">Page 145: Key Concepts</p>
                <p className="text-sm text-gray-600">Added 2 days ago</p>
              </button>
              <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50">
                <p className="font-medium text-gray-900">Page 89: Important Theory</p>
                <p className="text-sm text-gray-600">Added 1 week ago</p>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}