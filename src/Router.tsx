import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Finance from "./pages/Finance";
import Timetable from "./pages/Timetable";
import Results from "./pages/Results";
import Resources from "./pages/Resources";
import Announcements from "./pages/Announcements";
import StudentsPage from "./pages/StudentsPage";

const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />

        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            <Routes>

              {/* Dashboard - Everyone */}
              <Route path="/" element={<Dashboard />} />

              {/* Students - STAFF, ADMIN, SUPER_ADMIN */}
              <Route
                path="/students"
                element={
                  <ProtectedRoute requiredRoles={["STAFF", "ADMIN", "SUPER_ADMIN"]}>
                    <StudentsPage />
                  </ProtectedRoute>
                }
              />

              {/* Finance - ADMIN, SUPER_ADMIN */}
              <Route
                path="/finance"
                element={
                  <ProtectedRoute requiredRoles={["ADMIN", "SUPER_ADMIN","STUDENT", "STAFF"]}>
                    <Finance />
                  </ProtectedRoute>
                }
              />

              {/* Timetable - All Roles */}
              <Route
                path="/timetable"
                element={
                  <ProtectedRoute
                    requiredRoles={["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]}
                  >
                    <Timetable />
                  </ProtectedRoute>
                }
              />

              {/* Results - All Roles */}
              <Route
                path="/results"
                element={
                  <ProtectedRoute
                    requiredRoles={["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]}
                  >
                    <Results />
                  </ProtectedRoute>
                }
              />

              {/* Resources - All Roles */}
              <Route
                path="/resources"
                element={
                  <ProtectedRoute
                    requiredRoles={["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]}
                  >
                    <Resources />
                  </ProtectedRoute>
                }
              />

              {/* Announcements - All Roles */}
              <Route
                path="/announcements"
                element={
                  <ProtectedRoute
                    requiredRoles={["STUDENT", "STAFF", "ADMIN", "SUPER_ADMIN"]}
                  >
                    <Announcements />
                  </ProtectedRoute>
                }
              />

            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default Router;