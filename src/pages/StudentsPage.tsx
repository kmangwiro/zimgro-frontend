import { useEffect, useState } from "react";
import { Student } from "../types/Student";
import StudentFormModal from "../components/StudentFormModal";
import { api } from "../api/api";
import { useAuth } from "../context/auth";

const PAGE_SIZE = 10;

export default function StudentsPage() {
    const { userRole } = useAuth(); // Get role from auth context
    const [students, setStudents] = useState<Student[]>([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const fetchStudents = async (pageNumber: number) => {
        try {
            setLoading(true);

            let res;
            if (userRole === "STUDENT") {
                // Students see only their own profile
                res = await api.get(`/students/me`);
                setStudents([res.data]); // wrap single student in array
                setTotalPages(1);
            } else {
                // Staff/Admin/SuperAdmin see all students paginated
                res = await api.get(`/students?page=${pageNumber}&size=${PAGE_SIZE}`);
                setStudents(res.data || []);
                setTotalPages(Number(res.headers["x-total-pages"]) || 0);
            }

        } catch (err) {
            console.error("Failed to fetch students", err);
            setStudents([]);
            setTotalPages(0);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents(page);
    }, [page, userRole]);

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold">Students</h1>

                {userRole !== "STUDENT" && (
                    <button
                        onClick={() => {
                            setSelectedStudent(null);
                            setIsModalOpen(true);
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        + Add Student
                    </button>
                )}
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                {loading ? (
                    <div className="p-6 text-center">Loading...</div>
                ) : students.length === 0 ? (
                    <div className="p-6 text-center text-gray-500">
                        No students found.
                    </div>
                ) : (
                    <table className="min-w-full text-sm">
                        <thead className="bg-gray-100 text-left">
                        <tr>
                            <th className="p-3">Student #</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Level</th>
                            <th className="p-3">Status</th>
                        </tr>
                        </thead>
                        <tbody>
                        {students.map((student) => (
                            <tr
                                key={student.id}
                                onClick={() => {
                                    if (userRole !== "STUDENT") {
                                        setSelectedStudent(student);
                                        setIsModalOpen(true);
                                    }
                                }}
                                className={`border-t cursor-pointer transition ${
                                    userRole !== "STUDENT" ? "hover:bg-gray-50" : ""
                                }`}
                            >
                                <td className="p-3">{student.studentNumber}</td>
                                <td className="p-3">
                                    {student.firstName} {student.lastName}
                                </td>
                                <td className="p-3">{student.email}</td>
                                <td className="p-3">{student.level?.name || "-"}</td>
                                <td className="p-3">
                                    {student.active ? (
                                        <span className="text-green-600 font-medium">
                        Active
                      </span>
                                    ) : (
                                        <span className="text-red-600 font-medium">
                        Inactive
                      </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>

            {userRole !== "STUDENT" && (
                <div className="flex justify-between items-center mt-4">
                    <button
                        onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                        disabled={page === 0}
                        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    <span>
            Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
          </span>

                    <button
                        onClick={() =>
                            setPage((prev) =>
                                prev + 1 < totalPages ? prev + 1 : prev
                            )
                        }
                        disabled={page + 1 >= totalPages}
                        className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            )}

            <StudentFormModal
                isOpen={isModalOpen}
                student={selectedStudent}
                onClose={() => {
                    setSelectedStudent(null);
                    setIsModalOpen(false);
                }}
                onSaved={() => fetchStudents(page)}
            />
        </div>
    );
}