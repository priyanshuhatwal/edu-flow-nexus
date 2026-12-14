import React, { useState, useEffect } from "react";
import api from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import {
  LayoutGrid, Layers, Clock, Users,
  ChevronRight, Info, ShieldCheck, Plus
} from "lucide-react";

const AddClass = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [teacher, setTeacher] = useState([])

  const [form, setForm] = useState({
    name: "",
    section: "",
    totalSeats: "",
    floor: "",
    medium: "English",
    classType: "Regular",
    shift: "Morning",
    timing: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });



  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ text: "", type: "" });

    // Payload cleaning to prevent "Cast to Number" errors
    const payload = {
      ...form,
      floor: Number(form.floor),
      totalSeats: Number(form.totalSeats)
    };

    try {
      await api.post("/classes/create-class", payload);
      setMsg({ text: "Infrastructure Instance Created ✔", type: "success" });
      setTimeout(() => navigate("/admin/classes"), 1500);
    } catch (error) {
      setMsg({
        text: error.response?.data?.message || "Protocol validation failed ❌",
        type: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-8 mt-20">

        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">Registry</span>
              <ChevronRight size={12} className="text-slate-300" />
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">New Class</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Setup Architecture</h1>
          </div>
          <button
            form="class-form"
            disabled={loading}
            className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50"
          >
            {loading ? "Initializing..." : <><Plus size={18} /> Deploy Class</>}
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

          {/* LEFT: AUDIT & STATS */}
          <div className="xl:col-span-4 space-y-6">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Live Metrics</h3>
              <div className="space-y-6">
                <MiniStat icon={<Layers />} label="Level Index" val={form.floor ? `Floor ${form.floor}` : "Unset"} color="text-indigo-600" />
                <MiniStat icon={<Clock />} label="Shift Mode" val={form.shift} color="text-amber-600" />
              </div>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <ShieldCheck className="absolute -right-4 -bottom-4 text-white/5" size={150} />
              <h4 className="text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-2">Protocol</h4>
              <p className="text-sm font-medium leading-relaxed opacity-80">
                Ensure floor values are numeric. Total seats must be equal to or greater than the capacity index.
              </p>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="xl:col-span-8">
            <motion.form
              id="class-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-slate-100 rounded-[2.5rem] p-8 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.02)]"
            >
              {msg.text && (
                <div className={`mb-8 p-4 rounded-2xl text-center text-xs font-black uppercase tracking-widest ${msg.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {msg.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <EliteInput label="Institutional Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Grade 10" />
                <EliteInput label="Section Code" name="section" value={form.section} onChange={handleChange} placeholder="e.g. A" />

                <EliteInput label="Total Seats Available" type="number" name="totalSeats" value={form.totalSeats} onChange={handleChange} />

                <EliteInput label="Floor Level (Number)" type="number" name="floor" value={form.floor} onChange={handleChange} placeholder="0" />
                <EliteInput label="Operational Timing" name="timing" value={form.timing} onChange={handleChange} placeholder="08:00 AM - 02:00 PM" />

                <EliteSelect
                  label="Instruction Medium"
                  name="medium"
                  value={form.medium}
                  onChange={handleChange}
                  options={["English", "Hindi", "Bilingual"]}
                />

                <EliteSelect
                  label="Class Environment"
                  name="classType"
                  value={form.classType}
                  onChange={handleChange}
                  options={["Regular", "Smart Class"]}
                />

                <EliteSelect
                  label="Operational Shift"
                  name="shift"
                  value={form.shift}
                  onChange={handleChange}
                  options={["Morning", "Evening"]}
                />


                
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

/* --- REUSABLE COMPONENTS --- */

const EliteInput = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">{label}</label>
    <input
      {...props}
      className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-all"
    />
  </div>
);

const EliteSelect = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-slate-400 uppercase ml-1 tracking-widest">{label}</label>
    <select
      {...props}
      className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 transition-all appearance-none"
    >
      {options.map(op => <option key={op} value={op}>{op}</option>)}
    </select>
  </div>
);

const MiniStat = ({ icon, label, val, color }) => (
  <div className="flex items-center gap-4">
    <div className={`p-3 rounded-2xl bg-slate-50 ${color}`}>{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-lg font-bold text-slate-900">{val}</p>
    </div>
  </div>
);

export default AddClass;