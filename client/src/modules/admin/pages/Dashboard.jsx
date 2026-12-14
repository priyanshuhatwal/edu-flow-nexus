import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../../api/axiosInstance";
import {
  Users, GraduationCap, School, UserPlus, CalendarDays,
  TrendingUp, CheckCircle, Clock, Activity,
  BarChart3, Zap, ChevronRight, Search,
  Bell, Settings, LayoutGrid, ArrowRight
} from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";


const ADMIN_BASE = "/admin";
const withAdmin = (path) => `${ADMIN_BASE}${path}`

// ─── Animation Presets ───────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

// ─── Premium Components ───────────────────────────────────────────────

const ModernStatCard = ({ title, value, icon: Icon, color, trend }) => {
  const colorMap = {
    blue: "from-blue-500 to-indigo-600 shadow-blue-200",
    emerald: "from-emerald-400 to-teal-600 shadow-emerald-200",
    violet: "from-violet-500 to-purple-600 shadow-violet-200",
    amber: "from-amber-400 to-orange-500 shadow-amber-200"
  };

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -10 }}
      className="relative p-1 rounded-[2.5rem] bg-gradient-to-b from-white to-slate-50 border border-white shadow-2xl shadow-slate-200/50 group overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
        <Icon size={120} strokeWidth={1} />
      </div>

      <div className="relative z-10 p-6">
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:rotate-6 transition-transform`}>
          <Icon size={28} />
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</p>
          <div className="flex items-baseline gap-3">
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">
              {value?.toLocaleString() ?? "0"}
            </h3>
            <span className={`text-xs font-bold ${trend > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ─── Main Dashboard ─────────────────────────────────────────────────────

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/dashboard/adminDash/stats");  
        setStats(res.data.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-white gap-4">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-16 h-16 border-[3px] border-slate-100 border-t-indigo-600 rounded-full"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <GraduationCap size={20} className="text-indigo-600" />
        </div>
      </div>
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest animate-pulse">Initializing Terminal</p>
    </div>
  );

  return (
    <AppLayout>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="min-h-screen bg-[#FDFDFF] px-4 py-8 sm:p-8 lg:p-12 space-y-12"
      >
        {/* STATS GRID: RESPONSIVE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ModernStatCard title="Enrollment" value={stats?.totalStudents} icon={Users} color="blue" trend={8.2} />
          <ModernStatCard title="Teachers" value={stats?.totalTeachers} icon={GraduationCap} color="violet" trend={1.4} />
          <ModernStatCard title="Total Classes" value={stats?.totalClasses} icon={School} color="emerald" trend={12} />
          <ModernStatCard title="System Load" value={`${stats?.cpuLoad}%`} icon={Activity} color="amber" trend={-2.1} />
        </div>

        {/* BENTO CONTENT: THE CORE ANALYTICS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* MAIN COLUMN (8 UNITS) */}
          <motion.div variants={fadeInUp} className="lg:col-span-8 space-y-10">

            {/* LARGE ANALYTICS BOARD */}
            <div className="bg-white rounded-[3.5rem] p-8 sm:p-12 border border-slate-100 shadow-[0_40px_80px_rgba(0,0,0,0.03)] relative overflow-hidden">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">Efficiency Metrics</h2>
                  <p className="text-slate-400 font-medium">Real-time attendance & engagement data</p>
                </div>
                <div className="flex bg-slate-50 p-1 rounded-xl">
                  <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-xs font-bold text-slate-900">Today</button>
                  <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600">Weekly</button>
                </div>
              </div>

              <div className="space-y-10">
                <EnhancedMetric label="Student Presence" current={stats?.attendance?.present} total={1200} color="from-blue-500 to-indigo-600" />
                <EnhancedMetric label="Teacher Activity" current={45} total={50} color="from-violet-500 to-purple-600" />
                <EnhancedMetric label="Course Completion" current={720} total={1000} color="from-emerald-400 to-teal-500" />
              </div>
            </div>

            {/* SECONDARY ROW */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-10 bg-indigo-600 rounded-[3rem] text-white relative group cursor-pointer overflow-hidden">
                <motion.div whileHover={{ scale: 1.2 }} className="absolute -bottom-10 -right-10 opacity-20">
                  <Zap size={200} />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Term Reports</h3>
                <p className="text-indigo-100 text-sm mb-8 leading-relaxed">Generated automated analytics for the current spring semester. View individual class progress.</p>
                <div className="flex items-center gap-2 font-black text-[10px] uppercase tracking-widest">
                  <span>Explore Insights</span>
                  <ArrowRight size={14} />
                </div>
              </div>

              <div className="p-10 bg-white border border-slate-100 rounded-[3rem] shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-amber-50 text-amber-500 rounded-2xl"><TrendingUp size={24} /></div>
                  <h3 className="text-xl font-black text-slate-900">Growth Index</h3>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-black text-slate-900">+24.5%</p>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Student Retention Rate</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SIDEBAR COLUMN (4 UNITS) */}
          <motion.div variants={fadeInUp} className="lg:col-span-4 space-y-10">

            {/* QUICK ACTIONS DOCK */}
            <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Management Dock</h3>
              <div className="space-y-4">
                <DockButton path={withAdmin('/addStudent')} title="Add Student" icon={UserPlus} color="bg-blue-50 text-blue-600" />
                <DockButton path={withAdmin('/create-teacher')} title="Add Teacher" icon={GraduationCap} color="bg-violet-50 text-violet-600" />
                <DockButton path={withAdmin('/addClass')} title="New Class" icon={School} color="bg-emerald-50 text-emerald-600" />
                <DockButton path={withAdmin('/addClass')} title="Generate Bill" icon={BarChart3} color="bg-amber-50 text-amber-600" />
              </div>
            </div>

            {/* LIVE ALERTS GLASS PANEL */}
            <div className="bg-slate-900 rounded-[3rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[60px]" />
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Live Feed</h3>
              <div className="space-y-8 relative z-10">
                <FeedItem type="success" msg="Payroll auto-disbursed" time="14:20" />
                <FeedItem type="warning" msg="Classroom 102 offline" time="12:05" />
                <FeedItem type="info" msg="New curriculum draft" time="09:15" />
              </div>
            </div>

          </motion.div>
        </div>
      </motion.div>
    </AppLayout>
  );
};

// ─── Support Components ────────────────────────────────────────────────

const DockButton = ({ path, title, icon: Icon, color }) => (
  <Link
    to={path}
    className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 transition-all group"
  >
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={18} />
      </div>
      <span className="text-sm font-bold text-slate-800">{title}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-900 transition-transform" />
  </Link>
);

const EnhancedMetric = ({ label, current, total, color }) => {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <h4 className="font-black text-slate-900 uppercase text-[10px] tracking-widest">{label}</h4>
          <p className="text-2xl font-black text-slate-900 tracking-tight">{current?.toLocaleString()} <span className="text-slate-300 text-lg">/ {total}</span></p>
        </div>
        <div className="text-right">
          <p className="text-xl font-black text-indigo-600 italic">{pct}%</p>
        </div>
      </div>
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.5, ease: "circOut" }}
          className={`h-full bg-gradient-to-r ${color} rounded-full`}
        />
      </div>
    </div>
  );
};

const FeedItem = ({ type, msg, time }) => {
  const dotColor = type === 'success' ? 'bg-emerald-500' : type === 'warning' ? 'bg-rose-500' : 'bg-blue-500';
  return (
    <div className="flex items-start gap-4">
      <div className={`w-2 h-2 rounded-full mt-1.5 ${dotColor}`} />
      <div className="flex-1">
        <p className="text-sm font-bold text-slate-100">{msg}</p>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mt-1">{time} — SYNCED</p>
      </div>
    </div>
  );
};

export default Dashboard;