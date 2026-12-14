import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Activity, 
  Cpu, 
  Database, 
  HardDrive, 
  Server, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";

const HealthDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchHealth = async () => {
    setRefreshing(true);
    try {
      const res = await api.get("/health"); // Adjust path to your route
      setData(res.data.health);
    } catch (error) {
      console.error("Health Check Failed", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchHealth();
  }, []);

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FDFDFF]">
      <Activity className="animate-pulse text-indigo-600" size={48} />
    </div>
  );

  const isDbUp = data?.database === "OK";

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#FDFDFF] px-6 py-12 lg:px-12 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Health</h1>
            <p className="text-slate-500 mt-2 font-medium">Real-time diagnostics and server vitals</p>
          </div>
          
          <button 
            onClick={fetchHealth}
            disabled={refreshing}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 shadow-sm hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50"
          >
            <RefreshCw size={18} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Syncing..." : "Refresh Vitals"}
          </button>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Status */}
          <StatusCard 
            title="Overall Status" 
            value={data?.status} 
            icon={Activity} 
            color={data?.status === "OK" ? "text-emerald-500" : "text-red-500"}
            bg="bg-emerald-50"
          />
          {/* Response Time */}
          <StatusCard 
            title="Latency" 
            value={data?.responseTime} 
            icon={Server} 
            color="text-blue-500"
            bg="bg-blue-50"
          />
          {/* Database */}
          <StatusCard 
            title="Database" 
            value={data?.database} 
            icon={Database} 
            color={isDbUp ? "text-indigo-500" : "text-red-500"}
            bg="bg-indigo-50"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Memory Vitals */}
          <section className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/20">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-violet-100 text-violet-600 rounded-xl">
                <HardDrive size={20} />
              </div>
              <h2 className="text-xl font-black text-slate-800">Memory Allocation</h2>
            </div>
            
            <div className="space-y-6">
              <MetricBar label="Heap Used" value={data?.memory.heapUsed} total={data?.memory.heapTotal} color="bg-violet-500" />
              <div className="grid grid-cols-2 gap-4 pt-4">
                <MetricItem label="RSS (Total)" value={data?.memory.rss} />
                <MetricItem label="External" value={data?.memory.external} />
              </div>
            </div>
          </section>

          {/* System Specs */}
          <section className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-slate-800 text-indigo-400 rounded-xl">
                <Cpu size={20} />
              </div>
              <h2 className="text-xl font-black">Environment Specs</h2>
            </div>

            <div className="grid grid-cols-2 gap-y-8 gap-x-4">
              <SpecItem label="Platform" value={data?.system.platform} />
              <SpecItem label="CPU Cores" value={data?.system.cpuCores} />
              <SpecItem label="Node Version" value={data?.app.nodeVersion} />
              <SpecItem label="Architecture" value={data?.system.arch} />
              <SpecItem label="Free Mem" value={data?.system.freeMemory} />
              <SpecItem label="Total Mem" value={data?.system.totalMemory} />
            </div>
          </section>

        </div>
      </div>
    </AppLayout>
  );
};

/* ───────── Sub-Components ───────── */

const StatusCard = ({ title, value, icon: Icon, color, bg }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center gap-5 shadow-sm">
    <div className={`p-4 rounded-2xl ${bg} ${color}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
      <h3 className={`text-2xl font-black ${color}`}>{value}</h3>
    </div>
  </div>
);

const MetricBar = ({ label, value, total, color }) => {
  // Parsing "120.5MB" to 120.5
  const valNum = parseFloat(value);
  const totalNum = parseFloat(total);
  const percentage = Math.min((valNum / totalNum) * 100, 100);

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-bold text-slate-600">{label}</span>
        <span className="text-sm font-black text-slate-900">{value} / {total}</span>
      </div>
      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  );
};

const MetricItem = ({ label, value }) => (
  <div className="p-4 bg-slate-50 rounded-2xl">
    <p className="text-[10px] font-black text-slate-400 uppercase">{label}</p>
    <p className="text-lg font-bold text-slate-800">{value}</p>
  </div>
);

const SpecItem = ({ label, value }) => (
  <div>
    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
    <p className="text-base font-bold text-indigo-100">{value}</p>
  </div>
);

export default HealthDashboard;