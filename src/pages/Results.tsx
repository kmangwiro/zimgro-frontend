import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import keycloak from "../keycloak";

interface ResultItem {
    id: number;
    subject: string;
    score: number;
    examType: string;
    snapshotUrl?: string;
}

const Results: React.FC = () => {
    const [results, setResults] = useState<ResultItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                // wait for keycloak authentication
                if (!keycloak.authenticated) return;

                const sub = keycloak.tokenParsed?.sub;
                if (!sub) return;

                console.log("Keycloak SUB:", sub);

                const res = await api.get(`/results/me?keycloakUserId=${sub}`);

                console.log("Results API response:", res.data);

                setResults(res.data);
            } catch (err) {
                console.error("Error fetching results:", err);
                setError("Failed to load results.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, []);

    if (loading) return <p>Loading results...</p>;
    if (error) return <p className="text-red-600">{error}</p>;
    if (results.length === 0) return <p>No results available yet.</p>;

    const examBadgeColor = (type: string) => {
        switch (type) {
            case "INTERNAL":
                return "bg-green-100 text-green-700";
            case "LOCAL":
                return "bg-blue-100 text-blue-700";
            case "INTERNATIONAL":
                return "bg-purple-100 text-purple-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">
                My Results
            </h1>

            <div className="bg-white shadow rounded-xl p-6">
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto border-collapse">
                        <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2 text-left">Subject</th>
                            <th className="px-4 py-2 text-left">Score</th>
                            <th className="px-4 py-2 text-left">Exam Type</th>
                            <th className="px-4 py-2 text-left">Snapshot</th>
                        </tr>
                        </thead>

                        <tbody>
                        {results.map((res) => (
                            <tr
                                key={res.id}
                                className="border-t hover:bg-gray-50"
                            >
                                <td className="px-4 py-2 font-medium">
                                    {res.subject}
                                </td>

                                <td className="px-4 py-2">
                                    {res.score}%
                                </td>

                                <td className="px-4 py-2">
                                    <span
                                        className={`px-2 py-1 text-xs rounded ${examBadgeColor(
                                            res.examType
                                        )}`}
                                    >
                                        {res.examType.toLowerCase()}
                                    </span>
                                </td>

                                <td className="px-4 py-2">
                                    {res.snapshotUrl ? (
                                        <a
                                            href={res.snapshotUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-blue-600 underline"
                                        >
                                            View
                                        </a>
                                    ) : (
                                        <span className="text-gray-400">—</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );
};

export default Results;