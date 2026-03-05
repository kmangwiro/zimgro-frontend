import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import keycloak from "../keycloak";

interface TimeTableItem {
    id: number;
    title: string;
    startTime: string;
    endTime: string;
    type: string;
    levelName?: string;
}

const TimeTable: React.FC = () => {
    const [timetable, setTimetable] = useState<TimeTableItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTimetable = async () => {
            try {
                if (!keycloak.tokenParsed) return;

                const keycloakUserId = keycloak.tokenParsed.sub;
                console.log("Keycloak SUB:", keycloakUserId);

                const res = await api.get(
                    `/timetable/me?keycloakUserId=${keycloakUserId}`
                );

                console.log("API response:", res.data);

                setTimetable(res.data);
            } catch (err: any) {
                console.error("Error fetching timetable:", err);
                setError("Failed to load timetable.");
            } finally {
                setLoading(false);
            }
        };

        fetchTimetable();
    }, []);
    if (loading) return <p>Loading timetable...</p>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (timetable.length === 0) return <p>No classes scheduled yet.</p>;

    return (
        <div className="flex flex-col space-y-4">
            <h1 className="text-2xl font-bold">My Timetable</h1>
            <div className="bg-white shadow rounded-xl p-6">
                {timetable.map((tt) => (
                    <div key={tt.id} className="mb-3 border-b pb-2">
                        <p className="font-semibold">{tt.title}</p>
                        <p className="text-sm text-gray-600">
                            {new Date(tt.startTime).toLocaleDateString()} |{" "}
                            {new Date(tt.startTime).toLocaleTimeString()} -{" "}
                            {new Date(tt.endTime).toLocaleTimeString()}
                        </p>
                        <p className="text-sm text-gray-500">Type: {tt.type}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TimeTable;