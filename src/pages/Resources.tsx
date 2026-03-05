import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import keycloak from "../keycloak";

interface Resource {
    id: number;
    title: string;
    description: string;
    url: string;
    type: string;
}

const Resources: React.FC = () => {
    const [resources, setResources] = useState<Resource[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const sub = keycloak.tokenParsed?.sub;

                if (!sub) return;

                const res = await api.get(
                    `/resources/me?keycloakUserId=${sub}`
                );

                setResources(res.data);
            } catch (err) {
                console.error("Error fetching resources:", err);
                setError("Failed to load resources.");
            } finally {
                setLoading(false);
            }
        };

        fetchResources();
    }, []);

    if (loading) return <p>Loading resources...</p>;
    if (error) return <p className="text-red-600">{error}</p>;

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">
                Learning Resources
            </h1>

            {resources.length === 0 ? (
                <p className="text-gray-600">
                    No resources available for your level yet.
                </p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resources.map((res) => (
                        <div
                            key={res.id}
                            className="bg-white shadow rounded-xl p-6 flex flex-col justify-between"
                        >
                            <div>
                                <h2 className="text-lg font-semibold text-gray-700">
                                    {res.title}
                                </h2>

                                <p className="text-gray-600 mt-2">
                                    {res.description}
                                </p>

                                <span className="text-xs bg-gray-200 px-2 py-1 rounded mt-3 inline-block">
                                    {res.type}
                                </span>
                            </div>

                            <a
                                href={res.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-block text-blue-600 font-medium hover:underline"
                            >
                                Open Resource
                            </a>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Resources;