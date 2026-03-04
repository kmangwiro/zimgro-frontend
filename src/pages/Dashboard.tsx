import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import { MdPayment, MdClass, MdSchool, MdPeople } from "react-icons/md";
import { api } from "../api/api";
import keycloak from "../keycloak";

interface TimeTableItem {
    date: string;
    startTime: string;
    endTime: string;
    venue: string;
    type: string;
    staffName?: string;
}

interface StudentDashboardData {
    student: { firstName: string; lastName: string; level?: { name: string } };
    financeBalance?: number;
    financeTransactions?: any[];
    timetable?: TimeTableItem[];
    results?: any[];
    announcements?: any[];
    resources?: any[];
}

interface StaffDashboardData {
    staff: { firstName: string; lastName: string };
    assignedLevels?: any[];
    students?: any[];
    timetable?: TimeTableItem[];
    resultsToManage?: any[];
    announcements?: any[];
    totalStudents?: number;
    totalLevels?: number;
}

const Dashboard: React.FC = () => {
    const [isStaff, setIsStaff] = useState(false);
    const [studentData, setStudentData] = useState<StudentDashboardData | null>(null);
    const [staffData, setStaffData] = useState<StaffDashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const debugUser = async () => {
            try {
                const res = await api.get("/api/dashboard/me/debug");
                console.log("DEBUG USER INFO:", res.data);
            } catch (err) {
                console.error("Debug fetch failed:", err);
            }
        };

        const fetchDashboard = async () => {
            try {
                if (!keycloak.tokenParsed) return;

                const roles = keycloak.tokenParsed.realm_access?.roles || [];
                let endpoint = "";
                let staff = false;

                if (roles.includes("STAFF") || roles.includes("ADMIN") || roles.includes("SUPER_ADMIN")) {
                    staff = true;
                    endpoint = `/api/dashboard/staff/${keycloak.tokenParsed.sub}`;
                } else if (roles.includes("STUDENT")) {
                    endpoint = `/api/dashboard/student/${keycloak.tokenParsed.sub}`;
                } else {
                    console.error("No valid role found for dashboard");
                    setError("No valid role found for dashboard");
                    return;
                }

                const res = await api.get(endpoint);

                if (staff) {
                    setStaffData(res.data);
                    setIsStaff(true);
                } else {
                    setStudentData(res.data);
                    setIsStaff(false);
                }
            } catch (err) {
                console.error("Error fetching dashboard:", err);
                setError("Failed to load dashboard. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        debugUser();
        fetchDashboard();
    }, []);

    if (loading) return <p>Loading dashboard...</p>;
    if (error) return <p className="text-red-600">{error}</p>;

    // ===== Render Staff Dashboard =====
    if (isStaff && staffData) {
        const timetable = staffData.timetable || [];
        const assignedLevels = staffData.assignedLevels || [];
        const announcements = staffData.announcements || [];

        return (
            <div className="flex flex-col space-y-6">
                <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
                    <h1 className="text-2xl font-bold">Welcome, {staffData.staff.firstName}</h1>
                    <p className="text-sm opacity-90">Assigned Levels: {assignedLevels.length}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card title="Total Students" value={staffData.totalStudents ?? 0} icon={<MdPeople size={28} />} />
                    <Card title="Total Levels" value={staffData.totalLevels ?? 0} icon={<MdClass size={28} />} />
                    <Card title="Announcements" value={announcements.length} icon={<MdSchool size={28} />} />
                </div>

                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-lg font-semibold mb-3">Upcoming Classes</h2>
                    {timetable.length ? (
                        timetable.map((tt, idx) => (
                            <div key={idx} className="mb-2">
                                <p>
                                    {tt.date} | {tt.startTime} - {tt.endTime} | {tt.venue} | Teacher: {tt.staffName || "-"}
                                </p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500">No upcoming classes</p>
                    )}
                </div>
            </div>
        );
    }

    // ===== Render Student Dashboard =====
    if (!isStaff && studentData) {
        const timetable = studentData.timetable || [];
        const results = studentData.results || [];
        const financeBalance = studentData.financeBalance ?? 0;

        return (
            <div className="flex flex-col space-y-6">
                <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
                    <h1 className="text-2xl font-bold">Welcome, {studentData.student.firstName}</h1>
                    <p className="text-sm opacity-90">Level: {studentData.student.level?.name ?? "-"}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card title="Outstanding Balance" value={`$${financeBalance}`} icon={<MdPayment size={28} />} />
                    <Card title="Upcoming Classes" value={timetable.length} icon={<MdClass size={28} />} />
                    <Card title="Upcoming Exams" value={results.length} icon={<MdSchool size={28} />} />
                </div>

                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-lg font-semibold mb-3">Next Class</h2>
                    {timetable.length ? (
                        <div>
                            <p>Date: {timetable[0].date}</p>
                            <p>
                                Time: {timetable[0].startTime} - {timetable[0].endTime}
                            </p>
                            <p>Venue: {timetable[0].venue}</p>
                            <p>Teacher: {timetable[0].staffName || "-"}</p>
                        </div>
                    ) : (
                        <p className="text-gray-500">No upcoming classes</p>
                    )}
                </div>
            </div>
        );
    }

    return <p>No dashboard data available</p>;
};

export default Dashboard;