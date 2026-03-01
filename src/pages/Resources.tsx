import React, { useEffect, useState } from "react";
import { api } from "../api/api";

interface Resource {
    id: number;
    title: string;
    description: string;
    levelName: string;
    downloadUrl?: string; // optional link to download
}

const Resources: React.FC = () => {
    const [resources, setResources] = useState<Resource[]>([]);

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const res = await api.get<Resource[]>("/resources/student"); // backend endpoint
                setResources(res.data);
            } catch (error) {
                console.error("Error fetching resources:", error);
            }
        };

        fetchResources();
    }, []);

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Resources</h1>

            {resources.length === 0 ? (
                <p className="text-gray-600">No resources available for your level yet.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resources.map((res) => (
                        <div
                            key={res.id}
                            className="bg-white shadow rounded-xl p-6 flex flex-col justify-between"
                        >
                            <div>
                                <h2 className="text-lg font-semibold text-gray-700">{res.title}</h2>
                                <p className="text-gray-600 mt-2">{res.description}</p>
                                <p className="text-sm text-gray-400 mt-1">Level: {res.levelName}</p>
                            </div>
                            {res.downloadUrl && (
                                <a
                                    href={res.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 inline-block text-blue-600 font-medium hover:underline"
                                >
                                    Download
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Resources;
