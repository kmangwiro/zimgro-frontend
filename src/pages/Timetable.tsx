import React, { useEffect, useState } from "react";
import { api } from "../api/api";

interface TimeTable {
    id: number;
    date: string;
    startTime: string;
    endTime: string;
    venue: string;
    type: string;
    level: {
        id: number;
        name: string;
    };
}

const Timetable: React.FC = () => {
    const [timetable, setTimetable] = useState<TimeTable[]>([]);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        date: "",
        startTime: "",
        endTime: "",
        venue: "",
        type: "CLASS",
        levelId: ""
    });

    const role = localStorage.getItem("role");

    const fetchData = async () => {
        try {
            const endpoint =
                role === "STUDENT"
                    ? "/timetable/my"
                    : "/timetable";

            const res = await api.get<TimeTable[]>(endpoint);
            setTimetable(res.data);
        } catch (error) {
            console.error("Error fetching timetable:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await api.post("/timetable", {
                date: formData.date,
                startTime: formData.startTime,
                endTime: formData.endTime,
                venue: formData.venue,
                type: formData.type,
                active: true,
                level: {
                    id: Number(formData.levelId)
                }
            });

            setShowForm(false);
            fetchData();
        } catch (error) {
            console.error("Error creating timetable:", error);
        }
    };

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">
                {role === "STUDENT" ? "My Timetable" : "Manage Timetable"}
            </h1>

            {/* STAFF ONLY ADD BUTTON */}
            {role !== "STUDENT" && (
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg w-fit"
                >
                    {showForm ? "Cancel" : "Add Timetable"}
                </button>
            )}

            {/* FORM */}
            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white shadow p-6 rounded-xl space-y-4"
                >
                    <input
                        type="date"
                        required
                        className="border p-2 rounded w-full"
                        onChange={(e) =>
                            setFormData({ ...formData, date: e.target.value })
                        }
                    />

                    <input
                        type="time"
                        required
                        className="border p-2 rounded w-full"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                startTime: e.target.value + ":00"
                            })
                        }
                    />

                    <input
                        type="time"
                        required
                        className="border p-2 rounded w-full"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                endTime: e.target.value + ":00"
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Venue"
                        required
                        className="border p-2 rounded w-full"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                venue: e.target.value
                            })
                        }
                    />

                    <input
                        type="text"
                        placeholder="Level ID (e.g. 1)"
                        required
                        className="border p-2 rounded w-full"
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                levelId: e.target.value
                            })
                        }
                    />

                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded-lg"
                    >
                        Save
                    </button>
                </form>
            )}

            {/* TABLE */}
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white shadow rounded-xl overflow-hidden">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-left">Date</th>
                            <th className="px-6 py-3 text-left">Start</th>
                            <th className="px-6 py-3 text-left">End</th>
                            <th className="px-6 py-3 text-left">Level</th>
                            <th className="px-6 py-3 text-left">Venue</th>
                        </tr>
                    </thead>
                    <tbody>
                        {timetable.map((item) => (
                            <tr
                                key={item.id}
                                className="border-t hover:bg-gray-50"
                            >
                                <td className="px-6 py-3">{item.date}</td>
                                <td className="px-6 py-3">{item.startTime}</td>
                                <td className="px-6 py-3">{item.endTime}</td>
                                <td className="px-6 py-3">
                                    {item.level?.name}
                                </td>
                                <td className="px-6 py-3">{item.venue}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Timetable;