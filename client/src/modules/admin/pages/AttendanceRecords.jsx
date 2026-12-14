import { useEffect, useState } from "react";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useSearchParams, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import {
  Users,
  Calendar,
  Download,
  BarChart3,
  UserCheck,
  UserX,
  AlertCircle,
  Search,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  BadgeCheck,
  Filter,
  Lock as LockIcon,
  Unlock,
  Edit3,
} from "lucide-react";

export default function AttendanceRecordsView() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    absent: 0,
    late: 0,
  });
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedSession, setSelectedSession] = useState("morning");
  const [selectedClass, setSelectedClass] = useState("");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState("cards");
  const [isLocked, setIsLocked] = useState(false);

  const [params] = useSearchParams();
  const navigate = useNavigate();

  const urlClassId = params.get("classId");
  const urlDate = params.get("date");
  const urlSession = params.get("session");

  /* =======================
     FETCH RECORDS
  ======================= */
  useEffect(() => {
    const fetchRecords = async () => {
      const dateToUse = urlDate || selectedDate;
      const sessionToUse = urlSession || selectedSession;
      const classIdToUse = urlClassId || selectedClass;

      if (!classIdToUse || !dateToUse || !sessionToUse) {
        setLoading(false);
        toast.error("Please select a class, date, and session.");
        return;
      }

      try {
        setLoading(true);
        const res = await api.get("/attendance/view-attendance", {
          params: {
            classId: classIdToUse,
            date: dateToUse,
            session: sessionToUse,
          },
        });

        const data = res.data;

        setRecords(data.records || []);
        setSummary(
          data.summary || { total: 0, present: 0, absent: 0, late: 0 }
        );
        setIsLocked(data.locked || false);
        setSelectedClass(data.classId);

        toast.success(`${data.records.length} records loaded`);
      } catch (error) {
        const msg =
          error.response?.data?.message || "Failed to load attendance records";
        toast.error(msg);
        setRecords([]);
        setSummary({ total: 0, present: 0, absent: 0, late: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchRecords();
  }, [
    urlClassId,
    urlDate,
    urlSession,
    selectedDate,
    selectedSession,
    selectedClass,
  ]);

  /* =======================
     SYNC URL TO STATE ON MOUNT
  ======================= */
  useEffect(() => {
    if (urlDate) setSelectedDate(urlDate);
    if (urlSession) setSelectedSession(urlSession);
    if (urlClassId) setSelectedClass(urlClassId);
  }, [urlDate, urlSession, urlClassId]);

  /* =======================
     FILTERED RECORDS
  ======================= */
  const filteredRecords = records.filter((r) => {
    return (
      r.studentName?.toLowerCase().includes(search.toLowerCase()) ||
      (r.rollNumber?.toString() || "").includes(search)
    );
  });

  const presentPercentage =
    summary.total > 0 ? Math.round((summary.present / summary.total) * 100) : 0;

  /* =======================
     EXPORT TO PDF
  ======================= */
  const exportToPDF = () => {
    if (filteredRecords.length === 0) {
      toast.error("No records to export!");
      return;
    }

    const doc = new jsPDF("l", "mm", "a4");

    const className = records[0]?.className || "Unknown Class";
    const dateStr = new Date(selectedDate).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const sessionStr =
      selectedSession.charAt(0).toUpperCase() + selectedSession.slice(1);

    doc.setFontSize(20);
    doc.text("Attendance Report", 14, 20);

    doc.setFontSize(14);
    doc.setTextColor(100);
    doc.text(`${className} • ${dateStr} • ${sessionStr} Session`, 14, 30);

    if (isLocked) {
      doc.setTextColor(255, 165, 0);
      doc.text("🔒 Records Locked", 240, 30);
    }

    doc.setFontSize(12);
    doc.setTextColor(0);
    doc.text(`Total: ${summary.total}`, 14, 42);
    doc.text(`Present: ${summary.present}`, 80, 42);
    doc.text(`Absent: ${summary.absent}`, 140, 42);
    doc.text(`Late: ${summary.late}`, 200, 42);
    doc.text(`Rate: ${presentPercentage}%`, 260, 42);

    const tableData = filteredRecords.map((r, i) => [
      i + 1,
      r.studentName,
      r.rollNumber || "N/A",
      r.status.charAt(0).toUpperCase() + r.status.slice(1),
      r.notes || "-",
    ]);

    autoTable(doc, {
      head: [["#", "Name", "Roll No", "Status", "Notes"]],
      body: tableData,
      startY: 52,
      theme: "grid",
      headStyles: {
        fillColor: [128, 0, 128],
        textColor: 255,
        fontStyle: "bold",
      },
      styles: { fontSize: 10, cellPadding: 5 },
      columnStyles: {
        0: { halign: "center", cellWidth: 15 },
        3: { halign: "center", cellWidth: 30 },
      },
      didParseCell: (data) => {
        if (data.column.index === 3 && data.cell.text.length > 0) {
          const status = data.cell.text[0].toLowerCase();
          if (status === "present") data.cell.styles.textColor = [0, 128, 0];
          if (status === "absent") data.cell.styles.textColor = [200, 0, 0];
          if (status === "late") data.cell.styles.textColor = [255, 165, 0];
        }
      },
    });

    doc.save(
      `Attendance_${className.replace(/\s+/g, "_")}_${selectedDate}.pdf`
    );
    toast.success("PDF exported successfully!");
  };

  /* =======================
     EDIT ATTENDANCE
  ======================= */
  const handleEditAttendance = () => {
    if (isLocked) {
      toast.error("Cannot edit locked attendance records");
      return;
    }
    if (records.length === 0) {
      toast.error("No records to edit");
      return;
    }

    navigate(
      `/attendance/edit?classId=${selectedClass}&date=${selectedDate}&session=${selectedSession}`
    );
  };

  /* =======================
     TOGGLE LOCK
  ======================= */
  const handleToggleLock = async () => {

    setIsLocked(false)
    if (records.length === 0) {
      toast.error("No records to lock/unlock");
      return;
    }

  

    try {
      const res = await api.post("/attendance/toggle-lock", {
        classId: selectedClass,
        date: selectedDate,
        session: selectedSession,
      });
      console.log(res);
      
      
      // setIsLocked(res.data.locked);
      toast.success(
        res.data.locked
          ? "Attendance records locked 🔒"
          : "Attendance records unlocked 🔓"
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update lock status"
      );
    }
  };

  /* =======================
     LOADING STATE
  ======================= */
  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-16 h-16 border-4 border-purple-200/30 border-t-purple-500 rounded-full"
          />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 text-gray-900 p-6">
        <div className="max-w-7xl mx-auto">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-10">
              <div>
                <h1 className="text-4xl md:text-5xl font-black flex items-center gap-4 mb-3">
                  <div className="p-3 bg-purple-100 rounded-2xl">
                    <Eye size={36} className="text-purple-600" />
                  </div>
                  Attendance Records
                </h1>
                <p className="text-gray-600 flex items-center gap-2">
                  <Calendar size={18} />
                  {new Date(selectedDate).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  •{" "}
                  {selectedSession.charAt(0).toUpperCase() +
                    selectedSession.slice(1)}{" "}
                  Session
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Class: {records[0]?.className || "Loading..."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <div className="relative">
                  <Search
                    className="absolute left-3 top-[25px] -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search student..."
                    className="bg-white/80 border border-gray-300 rounded-xl py-3 pl-10 pr-4 w-full focus:border-purple-500/70 transition shadow-sm"
                  />
                </div>

                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() =>
                      setViewMode(viewMode === "cards" ? "table" : "cards")
                    }
                    className="bg-gray-200 hover:bg-gray-300 px-5 py-3 rounded-xl flex items-center gap-2 transition text-gray-700"
                  >
                    <Filter size={18} />
                    {viewMode === "cards" ? "Table" : "Cards"}
                  </button>

                  {/* Edit Attendance Button */}
                  <button
                    onClick={handleEditAttendance}
                    disabled={records.length === 0 || isLocked}
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg text-white"
                    title={
                      isLocked
                        ? "Locked records cannot be edited"
                        : "Edit attendance"
                    }
                  >
                    <Edit3 size={18} />
                    Edit
                  </button>

                  {/* Lock / Unlock Button */}
                  {user.role === "admin" && (
                    <button
                      onClick={handleToggleLock}
                      disabled={records.length === 0}
                      className={`px-6 py-3 rounded-xl flex items-center gap-2 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-white ${
                        isLocked
                          ? "bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                          : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                      }`}
                    >
                      {isLocked ? <Unlock size={18} /> : <LockIcon size={18} />}
                      {isLocked ? "Unlock" : "Lock"}
                    </button>
                  )}

                  {/* Export PDF Button */}
                  <button
                    onClick={exportToPDF}
                    disabled={filteredRecords.length === 0}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-6 py-3 rounded-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-lg text-white"
                  >
                    <Download size={18} />
                    Export PDF
                  </button>
                </div>
              </div>
            </div>

            {/* FILTERS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-white/80 border border-gray-300 rounded-xl px-4 py-3 w-full shadow-sm focus:border-purple-500/70 transition"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Session
                </label>
                <select
                  value={selectedSession}
                  onChange={(e) => setSelectedSession(e.target.value)}
                  className="bg-white/80 border border-gray-300 rounded-xl px-4 py-3 w-full appearance-none shadow-sm focus:border-purple-500/70 transition"
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">
                  Class
                </label>
                <input
                  type="text"
                  value={records[0]?.className || ""}
                  disabled
                  className="bg-gray-100 border border-gray-300 rounded-xl px-4 py-3 w-full opacity-70"
                  placeholder="Auto-selected"
                />
              </div>
            </div>
          </motion.div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* SIDEBAR SUMMARY */}
            <aside className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 shadow-xl"
              >
                <h3 className="font-bold text-lg mb-6 flex items-center gap-3">
                  <BarChart3 size={22} className="text-purple-600" />
                  Attendance Summary
                </h3>

                <div className="space-y-4">
                  <SummaryItem
                    label="Present"
                    value={summary.present}
                    color="text-green-600"
                    icon={<UserCheck />}
                  />
                  <SummaryItem
                    label="Absent"
                    value={summary.absent}
                    color="text-red-600"
                    icon={<UserX />}
                  />
                  <SummaryItem
                    label="Late"
                    value={summary.late}
                    color="text-yellow-600"
                    icon={<AlertCircle />}
                  />
                </div>

                <div className="mt-8">
                  <div className="flex justify-between text-sm mb-3">
                    <span className="text-gray-600">Attendance Rate</span>
                    <span className="font-bold text-purple-600">
                      {presentPercentage}%
                    </span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${presentPercentage}%` }}
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                    />
                  </div>
                </div>

                <p className="text-center text-sm text-gray-500 mt-6">
                  Total Students:{" "}
                  <strong className="text-purple-700">{summary.total}</strong>
                </p>

                {filteredRecords.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-gray-200/50">
                    <h4 className="font-semibold text-sm mb-4 flex items-center gap-2">
                      <TrendingUp size={16} className="text-purple-600" />
                      Top Present
                    </h4>
                    <div className="space-y-2 text-xs">
                      {filteredRecords
                        .filter((r) => r.status === "present")
                        .slice(0, 5)
                        .map((r) => (
                          <div key={r._id} className="flex justify-between">
                            <span className="truncate max-w-[160px]">
                              {r.studentName}
                            </span>
                            <BadgeCheck size={14} className="text-green-600" />
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </aside>

            {/* RECORDS */}
            <main className="lg:col-span-9">
              {filteredRecords.length === 0 ? (
                <motion.div className="bg-white/80 border border-gray-200 rounded-2xl p-16 text-center">
                  <Users
                    size={80}
                    className="mx-auto text-gray-400 mb-6 opacity-50"
                  />
                  <h3 className="text-xl font-semibold mb-2">
                    {records.length === 0
                      ? "No records found"
                      : "No matching students"}
                  </h3>
                  <p className="text-gray-500">
                    {records.length === 0
                      ? "No attendance marked for selected date/session/class."
                      : "Try adjusting your search."}
                  </p>
                </motion.div>
              ) : viewMode === "cards" ? (
                <div className="space-y-5">
                  <AnimatePresence mode="popLayout">
                    {filteredRecords.map((r, i) => (
                      <motion.div
                        key={r._id} // 🔥 ONLY THIS FIX IS NEEDED
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.02 }}
                        whileHover={{ y: -5 }}
                        className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl p-6 flex justify-between items-center shadow-xl"
                      >
                        <div>
                          <h4 className="font-bold text-lg">{r.studentName}</h4>
                          <p className="text-sm text-gray-600 mt-1">
                            #{r.rollNumber || "N/A"}
                          </p>
                          {r.notes && (
                            <p className="text-xs text-gray-500 mt-2 italic">
                              Note: {r.notes}
                            </p>
                          )}
                        </div>

                        <div className="text-right">
                          {r.status === "present" && (
                            <div className="p-3 bg-green-100 rounded-xl inline-block">
                              <CheckCircle2
                                size={32}
                                className="text-green-600"
                              />
                            </div>
                          )}
                          {r.status === "absent" && (
                            <div className="p-3 bg-red-100 rounded-xl inline-block">
                              <XCircle size={32} className="text-red-600" />
                            </div>
                          )}
                          {r.status === "late" && (
                            <div className="p-3 bg-yellow-100 rounded-xl inline-block">
                              <Clock size={32} className="text-yellow-600" />
                            </div>
                          )}
                          <p className="mt-3 text-sm font-semibold capitalize">
                            {r.status}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50/80">
                        <tr>
                          <th className="px-6 py-4 text-left">Student Name</th>
                          <th className="px-6 py-4 text-left">Roll No</th>
                          <th className="px-6 py-4 text-left">Status</th>
                          <th className="px-6 py-4 text-left">Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/50">
                        {filteredRecords.map((r) => (
                          <tr
                            key={`${r.studentId}-${r.date}-${r.session}`}
                            className="hover:bg-gray-50/40"
                          >
                            <td className="px-6 py-4">{r.studentName}</td>
                            <td className="px-6 py-4">
                              #{r.rollNumber || "N/A"}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  r.status === "present"
                                    ? "bg-green-100 text-green-600"
                                    : r.status === "absent"
                                    ? "bg-red-100 text-red-600"
                                    : "bg-yellow-100 text-yellow-600"
                                }`}
                              >
                                {r.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {r.notes || "-"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function SummaryItem({ label, value, color, icon }) {
  return (
    <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-white/30 rounded-lg">{icon}</div>
        <span>{label}</span>
      </div>
      <span className={`font-bold text-lg ${color}`}>{value}</span>
    </div>
  );
}