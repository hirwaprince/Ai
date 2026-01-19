// src/components/Sidebar.tsx

import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaHome,
  FaHistory,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaRobot,
  FaStar,
  FaQuestionCircle,
  FaBell,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useAuth, useSidebar } from "../App";

// Navigation items
const mainNavItems = [
  { path: "/dashboard", icon: FaHome, label: "Dashboard" },
  { path: "/dashboard/analyze", icon: FaRobot, label: "AI Analysis" },
  { path: "/dashboard/history", icon: FaHistory, label: "History" },
  { path: "/dashboard/watchlist", icon: FaStar, label: "Watchlist" },
];

const bottomNavItems = [
  { path: "/settings", icon: FaCog, label: "Settings" },
  { path: "/profile", icon: FaUser, label: "Profile" },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { isOpen, toggleSidebar } = useSidebar();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  // Get user initials
  const getInitials = () => {
    if (user?.name) {
      return user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return "U";
  };

  // Sidebar content (shared between desktop and mobile)
  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center shadow-lg shadow-primary-300/20">
              <FaChartLine className="text-lg text-dark-900" />
            </div>
            {(isOpen || isMobile) && (
              <span className="font-bold text-lg text-primary-300">
                IntelliTrade
              </span>
            )}
          </Link>

          {/* Close button for mobile */}
          {isMobile && (
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <FaTimes />
            </button>
          )}

          {/* Collapse button for desktop */}
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="hidden lg:flex p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
            </button>
          )}
        </div>
      </div>

      {/* User Info */}
      {(isOpen || isMobile) && (
        <div className="p-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-dark-900 font-bold text-sm">
              {getInitials()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
            <button className="p-2 rounded-lg text-gray-400 hover:text-primary-300 hover:bg-white/5 transition-colors relative">
              <FaBell />
              <span className="absolute top-1 right-1 w-2 h-2 bg-primary-300 rounded-full" />
            </button>
          </div>
        </div>
      )}

      {/* Collapsed User Avatar */}
      {!isOpen && !isMobile && (
        <div className="p-4 border-b border-white/5 flex justify-center">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-dark-900 font-bold text-sm">
            {getInitials()}
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {/* Section Label */}
        {(isOpen || isMobile) && (
          <p className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Main Menu
          </p>
        )}

        {mainNavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => isMobile && setIsMobileOpen(false)}
              className={`
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                ${active
                  ? "bg-primary-300/10 text-primary-300 border-l-2 border-primary-300"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
                }
              `}
              title={!isOpen && !isMobile ? item.label : undefined}
            >
              <item.icon className={`text-lg flex-shrink-0 ${!isOpen && !isMobile ? "mx-auto" : ""}`} />
              {(isOpen || isMobile) && (
                <span className="font-medium">{item.label}</span>
              )}
              {active && (isOpen || isMobile) && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-300" />
              )}
            </Link>
          );
        })}

        {/* Pro Tip Card */}
        {(isOpen || isMobile) && (
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary-300/10 to-primary-500/5 border border-primary-300/20">
            <div className="flex items-center gap-2 text-primary-300 mb-2">
              <FaQuestionCircle />
              <span className="font-medium text-sm">Pro Tip</span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Type any trading symbol to get instant AI analysis with entry and exit points.
            </p>
          </div>
        )}
      </nav>

      {/* Bottom Navigation */}
      <div className="p-3 border-t border-white/5 space-y-1">
        {/* Section Label */}
        {(isOpen || isMobile) && (
          <p className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
            Account
          </p>
        )}

        {bottomNavItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => isMobile && setIsMobileOpen(false)}
              className={`
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                ${active
                  ? "bg-primary-300/10 text-primary-300"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
                }
              `}
              title={!isOpen && !isMobile ? item.label : undefined}
            >
              <item.icon className={`text-lg flex-shrink-0 ${!isOpen && !isMobile ? "mx-auto" : ""}`} />
              {(isOpen || isMobile) && (
                <span className="font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className={`
            w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
            text-red-400 hover:bg-red-500/10
          `}
          title={!isOpen && !isMobile ? "Logout" : undefined}
        >
          <FaSignOutAlt className={`text-lg flex-shrink-0 ${!isOpen && !isMobile ? "mx-auto" : ""}`} />
          {(isOpen || isMobile) && (
            <span className="font-medium">Logout</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col fixed top-0 left-0 h-screen z-40
          bg-dark-850/95 backdrop-blur-xl border-r border-white/5
          transition-all duration-300 ease-in-out
          ${isOpen ? "w-64" : "w-20"}
        `}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 rounded-xl bg-dark-800/90 backdrop-blur-xl border border-white/10 text-white shadow-lg"
      >
        <FaBars />
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`
          lg:hidden fixed top-0 left-0 h-screen w-72 z-50
          bg-dark-850/98 backdrop-blur-xl border-r border-white/5
          transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <SidebarContent isMobile />
      </aside>
    </>
  );
}