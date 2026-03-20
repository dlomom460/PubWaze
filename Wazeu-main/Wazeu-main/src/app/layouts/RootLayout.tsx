import { Outlet, Link, useNavigate, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardCheck, 
  FileText, 
  Video, 
  BookReader, 
  Users, 
  Calendar, 
  Trophy,
  LogOut,
  Menu,
  X,
  DollarSign,
  Bell,
  TrendingUp
} from "lucide-react";
import logo from "figma:asset/6f16e3b59d3cb0bd5b263f71c182afde5949cd1c.png";
import { useState, useEffect } from "react";
import { BottomNav } from "../components/BottomNav";

export function RootLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("wazewayikhanda_logged_in");
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("wazewayikhanda_logged_in");
    localStorage.removeItem("wazewayikhanda_user");
    navigate("/login");
  };

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/courses", icon: BookOpen, label: "Courses" },
    { path: "/statistics", icon: TrendingUp, label: "Statistics" },
    { path: "/testing", icon: ClipboardCheck, label: "Testing" },
    { path: "/reports", icon: FileText, label: "Reports" },
    { path: "/streaming", icon: Video, label: "Live Streaming" },
    { path: "/e-reader", icon: BookReader, label: "E-Reader" },
    { path: "/assignments", icon: Users, label: "Assignments" },
    { path: "/schedule", icon: Calendar, label: "Schedule" },
    { path: "/extramural", icon: Trophy, label: "Extramural" },
    { path: "/fees", icon: DollarSign, label: "Fee Management" },
    { path: "/notifications", icon: Bell, label: "Notifications" },
  ];

  const userName = localStorage.getItem("wazewayikhanda_user") || "Student";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <img src={logo} alt="Wazewayikhanda University" className="h-12" />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700 hidden sm:inline">Welcome, {userName}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <nav className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                          isActive
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setMobileMenuOpen(false)}>
              <nav className="bg-white w-64 h-full p-4 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <li key={item.path}>
                        <Link
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                            isActive
                              ? "bg-blue-600 text-white"
                              : "text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Bottom Navigation - Mobile */}
      <BottomNav />
    </div>
  );
}