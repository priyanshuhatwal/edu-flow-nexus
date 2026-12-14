import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Clock,
  BookOpen,
  MapPin,
  Users,
  Sun,
  Hash,
  CalendarDays,
  MoreVertical,
  Activity,
  FileText,
  Mail,
  BellRing,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const MyClass = () => {
  const [teacherInfo, setTeacherInfo] = useState(null);
  const [assignedClass, setAssignedClass] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  // Fetching Data
  useEffect(() => {
    const fetchTeachersClass = async () => {
      try {
        const res = await api.get("/dashboard/teacher/stats");
        const data = res.data?.data;
        if (data) {
          setTeacherInfo(data);
          setAssignedClass(data.findTeacherClass);
        }
      } catch (error) {
        console.error("Failed to fetch teacher stats:", error);
        // Fallback mockup data for UI demonstration purposes if API fails
        setTeacherInfo({
          name: "Priyanshu Hatwal",
          expertise: "Computer Science",
          employeeId: "EMP-2026-CS",
          experienceYears: 4,
          qualification: "B.Tech & M.Tech (CS)",
          subject: "Full-Stack Dev (MERN)",
          joiningDate: new Date("2022-04-10").toISOString(),
          email: "priyanshu@primecore.edu",
        });
        setAssignedClass({
          _id: "class_101",
          name: "B.Tech Final Year",
          section: "Alpha",
          medium: "English",
          totalSeats: 60,
          shift: "Morning",
          floor: "3rd Floor, Tech Block",
          classCode: "CS-401A",
        });
      } finally {
        setTimeout(() => setLoading(false), 1200); // Slight delay to show skeleton
      }
    };
    fetchTeachersClass();
  }, []);

  // Framer Motion Configurations
  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.1 },
    },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 },
    },
  };

  const tabVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: 20, transition: { duration: 0.2 } },
  };

  // Tab Definitions
  const tabs = [
    { id: "overview", label: "Overview", icon: <Layers size={16} /> },
    { id: "schedule", label: "My Schedule", icon: <CalendarDays size={16} /> },
    { id: "analytics", label: "Analytics", icon: <Activity size={16} /> },
    { id: "resources", label: "Resources", icon: <FileText size={16} /> },
  ];

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans pb-24 relative selection:bg-indigo-100 selection:text-indigo-900">
        {/* Soft Light Background Elements */}
        <div className="absolute top-0 left-0 w-full h-[40vh] bg-gradient-to-b from-indigo-50/80 via-white to-[#f8fafc] -z-10" />
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[100px] pointer-events-none -z-10" />

        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">
          {/* Top Header Section */}
          <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/60 pb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold text-slate-600 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Academic Workspace
                </span>
                <span className="text-sm font-medium text-slate-500">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                Teacher <span className="text-indigo-600">Portal</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <button className="p-3 bg-white rounded-xl border border-slate-200 shadow-sm text-slate-500 hover:text-indigo-600 hover:border-indigo-200 transition-all active:scale-95 relative">
                <BellRing size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <button className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl font-semibold shadow-md hover:bg-slate-800 transition-all active:scale-95">
                <Mail size={18} /> Contact Admin
              </button>
            </motion.div>
          </header>

          {loading ? (
            <SkeletonLoader />
          ) : (
            <motion.div
              variants={pageVariants}
              initial="initial"
              animate="animate"
              className="grid grid-cols-1 xl:grid-cols-12 gap-8"
            >
              {/* LEFT SIDEBAR: TEACHER PROFILE */}
              <motion.div
                variants={itemVariants}
                className="xl:col-span-3 flex flex-col gap-6"
              >
                {/* Main Profile Card */}
                <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-200/80 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-indigo-500 to-blue-500" />

                  <div className="relative mt-8 flex flex-col items-center text-center">
                    <div className="w-24 h-24 bg-white rounded-2xl p-1 shadow-md mb-4 rotate-3 group-hover:rotate-0 transition-transform duration-300">
                      <div className="w-full h-full bg-slate-100 rounded-xl flex items-center justify-center text-3xl font-black text-indigo-600 border border-slate-100">
                        {teacherInfo?.name?.charAt(0) ||
                          teacherInfo?.expertise?.charAt(0) ||
                          "T"}
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 mb-1">
                      {teacherInfo?.name || "Faculty Member"}
                    </h2>
                    <p className="text-indigo-600 text-sm font-bold bg-indigo-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
                      <ShieldCheck size={14} />{" "}
                      {teacherInfo?.expertise || "General"} Dept.
                    </p>
                  </div>

                  <div className="mt-8 space-y-1">
                    <ProfileListItem
                      icon={<Hash />}
                      label="Employee ID"
                      value={teacherInfo?.employeeId}
                    />
                    <ProfileListItem
                      icon={<Briefcase />}
                      label="Experience"
                      value={`${teacherInfo?.experienceYears} Years`}
                    />
                    <ProfileListItem
                      icon={<GraduationCap />}
                      label="Education"
                      value={teacherInfo?.qualification}
                    />
                    <ProfileListItem
                      icon={<BookOpen />}
                      label="Subject"
                      value={teacherInfo?.subject}
                    />
                    <ProfileListItem
                      icon={<Clock />}
                      label="Joined"
                      value={
                        teacherInfo?.joiningDate
                          ? new Date(
                              teacherInfo.joiningDate,
                            ).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "N/A"
                      }
                    />
                  </div>
                </div>

                {/* Quick Stats Mini Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-2">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-2xl font-black text-slate-800">
                      98%
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Attendance
                    </span>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-2">
                      <TrendingUp size={20} />
                    </div>
                    <span className="text-2xl font-black text-slate-800">
                      4.8
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Rating
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* RIGHT CONTENT AREA: TABS & ASSIGNED CLASS */}
              <motion.div
                variants={itemVariants}
                className="xl:col-span-9 flex flex-col"
              >
                {/* Custom Tab Navigation */}
                <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-sm mb-6 inline-flex overflow-x-auto w-full md:w-max no-scrollbar">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                        activeTab === tab.id
                          ? "bg-slate-900 text-white shadow-md"
                          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content Area */}
                <div className="flex-1 relative">
                  <AnimatePresence mode="wait">
                    {/* OVERVIEW TAB */}
                    {activeTab === "overview" && (
                      <motion.div
                        key="overview"
                        variants={tabVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="h-full"
                      >
                        {assignedClass ? (
                          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-slate-200/40 border border-slate-100 relative overflow-hidden flex flex-col h-full">
                            {/* Decorative Graphic in Card */}
                            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-50 via-white to-transparent rounded-bl-full -z-10" />
                            <div className="absolute -right-20 -top-20 text-slate-50/50 pointer-events-none">
                              <Layers size={400} strokeWidth={0.5} />
                            </div>

                            <div className="flex flex-wrap justify-between items-start gap-6 mb-12 relative z-10">
                              <div>
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full mb-6">
                                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                                  <span className="text-xs font-bold text-indigo-700 uppercase tracking-widest">
                                    Primary Assignment
                                  </span>
                                </div>
                                <h2 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-none mb-4">
                                  {assignedClass.name}
                                </h2>
                                <div className="flex items-center gap-4 text-slate-500 font-medium text-lg">
                                  <span className="bg-slate-100 px-3 py-1 rounded-lg text-slate-700 font-bold">
                                    Section {assignedClass.section}
                                  </span>
                                  <span>•</span>
                                  <span>{assignedClass.medium} Medium</span>
                                </div>
                              </div>

                              {/* Quick Action Menu */}
                              <button className="w-12 h-12 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors">
                                <MoreVertical size={24} />
                              </button>
                            </div>

                            {/* Clean Bento Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 relative z-10">
                              <LightStatBox
                                icon={<Users />}
                                label="Total Seats"
                                value={assignedClass.totalSeats}
                                color="text-blue-600"
                                bg="bg-blue-50"
                              />
                              <LightStatBox
                                icon={<Sun />}
                                label="Shift Timing"
                                value={assignedClass.shift}
                                color="text-amber-600"
                                bg="bg-amber-50"
                              />
                              <LightStatBox
                                icon={<MapPin />}
                                label="Floor Level"
                                value={assignedClass.floor}
                                color="text-emerald-600"
                                bg="bg-emerald-50"
                              />
                              <LightStatBox
                                icon={<Hash />}
                                label="Room Code"
                                value={assignedClass.classCode}
                                color="text-indigo-600"
                                bg="bg-indigo-50"
                              />
                            </div>

                            {/* CTA Button */}
                            <div className="mt-auto relative z-10">
                              <button
                                onClick={() =>
                                  navigate(
                                    `/teacher/class-room/${assignedClass._id}`,
                                  )
                                }
                                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-4 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/30 transition-all active:scale-95 overflow-hidden"
                              >
                                <span className="relative z-10 flex items-center gap-3">
                                  Launch Digital Classroom{" "}
                                  <ArrowUpRight
                                    size={22}
                                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                                  />
                                </span>
                                {/* Button Shine Effect */}
                                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <EmptyState />
                        )}
                      </motion.div>
                    )}

                    {/* SCHEDULE TAB (Mockup UI) */}
                    {activeTab === "schedule" && (
                      <motion.div
                        key="schedule"
                        variants={tabVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200/80">
                          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <CalendarDays className="text-indigo-600" /> Today's
                            Timeline
                          </h3>
                          <div className="space-y-6">
                            <TimelineItem
                              time="09:00 AM"
                              title="Morning Assembly & Attendance"
                              type="admin"
                            />
                            <TimelineItem
                              time="10:00 AM"
                              title={`${assignedClass?.name || "Assigned Class"} - Main Lecture`}
                              type="class"
                              active
                            />
                            <TimelineItem
                              time="12:30 PM"
                              title="Lunch Break"
                              type="break"
                            />
                            <TimelineItem
                              time="01:30 PM"
                              title="Doubt Clearing Session"
                              type="class"
                            />
                            <TimelineItem
                              time="03:00 PM"
                              title="Staff Meeting"
                              type="admin"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* ANALYTICS TAB (Mockup UI) */}
                    {activeTab === "analytics" && (
                      <motion.div
                        key="analytics"
                        variants={tabVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200/80">
                          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Activity className="text-blue-600" /> Class
                            Performance Analytics
                          </h3>
                          <div className="h-64 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50 text-slate-400">
                            <Activity
                              size={48}
                              className="mb-4 text-slate-300"
                            />
                            <p className="font-medium">
                              Performance charts will generate after first
                              assessment.
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* RESOURCES TAB (Mockup UI) */}
                    {activeTab === "resources" && (
                      <motion.div
                        key="resources"
                        variants={tabVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                      >
                        <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-200/80">
                          <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                              <FileText className="text-emerald-600" /> Study
                              Materials
                            </h3>
                            <button className="text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors">
                              + Upload New
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <ResourceCard
                              title="Chapter 1: Syllabus Overview"
                              date="Apr 10, 2026"
                              type="PDF"
                            />
                            <ResourceCard
                              title="Previous Year Question Bank"
                              date="Apr 08, 2026"
                              type="DOCX"
                            />
                            <ResourceCard
                              title="Assignment Guidelines"
                              date="Apr 05, 2026"
                              type="PDF"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Global CSS for minor animations */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </AppLayout>
  );
};

// ==========================================
// HELPER COMPONENTS
// ==========================================

const ProfileListItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-4 py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-2 rounded-lg transition-colors">
    <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center flex-shrink-0">
      {React.cloneElement(icon, { size: 16 })}
    </div>
    <div className="overflow-hidden">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
        {label}
      </p>
      <p className="text-sm font-bold text-slate-700 truncate">
        {value || "N/A"}
      </p>
    </div>
  </div>
);

const LightStatBox = ({ icon, label, value, color, bg }) => (
  <div className="bg-white border border-slate-200 hover:border-indigo-200 transition-colors p-5 rounded-2xl shadow-sm hover:shadow-md flex flex-col gap-4">
    <div
      className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center`}
    >
      {React.cloneElement(icon, { size: 24, strokeWidth: 2.5 })}
    </div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className="text-2xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

const TimelineItem = ({ time, title, type, active }) => {
  const colors = {
    class: "bg-indigo-500 ring-indigo-100 text-indigo-900 border-indigo-200",
    admin: "bg-slate-400 ring-slate-100 text-slate-700 border-slate-200",
    break: "bg-amber-400 ring-amber-50 text-amber-800 border-amber-200",
  };

  return (
    <div className="flex gap-4 relative">
      <div className="flex flex-col items-center">
        <div
          className={`w-4 h-4 rounded-full ring-4 z-10 ${colors[type].split(" ")[0]} ${colors[type].split(" ")[1]}`}
        />
        <div className="w-0.5 h-full bg-slate-100 absolute top-4 left-2 -ml-[1px]" />
      </div>
      <div className={`pb-8 ${active ? "opacity-100" : "opacity-60"}`}>
        <p className="text-xs font-bold text-slate-400 mb-1">{time}</p>
        <div
          className={`px-4 py-3 rounded-xl border ${active ? "bg-indigo-50 border-indigo-100 shadow-sm" : "bg-white border-slate-100"}`}
        >
          <p
            className={`font-bold ${active ? "text-indigo-900" : "text-slate-700"}`}
          >
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};

const ResourceCard = ({ title, date, type }) => (
  <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl hover:shadow-md transition-shadow bg-white cursor-pointer group">
    <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
      <FileText size={24} />
    </div>
    <div>
      <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">
        {title}
      </h4>
      <p className="text-xs font-medium text-slate-400 mt-1">
        {type} • Added {date}
      </p>
    </div>
  </div>
);

const EmptyState = () => (
  <div className="h-full bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center min-h-[500px]">
    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
      <Layers className="text-slate-300 w-12 h-12" />
    </div>
    <h3 className="text-2xl font-bold text-slate-800 mb-2">
      No Classroom Assigned
    </h3>
    <p className="text-slate-500 font-medium max-w-md mb-8">
      Your faculty profile is active, but a primary classroom hasn't been linked
      for the current term yet.
    </p>
    <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
      Request Assignment
    </button>
  </div>
);

const SkeletonLoader = () => (
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 animate-pulse">
    <div className="xl:col-span-3 bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 h-[600px]">
      <div className="w-full h-24 bg-slate-100 rounded-xl mb-12" />
      <div className="w-24 h-24 bg-slate-200 rounded-2xl mx-auto -mt-20 mb-4 border-4 border-white" />
      <div className="w-3/4 h-6 bg-slate-100 rounded-full mx-auto mb-2" />
      <div className="w-1/2 h-4 bg-slate-100 rounded-full mx-auto mb-10" />
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-4 items-center">
            <div className="w-10 h-10 bg-slate-100 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="w-1/3 h-3 bg-slate-100 rounded" />
              <div className="w-2/3 h-4 bg-slate-100 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="xl:col-span-9 space-y-6">
      <div className="w-full max-w-md h-14 bg-white rounded-2xl border border-slate-100" />
      <div className="w-full h-[500px] bg-white rounded-[2.5rem] border border-slate-100 p-10 flex flex-col justify-between">
        <div>
          <div className="w-32 h-8 bg-slate-100 rounded-full mb-6" />
          <div className="w-2/3 h-16 bg-slate-100 rounded-2xl mb-4" />
          <div className="w-1/3 h-6 bg-slate-100 rounded-lg" />
        </div>
        <div className="grid grid-cols-4 gap-4 mt-12">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-slate-50 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default MyClass;
