import React, { useState, useEffect } from "react";
import api from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import { 
  UserPlus, ShieldCheck, Info, Contact, School, 
  Fingerprint, Save 
} from "lucide-react";

export default function AddStudent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [classData, setClassData] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    dob: "",                 // ✅ DOB
    admissionNumber: "",
    rollNumber: "",
    section: "",
    classId: "",
    guardianName: "",
    guardianContact: "",
    address: "",             // ✅ ADDRESS
  });

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get("/classes/all-classes");
        setClassData(res.data?.findAllClass || []);
      } catch (error) {
        console.error("Class load failed", error);
      }
    };
    fetchClasses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/admin/create-student", form);
      setMsg({ text: "Profile Synchronized Successfully", type: "success" });
      setTimeout(() => navigate("/admin/students"), 1500);
    } catch (error) {
      setMsg({
        text: error.response?.data?.message || "Protocol Error",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-[1600px] mx-auto p-6 lg:p-10 space-y-8 bg-[#FBFDFF] min-h-screen">

        {/* HEADER */}
        <header className="flex justify-between items-end">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-indigo-600 text-[10px] font-black text-white rounded-full uppercase tracking-widest">
                Administrative Mode
              </span>
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                Registry / New Enrollment
              </span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Create Student Profile
            </h1>
          </div>

          <button
            form="student-form"
            className="hidden lg:flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:bg-slate-800 transition-all"
          >
            <Save size={18} /> Save Registry
          </button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

          {/* LEFT NAV */}
          <aside className="xl:col-span-3 space-y-4">
            <NavAnchor icon={<Fingerprint size={18} />} title="Identity" sub="Personal Credentials" active />
            <NavAnchor icon={<School size={18} />} title="Academic" sub="Class & Section Mapping" />
            <NavAnchor icon={<Contact size={18} />} title="Guardian" sub="Emergency Contacts" />

            <div className="mt-10 p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100">
              <h4 className="text-indigo-900 font-bold text-sm mb-2 flex items-center gap-2">
                <ShieldCheck size={16} /> Data Security
              </h4>
              <p className="text-indigo-700/60 text-xs font-medium">
                Student passwords are encrypted using AES-256 protocols.
              </p>
            </div>
          </aside>

          {/* MAIN FORM */}
          <main className="xl:col-span-6">
            <form id="student-form" onSubmit={handleSubmit} className="space-y-8">

              {msg.text && <EliteMessage text={msg.text} type={msg.type} />}

              {/* CORE IDENTITY */}
              <FormCard title="Core Identity" icon={<Fingerprint className="text-indigo-600" size={20} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EliteInput label="Full Name" name="name" value={form.name} onChange={handleChange} />
                  <EliteInput label="Email Address" name="email" type="email" value={form.email} onChange={handleChange} />
                  <EliteInput label="Access Password" name="password" type="password" value={form.password} onChange={handleChange} />
                  <EliteSelect label="Gender" name="gender" value={form.gender} onChange={handleChange} options={["Male", "Female", "Other"]} />
                  <EliteInput label="Date of Birth" name="dob" type="date" value={form.dob} onChange={handleChange} />
                </div>
              </FormCard>

              {/* ACADEMIC */}
              <FormCard title="Academic Assignment" icon={<School className="text-indigo-600" size={20} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EliteInput label="Admission Number" name="admissionNumber" value={form.admissionNumber} onChange={handleChange} highlight />
                  <EliteInput label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} />
                  <EliteInput label="Section" name="section" value={form.section} onChange={handleChange} />
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                      Assigned Class
                    </label>
                    <select
                      name="classId"
                      value={form.classId}
                      onChange={handleChange}
                      className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Choose Class...</option>
                      {classData.map(cls => (
                        <option key={cls._id} value={cls._id}>
                          {cls.name} — {cls.section}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </FormCard>

              {/* GUARDIAN */}
              <FormCard title="Guardian Logistics" icon={<Contact className="text-indigo-600" size={20} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <EliteInput label="Guardian Name" name="guardianName" value={form.guardianName} onChange={handleChange} />
                  <EliteInput label="Primary Contact" name="guardianContact" value={form.guardianContact} onChange={handleChange} />
                </div>
              </FormCard>

              {/* ADDRESS */}
              <FormCard title="Residential Address" icon={<Info className="text-indigo-600" size={20} />}>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows={4}
                  placeholder="House No, Street, Area, City, State, Pincode"
                  className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </FormCard>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs lg:hidden"
              >
                {loading ? "Processing..." : "Create Student"}
              </button>
            </form>
          </main>

          {/* PREVIEW */}
          <aside className="xl:col-span-3">
            <div className="sticky top-10 space-y-6">
              <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white text-center">
                <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-3xl font-black text-indigo-400">
                    {form.name ? form.name[0] : "?"}
                  </span>
                </div>
                <h3 className="text-xl font-bold">{form.name || "Preview Profile"}</h3>
                <p className="text-slate-400 text-xs">{form.email || "No Email"}</p>

                <div className="space-y-3 pt-6 border-t border-white/10 text-left">
                  <PreviewMeta label="DOB" value={form.dob} />
                  <PreviewMeta label="Admission" value={form.admissionNumber} />
                  <PreviewMeta label="Roll" value={form.rollNumber} />
                  <PreviewMeta label="Section" value={form.section} />
                </div>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </AppLayout>
  );
}

/* ---------------- COMPONENTS ---------------- */

const FormCard = ({ title, icon, children }) => (
  <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8">
    <div className="flex items-center gap-3 mb-8">
      <div className="p-2.5 bg-indigo-50 rounded-xl">{icon}</div>
      <h2 className="text-xl font-black">{title}</h2>
    </div>
    {children}
  </div>
);

const NavAnchor = ({ icon, title, sub, active }) => (
  <div className={`p-5 rounded-2xl flex gap-4 ${active ? "bg-white border" : "opacity-50"}`}>
    <div className={`p-3 rounded-xl ${active ? "bg-indigo-600 text-white" : "bg-slate-100"}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-black">{title}</p>
      <p className="text-[10px] text-slate-400 uppercase">{sub}</p>
    </div>
  </div>
);

const EliteInput = ({ label, highlight, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-slate-400 uppercase">{label}</label>
    <input
      {...props}
      className={`w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-indigo-500 ${highlight && "ring-2 ring-indigo-100 bg-white"}`}
    />
  </div>
);

const EliteSelect = ({ label, options, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black text-slate-400 uppercase">{label}</label>
    <select {...props} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold">
      <option value="">Select...</option>
      {options.map(op => <option key={op}>{op}</option>)}
    </select>
  </div>
);

const PreviewMeta = ({ label, value }) => (
  <div className="flex justify-between text-[10px] font-black uppercase">
    <span className="text-slate-500">{label}</span>
    <span className="text-indigo-400">{value || "—"}</span>
  </div>
);

const EliteMessage = ({ text, type }) => (
  <div className={`p-4 rounded-2xl text-xs font-black uppercase text-center ${
    type === "success" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
  }`}>
    {text}
  </div>
);