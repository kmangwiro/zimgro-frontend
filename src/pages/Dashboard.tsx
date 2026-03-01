import React, {useEffect, useState} from "react";
import Card from "../components/Card";
import {MdPayment, MdClass, MdSchool} from "react-icons/md";
import {api} from "../api/api";
import keycloak from "../keycloak";

interface TimeTableItem {
    date: string;
    startTime: string;
    endTime: string;
    venue: string;
    type: string;
    staffName: string;
}

interface DashboardResponse {
    studentName: string;
    levelName: string;
    outstandingBalance: number;
    upcomingClasses: TimeTableItem[];
    localExams: TimeTableItem[];
    internationalExams: TimeTableItem[];
}

const Dashboard: React.FC = () => {
    const [data, setData] = useState<DashboardResponse | null>(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {

                if (!keycloak.tokenParsed) {
                    console.error("Token not parsed yet");
                    return;
                }

                const roles =
                    keycloak.tokenParsed.realm_access?.roles || [];

                console.log("User roles:", roles);

                let endpoint = "";

                if (roles.includes("STUDENT")) {
                    endpoint = "/dashboard/me";
                } else if (
                    roles.includes("ADMIN") ||
                    roles.includes("STAFF") ||
                    roles.includes("SUPER_ADMIN")
                ) {
                    endpoint = "/dashboard/student/1"; // test student id
                } else {
                    console.error("No valid role found for dashboard");
                    return;
                }

                console.log("Calling endpoint:", endpoint);

                const res = await api.get<DashboardResponse>(endpoint);

                setData(res.data);

            } catch (error) {
                console.error("Error fetching dashboard:", error);
            }
        };

        fetchDashboard();
    }, []);
    return (
        <div className="flex flex-col space-y-6">

            {/* Welcome */}
            <div className="bg-blue-600 text-white p-6 rounded-xl shadow">
                <h1 className="text-2xl font-bold">
                    Welcome, {data?.studentName}
                </h1>
                <p className="text-sm opacity-90">
                    Level: {data?.levelName}
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card
                    title="Outstanding Balance"
                    value={`$${data?.outstandingBalance ?? 0}`}
                    icon={<MdPayment size={28}/>}
                />

                <Card
                    title="Upcoming Classes"
                    value={data?.upcomingClasses?.length ?? 0}
                    icon={<MdClass size={28}/>}
                />

                <Card
                    title="Upcoming Exams"
                    value={
                        (data?.localExams?.length ?? 0) +
                        (data?.internationalExams?.length ?? 0)
                    }
                    icon={<MdSchool size={28}/>}
                />
            </div>

            {/* Next Class */}
            <div className="bg-white shadow rounded-xl p-6">
                <h2 className="text-lg font-semibold mb-3">Next Class</h2>

                {data?.upcomingClasses?.length ? (
                    <div>
                        <p>Date: {data.upcomingClasses[0].date}</p>
                        <p>
                            Time: {data.upcomingClasses[0].startTime} -{" "}
                            {data.upcomingClasses[0].endTime}
                        </p>
                        <p>Venue: {data.upcomingClasses[0].venue}</p>
                        <p>Teacher: {data.upcomingClasses[0].staffName}</p>
                    </div>
                ) : (
                    <p className="text-gray-500">No upcoming classes</p>
                )}
            </div>

            {/* Exams */}
            <div className="bg-white shadow rounded-xl p-6">
                <h2 className="text-lg font-semibold mb-3">Upcoming Exams</h2>

                {data?.localExams?.map((exam, index) => (
                    <div key={index} className="mb-2">
                        <p>
                            {exam.type} - {exam.date} ({exam.venue})
                        </p>
                    </div>
                ))}

                {data?.internationalExams?.map((exam, index) => (
                    <div key={index} className="mb-2">
                        <p>
                            {exam.type} - {exam.date} ({exam.venue})
                        </p>
                    </div>
                ))}

                {!data?.localExams?.length &&
                    !data?.internationalExams?.length && (
                        <p className="text-gray-500">No upcoming exams</p>
                    )}
            </div>
        </div>
    );
};

export default Dashboard;