import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  Layout,
  Star,
  ClipboardCheck,
  Plus,
  Sparkles,
  Activity // Added for Health Check icon
} from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";
import { AuthContext } from "../../../context/AuthContext";

/* ───────── Animations ───────── */

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

/* ───────── KPI Card ───────── */

const TeacherKpiCard = ({ title, value, subtext, icon: Icon, gradient }) => (
  <motion.div
    variants={item}
    whileHover={{ y: -5 }}
    className="relative bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/30"
  >
    <div className="flex justify-between items-start mb-6">
      <div
        className={`p-4 rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg`}
      >
        <Icon size={22} />
      </div>
    </div>

    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
      {title}
    </p>

    <h3 className="text-3xl font-black text-slate-900 mt-1 tracking-tight">
      {value || "-"}
    </h3>

    <p className="text-xs text-slate-500 mt-1 font-medium">{subtext}</p>
  </motion.div>
);

/* ───────── Dashboard ───────── */

const TeacherDashboard = () => {
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkingHealth, setCheckingHealth] = useState(false);

  useEffect(() => {
    const fetchTeacherDetails = async () => {
      try {
        const res = await api.get('/dashboard/teacher/stats');
        setStats(res.data?.data);
        console.log(res);
        
      } catch (error) {
        console.error(error.response);
      } finally {
        setLoading(false);
      }
    };

    fetchTeacherDetails();
  }, []);

  const handleHealthCheck = () => {
    setCheckingHealth(true);
    // Simulate a health check delay or API call
    setTimeout(() => {
      setCheckingHealth(false);
      alert("System & Faculty Status: Optimal");
    }, 1500);
  };

  if (loading)
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full"
        />
        <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">
          Loading Faculty Data
        </p>
      </div>
    );

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="min-h-screen bg-[#FDFDFF] px-6 py-8 lg:px-12 lg:py-12 space-y-12"
      >
        {/* ───── Header ───── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <motion.h1
              variants={item}
              className="text-5xl font-black text-slate-900"
            >
              Hello,{" "}
              <span className="text-indigo-600 capitalize">
                {user?.name}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-slate-500 mt-3 text-lg"
            >
              Currently handling{" "}
              <span className="font-bold text-slate-900">
                {stats?.teacherClass?.assignedClass[0].name}-
                {stats?.teacherClass?.assignedClass[0].section}
              </span>{" "}
              — Expertise in {stats?.expertise}.
            </motion.p>
          </div>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            {/* Health Check Button (New) */}
            <Link
              to="/teacher/healthDashboard"
              onClick={handleHealthCheck}
              disabled={checkingHealth}
              className="flex items-center gap-3 px-8 py-5 bg-white border-2 border-slate-100 text-slate-900 rounded-[2rem] font-bold hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50"
            >
              <Activity size={20} className={checkingHealth ? "animate-pulse text-red-500" : "text-emerald-500"} />
              <span>{checkingHealth ? "Checking..." : "Health Check"}</span>
            </Link>

            {/* New Assignment Button */}
            <Link
              to="/teacher/newAssignments"
              className="flex items-center gap-3 px-8 py-5 bg-slate-900 text-white rounded-[2rem] font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
            >
              <Plus size={20} />
              <span>New Assignment</span>
            </Link>
          </motion.div>
        </div>

        {/* ───── KPI Cards ───── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <TeacherKpiCard
            title="Subject"
            value={stats?.subject}
            subtext="Primary Teaching Subject"
            icon={BookOpen}
            gradient="from-blue-500 to-indigo-600"
          />

          <TeacherKpiCard
            title="Assigned Class"
            value={`${stats?.findTeacherClass?.classCode}`}
            subtext="Current Academic Section"
            icon={Layout}
            gradient="from-emerald-400 to-teal-600"
          />

          <TeacherKpiCard
            title="Experience"
            value={`${stats?.experienceYears} yrs`}
            subtext="Professional Experience"
            icon={Star}
            gradient="from-violet-500 to-purple-600"
          />

          <TeacherKpiCard
            title="Qualification"
            value={stats?.qualification}
            subtext="Academic Background"
            icon={ClipboardCheck}
            gradient="from-amber-400 to-orange-500"
          />
        </div>

        {/* ───── Faculty Overview Section ───── */}
        <motion.div
          variants={item}
          className="bg-white rounded-[3rem] p-10 shadow border border-slate-100"
        >
          <h3 className="text-2xl font-black text-slate-900 mb-8">
            Faculty Overview
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div>
              <p className="text-slate-400 uppercase text-xs font-bold">
                Employee ID
              </p>
              <p className="font-bold text-slate-900">
                {stats?.employeeId}
              </p>
            </div>

            <div>
              <p className="text-slate-400 uppercase text-xs font-bold">
                Expertise
              </p>
              <p className="font-bold text-slate-900">
                {stats?.expertise}
              </p>
            </div>

            <div>
              <p className="text-slate-400 uppercase text-xs font-bold">
                Joining Date
              </p>
              <p className="font-bold text-slate-900">
                {stats?.joiningDate ? new Date(stats?.joiningDate).toLocaleDateString() : "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400 uppercase text-xs font-bold">
                Years Since Joining
              </p>
              <p className="font-bold text-slate-900">
                {stats?.yearsSinceJoining} Years
              </p>
            </div>

            <div>
              <p className="text-slate-400 uppercase text-xs font-bold">
                Salary
              </p>
              <p className="font-bold text-slate-900">
                ₹ {stats?.salary}
              </p>
            </div>
          </div>
        </motion.div>

        {/* ───── AI Insight Section ───── */}
        <motion.div
          variants={item}
          className="bg-slate-900 rounded-[3rem] p-10 text-white"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-amber-400" />
            <h3 className="text-2xl font-black">
              AI Faculty Insight
            </h3>
          </div>

          <p className="text-slate-300 text-base leading-relaxed">
            Based on your{" "}
            <span className="text-indigo-300 font-bold">
              {stats?.experienceYears} years
            </span>{" "}
            of experience in{" "}
            <span className="text-indigo-300 font-bold">
              {stats?.subject}
            </span>
            , you are well-positioned to mentor advanced learners in{" "}
            <span className="text-indigo-300 font-bold">
              {stats?.assignedClass}
            </span>
            .
          </p>
        </motion.div>
      </motion.div>
    </AppLayout>
  );
};

export default TeacherDashboard;