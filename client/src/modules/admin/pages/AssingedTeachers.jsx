import React, { useState, useEffect } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  UserPlus,
  Calendar,
  GraduationCap,
  Clock,
  Loader2,
} from "lucide-react";
import api from "../../../api/axiosInstance";
import { useParams } from "react-router-dom";

const DEFAULT_PHOTO =
  "https://ui-avatars.com/api/?background=0ea5e9&color=fff&name=";

const AssignedTeachers = () => {

  const { id } = useParams();


  const [classDetails] = useState({
    id: id || "Class_ID_HERE", // ⚠️ Replace with real classId from props or useParams
    name: "Grade 10",
    section: "Alpha",
  });

  const [teachers, setTeachers] = useState([]);
  const [assignments, setAssignments] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch teachers
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setLoading(true);
        const res = await api.get("/users/teachers");
        setTeachers(res.data?.teachers || []);
      } catch (err) {
        console.error("Failed to fetch teachers:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  // ✅ Handle input change
  const handleInputChange = (teacherId, field, value) => {
    setAssignments((prev) => ({
      ...prev,
      [teacherId]: {
        ...prev[teacherId],
        [field]: value,
      },
    }));
  };

  // ✅ Submit form (Optimized for Bulk Assign)
  const handleSubmit = async (e) => {
    e.preventDefault();
    const validPayloads = Object.entries(assignments).filter(
      ([_, data]) => data.period,
    );

    if (validPayloads.length === 0) {
      return alert("Please assign at least one period to a teacher.");
    }

    try {
      setSubmitting(true);

      // ⚡ Promise.all का उपयोग ताकि सभी रिक्वेस्ट एक साथ (Parallel) जाएं, लूप से तेज़ है
      await Promise.all(
        validPayloads.map(([teacherId, data]) =>
          api.post("/assign/assignTeacher", {
            classId: classDetails.id,
            teacherId,
            periodNumber: Number(data.period),
            time: data.time || "", // ✅ Time भी अब पेलोड में जा रहा है
          }),
        ),
      );

      alert("✅ Teachers assigned successfully!");
      setAssignments({}); // रिसेट फॉर्म
    } catch (error) {
      console.error(error.response);
      alert(
        error.response?.data?.message || "Assignment failed. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout>
      <form
        onSubmit={handleSubmit}
        className="min-h-screen bg-gray-50/50 p-4 md:p-8"
      >
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-sky-600 mb-2">
                <GraduationCap size={22} />
                <span className="text-sm font-bold tracking-wider uppercase">
                  Assignment Portal
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800">
                {classDetails.name}{" "}
                <span className="text-sky-600">— {classDetails.section}</span>
              </h1>
            </div>

            <div className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl border shadow-sm text-gray-600 font-medium">
              <Calendar size={18} className="text-sky-600" />
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>

          {/* Main Table Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {loading ? (
              <div className="flex flex-col items-center justify-center p-12 text-gray-500">
                <Loader2 className="w-8 h-8 animate-spin text-sky-600 mb-4" />
                <p>Loading teachers...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-50/80 border-b border-gray-200 text-gray-600 text-sm uppercase tracking-wider">
                    <tr>
                      <th className="p-5 font-semibold">Teacher</th>
                      <th className="p-5 font-semibold">Subject</th>
                      <th className="p-5 font-semibold text-center">Time</th>
                      <th className="p-5 font-semibold text-center">Period</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {teachers.map((teacher) => {
                      const row = assignments[teacher._id] || {};
                      const isSelected = !!row.period; // Highlight row if selected

                      return (
                        <tr
                          key={teacher._id}
                          className={`hover:bg-sky-50/30 transition-colors ${isSelected ? "bg-sky-50/50" : ""}`}
                        >
                          {/* Teacher Name & Avatar */}
                          <td className="p-5">
                            <div className="flex items-center gap-4">
                              <img
                                src={
                                  teacher.image ||
                                  `${DEFAULT_PHOTO}${teacher.name}`
                                }
                                className="w-10 h-10 rounded-full border border-gray-200 shadow-sm object-cover"
                                alt={teacher.name}
                              />
                              <span className="font-medium text-gray-800">
                                {teacher.name}
                              </span>
                            </div>
                          </td>

                          {/* Subject */}
                          <td className="p-5 text-gray-600">
                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                              {teacher?.details?.subject || "Not Assigned"}
                            </span>
                          </td>

                          {/* Time Input */}
                          <td className="p-5">
                            <div className="flex justify-center">
                              <div className="relative">
                                <Clock
                                  size={16}
                                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                  type="time"
                                  value={row.time || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      teacher._id,
                                      "time",
                                      e.target.value,
                                    )
                                  }
                                  className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all w-full min-w-[130px] text-sm"
                                />
                              </div>
                            </div>
                          </td>

                          {/* Period Select */}
                          <td className="p-5">
                            <div className="flex justify-center">
                              <select
                                value={row.period || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    teacher._id,
                                    "period",
                                    e.target.value,
                                  )
                                }
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all w-full min-w-[120px] text-sm bg-white"
                              >
                                <option value="">Select Period</option>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((p) => (
                                  <option key={p} value={p}>
                                    Period {p}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Empty State */}
                {teachers.length === 0 && !loading && (
                  <div className="flex flex-col items-center justify-center p-12 text-gray-500">
                    <UserPlus className="w-12 h-12 text-gray-300 mb-4" />
                    <p className="text-lg font-medium text-gray-600">
                      No teachers found
                    </p>
                    <p className="text-sm">
                      There are currently no teachers available to assign.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Submit Button Section */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={submitting || teachers.length === 0}
              className="bg-sky-600 hover:bg-sky-700 text-white font-medium px-8 py-3 rounded-xl flex items-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95"
            >
              {submitting ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Assigning...
                </>
              ) : (
                <>
                  <UserPlus size={20} />
                  Confirm Assignments
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </AppLayout>
  );
};

export default AssignedTeachers;