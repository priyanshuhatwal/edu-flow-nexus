import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";
import {
  ArrowLeft,
  Save,
  Clock,
  User,
  Palette,
  MapPin,
  BookOpen,
  FileText,
  CalendarDays,
  AlertCircle,
  Loader2,
  CheckCircle2,
} from "lucide-react";

const EditSchedule = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState({
    teacherId: "",
    subject: "",
    room: "",
    dayOfWeek: "Monday",
    startTime: "",
    endTime: "",
    colorCategory: "blue",
    notes: "",
  });

  const colorOptions = [
    { value: "blue", label: "Blue", bgClass: "bg-blue-600", ring: "ring-blue-300" },
    { value: "emerald", label: "Emerald", bgClass: "bg-emerald-600", ring: "ring-emerald-300" },
    { value: "violet", label: "Violet", bgClass: "bg-violet-600", ring: "ring-violet-300" },
    { value: "amber", label: "Amber", bgClass: "bg-amber-600", ring: "ring-amber-300" },
    { value: "rose", label: "Rose", bgClass: "bg-rose-600", ring: "ring-rose-300" },
    { value: "orange", label: "Orange", bgClass: "bg-orange-600", ring: "ring-orange-300" },
  ];

  // Fetch teachers + current schedule
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch teachers
        const teachersRes = await api.get("/users/teachers");
        const teachersData = teachersRes.data?.data || teachersRes.data?.teachers || [];
        setTeachers(Array.isArray(teachersData) ? teachersData : []);

        // Fetch current schedule
        const scheduleRes = await api.get(`/schedules/${id}`);
        const schedule = scheduleRes.data?.data || scheduleRes.data;

        if (schedule) {
          setFormData({
            teacherId: schedule.teacherId?._id || "",
            subject: schedule.subject || "",
            room: schedule.room || "",
            dayOfWeek: schedule.dayOfWeek || "Monday",
            startTime: schedule.startTime || "",
            endTime: schedule.endTime || "",
            colorCategory: schedule.colorCategory || "blue",
            notes: schedule.notes || "",
          });
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  const selectedTeacher = teachers.find((t) => t._id === formData.teacherId);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "teacherId") {
      const teacher = teachers.find((t) => t._id === value);
      setFormData((prev) => ({
        ...prev,
        teacherId: value,
        subject: teacher?.details?.subject || prev.subject,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const getDuration = () => {
    if (!formData.startTime || !formData.endTime) return "";
    const start = new Date(`1970-01-01T${formData.startTime}`);
    const end = new Date(`1970-01-01T${formData.endTime}`);
    const diff = end - start;
    if (diff <= 0) return "";
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return `${h ? `${h}h ` : ""}${m ? `${m}m` : ""}`.trim();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.teacherId || !formData.room) {
      toast.error("Teacher and Room are required");
      return;
    }
    if (!formData.startTime || !formData.endTime || formData.startTime >= formData.endTime) {
      toast.error("Valid time range is required");
      return;
    }

    setSaving(true);
    const toastId = toast.loading("Updating schedule...");

    try {
      const res = await api.put(`/schedules/${id}`, formData);
      if (res.status === 200) {
        toast.success("Schedule updated successfully!", { id: toastId });
        setTimeout(() => navigate("/admin/schedule"), 1200);
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to update schedule",
        { id: toastId }
      );
    } finally {
      setSaving(false);
    }
  };

  const currentColor = colorOptions.find((c) => c.value === formData.colorCategory) || colorOptions[0];

  if (loading) {
    return (
      <AppLayout>
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-12 w-12 animate-spin text-violet-600 mx-auto" />
            <p className="mt-4 text-slate-600">Loading schedule...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Toaster position="top-right" richColors />

      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white p-4 md:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="rounded-full bg-white p-3 shadow-sm hover:bg-slate-50 transition"
              >
                <ArrowLeft size={24} className="text-slate-700" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Edit Class</h1>
                <p className="mt-1.5 text-slate-600">Update details • see live preview</p>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={saving}
              className="flex items-center justify-center gap-3 rounded-xl bg-violet-600 px-8 py-3.5 font-semibold text-white shadow-lg hover:bg-violet-700 disabled:opacity-60 transition-all active:scale-95"
            >
              <Save size={20} />
              {saving ? "Saving..." : "Update Schedule"}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10">

            {/* LEFT - Form */}
            <div className="lg:col-span-7 space-y-7">
              <div className="rounded-3xl border bg-white p-7 shadow-sm lg:p-9">
                <div className="mb-7 flex items-center gap-3">
                  <BookOpen className="text-violet-500" size={22} />
                  <h2 className="text-xl font-semibold text-slate-800">Class Details</h2>
                </div>

                {/* Teacher */}
                <div className="mb-7">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Teacher *</label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <select
                      name="teacherId"
                      value={formData.teacherId}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-12 py-4 text-base focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none"
                    >
                      <option value="">Select teacher</option>
                      {teachers.map((t) => (
                        <option key={t._id} value={t._id}>
                          {t.name} {t.details?.subject ? ` • ${t.details.subject}` : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div className="mb-7">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    readOnly
                    className="w-full rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 text-slate-600 cursor-not-allowed"
                    placeholder="Auto-filled from teacher"
                  />
                </div>

                {/* Room */}
                <div className="mb-7">
                  <label className="mb-2 block text-sm font-medium text-slate-700">Room / Location *</label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="room"
                      value={formData.room}
                      onChange={handleChange}
                      placeholder="Room 204, Lab 3B, etc."
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 pl-12 pr-5 py-4 focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Notes / Instructions</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Special requirements, materials, student instructions..."
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4 focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none resize-y min-h-[120px]"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT - Timing + Color + Preview */}
            <div className="lg:col-span-5 space-y-7">

              {/* Timing */}
              <div className="rounded-3xl border bg-white p-7 shadow-sm">
                <div className="mb-7 flex items-center gap-3">
                  <Clock className="text-violet-500" size={22} />
                  <h2 className="text-xl font-semibold text-slate-800">Timing</h2>
                </div>

                <div className="space-y-7">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Day</label>
                    <select
                      name="dayOfWeek"
                      value={formData.dayOfWeek}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4 focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none"
                    >
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Time Slot</label>
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <input
                          type="time"
                          name="startTime"
                          value={formData.startTime}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4 focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none"
                        />
                        <p className="mt-2 text-xs text-slate-500">Start</p>
                      </div>
                      <div>
                        <input
                          type="time"
                          name="endTime"
                          value={formData.endTime}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-5 py-4 focus:border-violet-400 focus:ring-2 focus:ring-violet-200/50 transition-all outline-none"
                        />
                        <p className="mt-2 text-xs text-slate-500">End</p>
                      </div>
                    </div>

                    {getDuration() && (
                      <div className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-5 py-2.5 text-sm font-medium text-emerald-700 shadow-sm">
                        <CheckCircle2 size={18} />
                        Duration: {getDuration()}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Color Picker */}
              <div className="rounded-3xl border bg-white p-7 shadow-sm">
                <div className="mb-7 flex items-center gap-3">
                  <Palette className="text-violet-500" size={22} />
                  <h2 className="text-xl font-semibold text-slate-800">Theme Color</h2>
                </div>

                <div className="flex flex-wrap gap-4">
                  {colorOptions.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, colorCategory: c.value }))}
                      className={`h-14 w-14 rounded-2xl ${c.bgClass} transition-all duration-300 shadow-md hover:scale-110 hover:shadow-xl ${
                        formData.colorCategory === c.value
                          ? `ring-4 ring-offset-4 ${c.ring} scale-110 shadow-2xl`
                          : ""
                      }`}
                      title={c.label}
                    />
                  ))}
                </div>

                <div className="mt-5 text-center">
                  <span className="inline-block rounded-full bg-slate-100 px-5 py-1.5 text-sm font-medium text-slate-700">
                    {currentColor.label}
                  </span>
                </div>
              </div>

              {/* Live Preview */}
              <div className="rounded-3xl border bg-white p-7 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-800">Live Preview</h3>
                  <span className="rounded-full bg-slate-100 px-4 py-1 text-xs font-medium text-slate-600">
                    Calendar Card
                  </span>
                </div>

                <div
                  className={`overflow-hidden rounded-3xl p-8 text-white shadow-2xl transition-all ${currentColor.bgClass} bg-gradient-to-br from-black/10 to-transparent`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider opacity-80">
                        {formData.dayOfWeek}
                      </div>
                      <div className="mt-1 text-4xl font-bold tabular-nums">
                        {formData.startTime || "--:--"} – {formData.endTime || "--:--"}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xs opacity-80">ROOM</div>
                      <div className="mt-1 font-mono text-3xl font-bold">
                        {formData.room || "——"}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h4 className="text-2xl font-semibold leading-tight">
                      {formData.subject || "Class Name"}
                    </h4>

                    {selectedTeacher && (
                      <div className="mt-6 flex items-center gap-4">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/25 backdrop-blur-sm">
                          <User size={20} />
                        </div>
                        <div>
                          <div className="font-medium">{selectedTeacher.name}</div>
                          <div className="text-sm opacity-80">Teacher</div>
                        </div>
                      </div>
                    )}
                  </div>

                  {formData.notes && (
                    <div className="mt-8 border-t border-white/20 pt-6 text-sm leading-relaxed opacity-90">
                      {formData.notes}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default EditSchedule;