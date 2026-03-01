import React, { useEffect, useState } from "react";
import { api } from "../api/api";

interface LocalResult {
    id: number;
    firstName: string;
    lastName: string;
    listening: number;
    reading: number;
    writing: number;
}

interface InternationalResult {
    id: number;
    studentName: string;
    imageUrl: string; // URL or base64 snapshot
}

const Results: React.FC = () => {
    const [localResults, setLocalResults] = useState<LocalResult[]>([]);
    const [internationalResults, setInternationalResults] = useState<InternationalResult[]>([]);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const localRes = await api.get<LocalResult[]>("/results/local");
                const intlRes = await api.get<InternationalResult[]>("/results/international");

                setLocalResults(localRes.data);
                setInternationalResults(intlRes.data);
            } catch (error) {
                console.error("Error fetching results:", error);
            }
        };

        fetchResults();
    }, []);

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Results</h1>

            {/* Local Results */}
            <div className="bg-white shadow rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Local Results</h2>
                {localResults.length === 0 ? (
                    <p className="text-gray-600">No local results yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full table-auto border-collapse">
                            <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left">Firstname</th>
                                <th className="px-4 py-2 text-left">Lastname</th>
                                <th className="px-4 py-2 text-left">Listening%</th>
                                <th className="px-4 py-2 text-left">Reading%</th>
                                <th className="px-4 py-2 text-left">Writing%</th>
                            </tr>
                            </thead>
                            <tbody>
                            {localResults.map((res) => (
                                <tr key={res.id} className="border-t hover:bg-gray-50">
                                    <td className="px-4 py-2">{res.firstName}</td>
                                    <td className="px-4 py-2">{res.lastName}</td>
                                    <td className="px-4 py-2">{res.listening}%</td>
                                    <td className="px-4 py-2">{res.reading}%</td>
                                    <td className="px-4 py-2">{res.writing}%</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* International Results */}
            <div className="bg-white shadow rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">International Results</h2>
                {internationalResults.length === 0 ? (
                    <p className="text-gray-600">No international results yet.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {internationalResults.map((res) => (
                            <div
                                key={res.id}
                                className="bg-gray-50 rounded-lg shadow p-4 flex flex-col items-center"
                            >
                                <p className="font-medium mb-2">{res.studentName}</p>
                                <img
                                    src={res.imageUrl}
                                    alt={`International result for ${res.studentName}`}
                                    className="max-h-64 object-contain rounded-md"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Results;
