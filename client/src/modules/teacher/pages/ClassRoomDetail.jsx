import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import {
  Users,
  Video,
  ArrowLeft,
  BookOpen,
  Clock,
  LayoutDashboard,
  FileText,
  UserCheck,
  Zap,
  User
} from "lucide-react";
import { Link } from "react-router-dom"

const ClassRoomDetail = () => {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [classData, setClassData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  

  useEffect(() => {
    const fetchDetails = async () => {
      try {

        const res = await api.get(`/classes/class/${classId}`);
        setClassData(res.data?.findClass || res.data?.data);
        console.log(res);

      } catch (error) {
        console.error("Error fetching class details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [classId]);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-white">
      <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#FAFBFF] flex flex-col lg:flex-row">

        {/* LEFT SIDEBAR: CONTROL PANEL */}
        <aside className="w-full lg:w-80 bg-white border-r border-slate-100 p-8 flex flex-col justify-between">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="mb-10 flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all font-semibold text-sm"
            >
              <ArrowLeft size={18} /> Back to Hub
            </button>

            <div className="mb-10">
              <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Active Session</span>
              <h1 className="text-3xl font-black text-slate-900 mt-1">{classData?.name}</h1>
              <p className="text-slate-400 text-sm font-medium">Section {classData?.section}</p>
            </div>

            <nav className="space-y-2">
              <SidebarLink icon={<LayoutDashboard size={18} />} label="Overview" active />
              <SidebarLink icon={<UserCheck size={18} />} label="Attendance" />
              <SidebarLink icon={<FileText size={18} />} label="Assignments" />
              <Link to="/classStudents"> <SidebarLink icon={<User size={18} />} label="Students" /></Link>
              <SidebarLink icon={<Zap size={18} />} label="Exam Portal" />
            </nav>
          </div>

          {/* LIVE CLASS ACTION */}
          <div className="mt-10">
            <Link to={`/teacher/launch-live-class?classId=${classId}`}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative w-full group overflow-hidden rounded-2xl bg-slate-900 p-4 transition-all shadow-2xl shadow-indigo-200"
              >
                {/* Breathing background glow */}
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600"
                />
                <div className="relative flex flex-col items-center gap-2 text-white py-4">
                  <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
                    <Video size={24} className="fill-white" />
                  </div>
                  <span className="font-bold tracking-tight">Launch Live Class</span>
                  <span className="text-[10px] text-indigo-100 opacity-80 uppercase font-bold tracking-widest">Host Meeting</span>
                </div>
              </motion.button>
            </Link>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 p-6 lg:p-12 overflow-y-auto">
          <div className="max-w-5xl mx-auto">

            {/* TOP STATS STRIP */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              <MiniStat icon={<Users />} label="Capacity" value={classData?.totalSeats} color="blue" />
              <MiniStat icon={<Clock />} label="Shift" value={classData?.shift} color="orange" />
              <MiniStat icon={<BookOpen />} label="Medium" value={classData?.medium || "N/A"} color="indigo" />
              <MiniStat icon={<Zap />} label="Code" value={classData?.classCode} color="purple" />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* RECENT FILES BOX */}
              <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold text-slate-800">Class Documents</h3>
                  <button className="text-indigo-600 text-xs font-bold hover:underline">Upload +</button>
                </div>
                <div className="space-y-4">
                  <FileItem name="Syllabus_Final.pdf" date="12 Oct" size="1.2MB" />
                  <FileItem name="Weekly_Schedule.xlsx" date="15 Oct" size="845KB" />
                  <FileItem name="Lecture_Notes.zip" date="18 Oct" size="12MB" />
                </div>
              </section>

              {/* UPCOMING EVENTS */}
              <section className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-100">
                <h3 className="text-xl font-bold mb-6">Upcoming Events</h3>
                <div className="space-y-6">
                  <EventItem title="Mid-Term Examination" time="Mon, 09:00 AM" />
                  <EventItem title="Parent-Teacher Meet" time="Wed, 02:30 PM" />
                </div>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm text-indigo-100 font-medium">Room Location</p>
                  <p className="text-lg font-bold italic">Floor {classData?.floor || "1"}</p>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </AppLayout>
  );
};

/* --- Sub-components with Premium Styles --- */

const SidebarLink = ({ icon, label, active = false }) => (
  <div className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? "bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100" : "text-slate-400 hover:text-slate-600"
    }`}>
    {icon}
    <span className="text-sm font-bold tracking-tight">{label}</span>
  </div>
);

const MiniStat = ({ icon, label, value, color }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    indigo: "bg-indigo-50 text-indigo-600",
    purple: "bg-purple-50 text-purple-600"
  };
  return (
    <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-3">
      <div className={`p-2 rounded-xl ${colors[color]}`}>{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{label}</p>
        <p className="text-sm font-black text-slate-800">{value}</p>
      </div>
    </div>
  );
};

const FileItem = ({ name, date, size }) => (
  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 hover:bg-white transition-all group">
    <div className="flex items-center gap-3">
      <div className="bg-white p-2 rounded-lg shadow-sm group-hover:text-indigo-600 transition-colors">
        <FileText size={18} />
      </div>
      <span className="text-sm font-bold text-slate-700">{name}</span>
    </div>
    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{date}</span>
  </div>
);

const EventItem = ({ title, time }) => (
  <div className="flex gap-4">
    <div className="h-10 w-1 bg-white/30 rounded-full" />
    <div>
      <p className="font-bold text-sm">{title}</p>
      <p className="text-xs text-indigo-200 font-medium">{time}</p>
    </div>
  </div>
);

export default ClassRoomDetail;