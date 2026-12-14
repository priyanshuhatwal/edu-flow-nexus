import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Clock, User, BarChart3, Filter } from "lucide-react";
import api from "../../../api/axiosInstance";

import { useState, useEffect, useMemo } from "react";
import { toast, Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

/* =======================
   CONSTANTS
======================= */

const ATTENDANCE_API_ENDPOINT = "/attendance/record-batch";

const STATUS = {
  present: { label: "Present", color: "from-emerald-500 to-teal-600" },
  late: { label: "Late", color: "from-amber-500 to-orange-500" },
  absent: { label: "Absent", color: "from-rose-500 to-red-600" },
  unmarked: { label: "Unmarked", color: "from-gray-300 to-gray-400" },
};

/* =======================
   MAIN
======================= */

export default function StudentAttendance() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("grid");

  const [context, setContext] = useState({
    classId: "",
    session: "FULLDAY",
    markedBy: "657e2a99d4f107c1b5a2b1f9",
    date: new Date().toISOString().split("T")[0],
  });

  /* FETCH CLASSES */
  useEffect(() => {
    api
      .get("/classes/classes-with-students")
      .then((res) => setClasses(res.data?.classes || []))
      .catch(() => toast.error("Failed to load classes"));
  }, []);

  /* FETCH STUDENTS */
  useEffect(() => {
    if (!context.classId) return;

    (async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `/users/studentsbyId?classId=${context.classId}`
        );

        const list = res.data?.students || [];
        setStudents(list);

        const init = {};
        list.forEach((s) => (init[s._id] = null));
        setAttendanceStatus(init);
      } catch {
        toast.error("Failed to load students");
      } finally {
        setLoading(false);
      }
    })();
  }, [context.classId, context.date]);

  /* SUMMARY */
  const summary = useMemo(() => {
    const values = Object.values(attendanceStatus);
    return {
      total: students.length,
      present: values.filter((v) => v === "present").length,
      late: values.filter((v) => v === "late").length,
      absent: values.filter((v) => v === "absent").length,
      pending: students.length - values.filter((v) => v !== null).length,
    };
  }, [attendanceStatus, students.length]);

  /* ACTIONS */
  const markAttendance = (id, status) =>
    setAttendanceStatus((p) => ({ ...p, [id]: status }));

  const cycleStatus = (id) => {
    const cur = attendanceStatus[id];
    const next =
      cur === "present" ? "late" : cur === "late" ? "absent" : "present";
    markAttendance(id, next);
  };

  const handleSaveAttendance = async () => {
    if (summary.pending > 0) return toast.error("Mark all students first");

    const records = students.map((s) => ({
      classId: context.classId,
      session: context.session,
      markedBy: context.markedBy,
      date: new Date(context.date).toISOString(),
      studentId: s._id,
      attendanceStatus: attendanceStatus[s._id],
      status: "LOCKED",
    }));

    try {
      setLoading(true);
      await api.post(ATTENDANCE_API_ENDPOINT, { records });
      toast.success("Attendance saved");
      setTimeout(() => {
        navigate(
          `/attendance/view?classId=${context.classId}&date=${context.date}&session=${context.session}`
        );
      }, 800);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        {/* HEADER */}
        <div className="sticky top-0 z-40 mb-4 rounded-2xl border border-gray-200 bg-white p-4 md:p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="text-indigo-600" />
              <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                Student Attendance
              </h1>
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                className="ctl"
                value={context.classId}
                onChange={(e) =>
                  setContext({ ...context, classId: e.target.value })
                }
              >
                <option value="">Select Class</option>
                {classes.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}-{c.section}
                  </option>
                ))}
              </select>

              <input
                type="date"
                className="ctl"
                value={context.date}
                onChange={(e) =>
                  setContext({ ...context, date: e.target.value })
                }
              />

              <select
                className="ctl"
                value={context.session}
                onChange={(e) =>
                  setContext({ ...context, session: e.target.value })
                }
              >
                <option value="FULLDAY">Full Day</option>
                <option value="MORNING">Morning</option>
                <option value="AFTERNOON">Afternoon</option>
              </select>

              <button
                onClick={() => setView((v) => (v === "grid" ? "list" : "grid"))}
                className="ctl flex items-center gap-2"
              >
                <Filter size={16} /> {view}
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <Badge label="Present" value={summary.present} grad={STATUS.present.color} />
            <Badge label="Late" value={summary.late} grad={STATUS.late.color} />
            <Badge label="Absent" value={summary.absent} grad={STATUS.absent.color} />
            <Badge label="Pending" value={summary.pending} grad={STATUS.unmarked.color} />
          </div>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card">
            <AnimatePresence mode="wait">
              {view === "grid" ? (
                <motion.div
                  key="grid"
                  className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3 max-h-[60vh] overflow-auto"
                >
                  {students.map((s) => {
                    const st = attendanceStatus[s._id] || "unmarked";
                    return (
                      <motion.button
                        key={s._id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => cycleStatus(s._id)}
                        className={`aspect-square rounded-xl border border-gray-200 bg-gradient-to-br ${STATUS[st].color} flex flex-col items-center justify-center shadow-sm`}
                      >
                        <span className="text-lg font-bold text-white">
                          {s.rollNumber}
                        </span>
                        <span className="text-[10px] text-white/90">
                          {STATUS[st].label}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="list"
                  className="space-y-2 max-h-[60vh] overflow-auto"
                >
                  {students.map((s) => {
                    const cur = attendanceStatus[s._id];
                    return (
                      <div
                        key={s._id}
                        className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3"
                      >
                        <div>
                          <p className="font-semibold text-gray-800">
                            Roll {s.rollNumber}
                          </p>
                          <p className="text-xs text-gray-500">{s.name}</p>
                        </div>

                        <div className="flex gap-2">
                          <QuickBtn
                            icon={Check}
                            active={cur === "present"}
                            grad={STATUS.present.color}
                            onClick={() => markAttendance(s._id, "present")}
                          />
                          <QuickBtn
                            icon={Clock}
                            active={cur === "late"}
                            grad={STATUS.late.color}
                            onClick={() => markAttendance(s._id, "late")}
                          />
                          <QuickBtn
                            icon={X}
                            active={cur === "absent"}
                            grad={STATUS.absent.color}
                            onClick={() => markAttendance(s._id, "absent")}
                          />
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex justify-end">
              <motion.button
                whileTap={{ scale: 0.95 }}
                disabled={loading || summary.pending > 0}
                onClick={handleSaveAttendance}
                className="btn-primary"
              >
                {loading ? "Saving…" : "Save Attendance"}
              </motion.button>
            </div>
            <Toaster />
          </div>

          {/* QUICK */}
          <div className="card">
            <h3 className="mb-3 flex items-center gap-2 font-semibold text-gray-800">
              <User size={18} /> Quick Mark
            </h3>

            <div className="space-y-2 max-h-[70vh] overflow-auto">
              {students.map((s) => {
                const cur = attendanceStatus[s._id];
                return (
                  <div
                    key={s._id}
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">{s.name}</p>
                      <p className="text-xs text-gray-500">
                        Roll {s.rollNumber}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <QuickBtn
                        icon={Check}
                        active={cur === "present"}
                        grad={STATUS.present.color}
                        onClick={() => markAttendance(s._id, "present")}
                      />
                      <QuickBtn
                        icon={Clock}
                        active={cur === "late"}
                        grad={STATUS.late.color}
                        onClick={() => markAttendance(s._id, "late")}
                      />
                      <QuickBtn
                        icon={X}
                        active={cur === "absent"}
                        grad={STATUS.absent.color}
                        onClick={() => markAttendance(s._id, "absent")}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .ctl{
          background:#fff;
          border:1px solid #e5e7eb;
          padding:.6rem .75rem;
          border-radius:.75rem
        }
        .card{
          background:#fff;
          border:1px solid #e5e7eb;
          border-radius:1rem;
          padding:1rem
        }
        .btn-primary{
          padding:.7rem 1.25rem;
          border-radius:.9rem;
          background:linear-gradient(135deg,#6366f1,#4f46e5);
          color:#fff;
          font-weight:600
        }
      `}</style>
    </AppLayout>
  );
}

/* SMALL COMPONENTS */

const Badge = ({ label, value, grad }) => (
  <span className={`rounded-full px-3 py-1 text-xs text-white bg-gradient-to-r ${grad}`}>
    {label}: {value}
  </span>
);

const QuickBtn = ({ icon: Icon, active, grad, onClick }) => (
  <motion.button
    whileTap={{ scale: 0.9 }}
    onClick={onClick}
    className={`rounded-lg p-2 ${
      active ? `bg-gradient-to-r ${grad} text-white` : "bg-gray-100 text-gray-600"
    }`}
  >
    <Icon size={16} />
  </motion.button>
);
