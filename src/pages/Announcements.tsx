import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { useAuth } from "../context/auth";

interface Announcement {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

const Announcements: React.FC = () => {
  const { roles } = useAuth();

  const isStaffOrAdmin =
    roles.includes("STAFF") || roles.includes("ADMIN");

  const isAdmin = roles.includes("ADMIN");

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAnnouncements = async () => {
    try {
      const res = await api.get<Announcement[]>("/announcements");
      setAnnouncements(res.data);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleAddAnnouncement = async () => {
    if (!title.trim() || !content.trim()) return;

    try {
      await api.post("/announcements", { title, content });
      setTitle("");
      setContent("");
      fetchAnnouncements();
    } catch (error) {
      console.error("Error adding announcement:", error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await api.delete(`/announcements/${id}`);
      fetchAnnouncements();
    } catch (error) {
      console.error("Error deleting announcement:", error);
    }
  };

  return (
    <div className="flex flex-col space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Announcements</h1>

      {/* Add Announcement Form (STAFF + ADMIN only) */}
      {isStaffOrAdmin && (
        <div className="bg-white shadow rounded-xl p-6 space-y-4">
          <h2 className="text-xl font-semibold">Add Announcement</h2>

          <input
            type="text"
            placeholder="Title"
            className="w-full border rounded-lg p-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Content"
            className="w-full border rounded-lg p-2"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            onClick={handleAddAnnouncement}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            disabled={!title.trim() || !content.trim()}
          >
            Add Announcement
          </button>
        </div>
      )}

      {/* Announcements List */}
      {loading ? (
        <p className="text-gray-600">Loading announcements...</p>
      ) : announcements.length === 0 ? (
        <p className="text-gray-600">No announcements at the moment.</p>
      ) : (
        <div className="space-y-4">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="bg-white shadow rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <h2 className="text-lg font-semibold text-gray-700">
                {ann.title}
              </h2>

              <p className="text-gray-600 mt-2">{ann.content}</p>

              <p className="text-sm text-gray-400 mt-2">
                {new Date(ann.createdAt).toLocaleDateString()}{" "}
                {new Date(ann.createdAt).toLocaleTimeString()}
              </p>

              {/* Delete Button (ADMIN only) */}
              {isAdmin && (
                <button
                  onClick={() => handleDelete(ann.id)}
                  className="mt-3 text-red-600 hover:text-red-800 text-sm"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;
