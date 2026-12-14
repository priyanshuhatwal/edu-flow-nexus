import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  BookOpen,
  Palette,
  FileText,
  Edit,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const ViewSchedule = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [schedule, setSchedule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/schedules/${id}`);
        setSchedule(res.data?.data || res.data || null);
      } catch (err) {
        console.error(err);
        const msg = err.response?.data?.message || "Failed to load schedule details";
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSchedule();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this schedule?")) return;

    const toastId = toast.loading("Deleting...");

    try {
      await api.delete(`/schedules/${id}`);
      toast.success("Schedule deleted successfully", { id: toastId });
      navigate("/admin/schedule");
    } catch (err) {
      toast.error("Failed to delete schedule", { id: toastId });
    }
  };

  const getColorClass = (category = "blue") => {
    const map = {
      blue: "from-blue-500 to-blue-700",
      emerald: "from-emerald-500 to-emerald-700",
      violet: "from-violet-500 to-violet-700",
      amber: "from-amber-500 to-amber-700",
      rose: "from-rose-500 to-rose-700",
      orange: "from-orange-500 to-orange-700",
    };
    return map[category] || "from-indigo-500 to-indigo-700";
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-violet-600 mx-auto" />
            <p className="mt-4 text-slate-600">Loading schedule details...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (error || !schedule) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md text-center">
            <AlertCircle className="h-16 w-16 text-rose-500 mx-auto" />
            <h2 className="mt-6 text-2xl font-semibold text-slate-800">Something went wrong</h2>
            <p className="mt-3 text-slate-600">{error || "Schedule not found"}</p>
            <button
              onClick={() => navigate("/admin/schedule")}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-white hover:bg-violet-700 transition"
            >
              <ArrowLeft size={18} />
              Back to Timetable
            </button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const {
    teacherId,
    subject,
    room,
    dayOfWeek,
    startTime,
    endTime,
    colorCategory,
    notes,
  } = schedule;

  const gradient = getColorClass(colorCategory);

  return (
    <AppLayout>
      <Toaster position="top-right" richColors />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-16">
        <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">

          {/* Header Bar */}
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="rounded-full bg-white p-3 shadow hover:bg-slate-50 transition"
              >
                <ArrowLeft className="h-6 w-6 text-slate-700" />
              </button>
              <h1 className="text-3xl font-bold text-slate-900">Class Details</h1>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/admin/schedule/edit/${id}`)}
                className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-medium hover:bg-slate-50 transition"
              >
                <Edit size={18} />
                Edit
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-2 rounded-xl bg-rose-600 px-6 py-2.5 font-medium text-white hover:bg-rose-700 transition"
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>

          {/* Main Card - Hero Style */}
          <div className={`rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br ${gradient} text-white`}>
            <div className="p-8 md:p-12 lg:p-16">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
                {/* Left - Main Info */}
                <div className="space-y-6">
                  <div>
                    <div className="text-sm font-medium uppercase tracking-wider opacity-80">
                      {dayOfWeek}
                    </div>
                    <div className="mt-1 text-5xl md:text-6xl font-bold tabular-nums">
                      {startTime} – {endTime}
                    </div>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                    {subject || "Unnamed Class"}
                  </h2>

                  {teacherId && (
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/25 backdrop-blur-md">
                        <User size={24} />
                      </div>
                      <div>
                        <div className="text-xl font-semibold">{teacherId.name}</div>
                        <div className="text-sm opacity-90">
                          {teacherId.details?.subject || "Teacher"}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right - Room & Status */}
                <div className="flex flex-col items-start md:items-end gap-6">
                  <div className="text-right">
                    <div className="text-sm uppercase tracking-wider opacity-80">Room</div>
                    <div className="mt-1 text-4xl md:text-5xl font-bold font-mono tracking-tight">
                      {room || "—"}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full bg-white/25 px-5 py-2 backdrop-blur-md">
                    <CheckCircle2 size={18} />
                    <span className="font-medium">Confirmed</span>
                  </div>
                </div>
              </div>

              {/* Notes section */}
              {notes && (
                <div className="mt-12 pt-8 border-t border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <FileText size={20} />
                    <h3 className="text-lg font-semibold">Additional Notes</h3>
                  </div>
                  <p className="text-base leading-relaxed opacity-95 whitespace-pre-line">
                    {notes}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Extra Info Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <Palette size={22} className="text-violet-600" />
                <h3 className="text-xl font-semibold text-slate-800">Display Color</h3>
              </div>
              <div className="flex items-center gap-4">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${gradient} shadow-md`} />
                <div>
                  <div className="font-medium capitalize">{colorCategory || "Default"}</div>
                  <div className="text-sm text-slate-500">Used in calendar & timetable view</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <BookOpen size={22} className="text-violet-600" />
                <h3 className="text-xl font-semibold text-slate-800">Class Information</h3>
              </div>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-600">Duration</dt>
                  <dd className="font-medium">
                    {(() => {
                      const start = new Date(`1970-01-01T${startTime}`);
                      const end = new Date(`1970-01-01T${endTime}`);
                      const diff = (end - start) / 60000;
                      return diff > 0 ? `${Math.floor(diff / 60)}h ${diff % 60}m` : "—";
                    })()}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-600">Created</dt>
                  <dd className="font-medium">
                    {new Date(schedule.createdAt || Date.now()).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigate("/admin/schedule")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3.5 font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              <ArrowLeft size={18} />
              Back to All Schedules
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default ViewSchedule;