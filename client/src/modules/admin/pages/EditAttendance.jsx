import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Save,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Lock,
} from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";

const STATUS_OPTIONS = [
  { key: "present", label: "Present", icon: CheckCircle2, color: "green" },
  { key: "absent", label: "Absent", icon: XCircle, color: "red" },
  { key: "late", label: "Late", icon: Clock, color: "yellow" },
];

export default function EditAttendance() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const classId = params.get("classId");
  const date = params.get("date");
  const session = params.get("session");

  const [records, setRecords] = useState([]);
  const [isLocked, setIsLocked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  /* ======================
     FETCH ATTENDANCE
  ====================== */
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await api.get("/attendance/view-attendance", {
          params: { classId, date, session },
        });

        console.log(res);
        

        setRecords(res.data.records || []);
        setIsLocked(res.data.locked || false);

        console.log(res.data);
      
      } catch (error) {
        toast.error("Failed to load attendance");
        navigate(-1);
      } finally {
        setLoading(false);
      }
    };

    fetchAttendance();
  }, [classId, date, session, navigate]);

  /* ======================
     UPDATE STATUS
  ====================== */
  const updateStatus = (id, status) => {
    if (isLocked) return;
    setRecords((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status } : r))
    );
  };

  /* ======================
     SAVE CHANGES
  ====================== */
  const handleSave = async () => {
    if (isLocked) {
      toast.error("Attendance is locked 🔒");
      return;
    }

    try {
      setSaving(true);

      await Promise.all(
        records.map((r) =>
          api.put(`/attendance/edit/${r._id}`, {
            attendanceStatus: r.status,
          })
        )
      );

      toast.success("Attendance updated successfully ✅");
      navigate(-1);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update attendance"
      );
    } finally {
      setSaving(false);
    }
  };

  /* ======================
     LOADING
  ====================== */
  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-gray-50">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-14 h-14 border-4 border-purple-200/30 border-t-purple-500 rounded-full"
          />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 text-gray-900 p-6">
        <div className="max-w-6xl mx-auto">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={18} />
              Back
            </button>

            {isLocked && (
              <div className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 rounded-xl">
                <Lock size={16} />
                Attendance Locked
              </div>
            )}
          </div>

          {/* TITLE */}
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-black mb-6"
          >
            Edit Attendance
          </motion.h1>

          {/* RECORDS */}
          <div className="space-y-4">
            <AnimatePresence>
              {records.map((r) => (
                <motion.div
                  key={r._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-white/80 border border-gray-200 rounded-2xl p-5 flex justify-between items-center shadow-sm"
                >
                  <div>
                    <h4 className="font-semibold">{r.studentName}</h4>
                    <p className="text-xs text-gray-600">
                      Roll No: {r.rollNumber}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    {STATUS_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      const active = r.status === opt.key;

                      return (
                        <button
                          key={opt.key}
                          disabled={isLocked}
                          onClick={() => updateStatus(r._id, opt.key)}
                          className={`px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold transition
                            ${
                              active
                                ? `bg-${opt.color}-100 text-${opt.color}-600`
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }
                            ${isLocked && "opacity-50 cursor-not-allowed"}
                          `}
                        >
                          <Icon size={16} />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* SAVE BUTTON */}
          <div className="mt-10 flex justify-end">
            <button
              onClick={handleSave}
              disabled={isLocked || saving}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 px-8 py-3 rounded-xl flex items-center gap-2 font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-white"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}