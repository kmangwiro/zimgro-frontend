import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdPayment,
  MdSchedule,
  MdBook,
  MdAnnouncement,
  MdPeople,
} from "react-icons/md";
import { useAuth } from "../context/auth";

export default function Sidebar() {
  const { hasAnyRole, username, roles, logout } = useAuth();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 p-3 rounded transition ${
      isActive
        ? "bg-blue-100 text-blue-700 font-medium"
        : "hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">

      {/* Header */}
      <div className="p-6 text-2xl font-bold text-gray-800 border-b">
        Zimgro Portal
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-3 overflow-y-auto">

        {/* Dashboard - everyone */}
        <NavLink to="/" className={linkClass}>
          <MdDashboard size={20} /> Dashboard
        </NavLink>

        {/* Students */}
        {hasAnyRole(["STAFF", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/students" className={linkClass}>
            <MdPeople size={20} /> Students
          </NavLink>
        )}

        {/* Finance */}
        {hasAnyRole(["STUDENT", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/finance" className={linkClass}>
            <MdPayment size={20} /> Finance
          </NavLink>
        )}

        {/* Timetable */}
        {hasAnyRole(["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/timetable" className={linkClass}>
            <MdSchedule size={20} /> Timetable
          </NavLink>
        )}

        {/* Results */}
        {hasAnyRole(["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/results" className={linkClass}>
            <MdBook size={20} /> Results
          </NavLink>
        )}

        {/* Resources */}
        {hasAnyRole(["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/resources" className={linkClass}>
            <MdBook size={20} /> Resources
          </NavLink>
        )}

        {/* Announcements */}
        {hasAnyRole(["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]) && (
          <NavLink to="/announcements" className={linkClass}>
            <MdAnnouncement size={20} /> Announcements
          </NavLink>
        )}
      </nav>

      {/* Footer (Auth Section) */}
      <div className="p-4 border-t bg-gray-50">

        {/* User Info */}
        <div className="mb-3">
          <p className="text-sm font-semibold text-gray-800">
            {username ?? "Unknown User"}
          </p>
          <p className="text-xs text-gray-500 truncate">
            {roles.length ? roles.join(", ") : "No Roles"}
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>

        {/* Copyright */}
        <div className="mt-3 text-xs text-center text-gray-400">
          © 2026 Zimgro
        </div>
      </div>
    </aside>
  );
}