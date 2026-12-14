import React, { useState, useEffect } from "react";
import api from "../../../api/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  XCircle,
  Save,
  Users,
} from "lucide-react";

export default function TeacherAttendance() {
  const { classId: urlClassId } = useParams(); // Get classId from URL if available
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [msg, setMsg] = useState({ text: "", type: "" });

  // 1. Fetch Students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await api.get("/teachers/getMyStudents");
        
        // Handling the nested data structure from your console logs
        const studentsData = res.data?.students || [];
        setStudents(studentsData);

        // Initialize attendance: null = unmarked
        const initialAttendance = {};
        studentsData.forEach((student) => {
          initialAttendance[student._id] = null;
        });
        setAttendance(initialAttendance);
      } catch (error) {
        console.error("Fetch Error:", error);
        setMsg({ text: "Failed to load students", type: "error" });
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleAttendanceChange = (studentId, status) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  // 2. Submit Attendance
  const handleSubmit = async () => {
    const unmarked = Object.values(attendance).some((val) => val === null);

    if (unmarked) {
      setMsg({ text: "Please mark attendance for all students", type: "error" });
      return;
    }

    // Safely get classId: Priority 1: URL, Priority 2: Student Object
    const finalClassId = urlClassId || students[0]?.classId?._id || students[0]?.classId;

    if (!finalClassId) {
      setMsg({ text: "Class ID not found. Cannot save.", type: "error" });
      return;
    }

    try {
      // Note: Make sure your backend expects this format. 
      // Usually, it's better to send an array of objects.
      await api.post("/attendance/markAttendance", {
        classId: finalClassId,
        date: selectedDate,
        attendance, // Sending { "studentId": true/false }
      });

      setMsg({ text: "Attendance marked successfully!", type: "success" });
      setTimeout(() => navigate("/teacher/attendance-history"), 1500);
    } catch (error) {
      setMsg({
        text: error.response?.data?.message || "Failed to save attendance",
        type: "error",
      });
    }
  };

  // 3. Filtering logic based on user.name
  const filteredStudents = students.filter((student) =>
    student.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const presentCount = Object.values(attendance).filter((s) => s === true).length;
  const totalStudents = students.length;
  const isComplete = totalStudents > 0 && !Object.values(attendance).includes(null);

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-[80vh] flex flex-col items-center justify-center">
          <div className="animate-spin h-10 w-10 border-4 border-indigo-600 border-t-transparent rounded-full mb-4"></div>
          <p className="text-gray-500 font-medium">Loading Student List...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate(-1)} 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft size={22} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mark Attendance</h1>
              <p className="text-sm text-gray-500">Class: {students[0]?.classId?.name || "My Students"}</p>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!isComplete}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-semibold transition-all
              ${isComplete 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700" 
                : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
          >
            <Save size={18} />
            Save Attendance
          </button>
        </div>

        {/* Feedback Message */}
        <AnimatePresence>
          {msg.text && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`p-4 mb-6 rounded-xl border flex items-center gap-3 font-medium
                ${msg.type === "success" ? "bg-green-50 border-green-200 text-green-700" : "bg-red-50 border-red-200 text-red-700"}`}
            >
              {msg.type === "success" ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
              {msg.text}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search & Date Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="relative sm:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
            />
          </div>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500/20 outline-none"
          />

          <div className="flex items-center justify-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2.5 rounded-xl font-bold border border-indigo-100">
            <Users size={18} />
            {presentCount} / {totalStudents} Present
          </div>
        </div>

        {/* Student List Container */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {filteredStudents.length === 0 ? (
            <div className="p-12 text-center">
              <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-gray-300" size={32} />
              </div>
              <p className="text-gray-500 font-medium">No students found matching your search.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {filteredStudents.map((student) => (
                <AttendanceRow
                  key={student._id}
                  student={student}
                  status={attendance[student._id]}
                  onChange={handleAttendanceChange}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

const AttendanceRow = ({ student, status, onChange }) => {
  const name = student.user?.name || "Unnamed Student";

  return (
    <motion.div
      layout
      className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-5 hover:bg-gray-50/50 transition-colors"
    >
      <div className="flex items-center gap-4 mb-4 sm:mb-0">
        <div className="w-12 h-12 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm">
          {name.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-bold text-gray-800">{name}</p>
          <p className="text-xs text-gray-500 font-medium tracking-wide">
            ROLL: {student.rollNumber || "N/A"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          onClick={() => onChange(student._id, true)}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border
            ${status === true
              ? "bg-green-600 border-green-600 text-white shadow-md shadow-green-100"
              : "bg-white text-gray-400 border-gray-200 hover:border-green-300 hover:text-green-600"
            }`}
        >
          <CheckCircle2 size={18} />
          PRESENT
        </button>

        <button
          onClick={() => onChange(student._id, false)}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border
            ${status === false
              ? "bg-red-600 border-red-600 text-white shadow-md shadow-red-100"
              : "bg-white text-gray-400 border-gray-200 hover:border-red-300 hover:text-red-600"
            }`}
        >
          <XCircle size={18} />
          ABSENT
        </button>
      </div>
    </motion.div>
  );
};