import { useEffect, useState } from "react";
import { Student } from "../types/Student";
import { api } from "../api/api";

interface StudentFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
  student?: Student | null;
}

export default function StudentFormModal({
  isOpen,
  onClose,
  onSaved,
  student,
}: StudentFormModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        firstName: student.firstName || "",
        lastName: student.lastName || "",
        email: student.email || "",
      });
    } else {
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
      });
    }
  }, [student]);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    try {
      if (!formData.firstName || !formData.lastName || !formData.email) {
        alert("All fields are required.");
        return;
      }

      setLoading(true);

      if (student) {
        await api.put(`/students/${student.id}`, formData);
      } else {
        await api.post(`/students`, formData);
      }

      onSaved();
      onClose();
    } catch (error) {
      console.error("Save failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-lg font-semibold mb-4">
          {student ? "Edit Student" : "Add Student"}
        </h2>

        <div className="space-y-4 mb-6">
          <input
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            className="w-full border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            className="w-full border p-2 rounded"
          />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full border p-2 rounded"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
