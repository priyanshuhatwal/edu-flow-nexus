import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, Phone, User, Book, ArrowLeft, 
  Save, ShieldCheck, MapPin, Calendar, 
  GraduationCap, Info, ChevronRight
} from "lucide-react";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    gender: "",
    phone: "",
    admissionNumber: "",
    rollNumber: "",
    section: "",
    guardianName: "",
    guardianContact: "",
    address: "",
    joiningDate: "",
  });

  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await api.get(`/users/student/${id}`);
        const s = res.data?.student || res.data?.data;

        setForm({
          name: s.name || "",
          email: s.email || "",
          gender: s.details?.gender || "",
          phone: s.details?.phone || "",
          admissionNumber: s.details?.admissionNumber || "",
          rollNumber: s.details?.rollNumber || "",
          section: s.details?.section || "",
          guardianName: s.details?.guardianName || "",
          guardianContact: s.details?.guardianContact || "",
          address: s.details?.address || "",
          joiningDate: s.details?.joiningDate?.split("T")[0] || "",
        });
      } catch (err) {
        setMsg({ type: "error", text: "Failed to fetch student data." });
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "loading", text: "Syncing with registry..." });
    try {
      await api.put(`/users/student/${id}`, form);
      setMsg({ type: "success", text: "Records updated successfully" });
      setTimeout(() => navigate(-1), 1500);
    } catch {
      setMsg({ type: "error", text: "Update failed. Check connection." });
    }
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <AppLayout>
      {/* BACKGROUND: Soft Slate Gray */}
      <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-900">
        
        {/* HEADER: Glassmorphism effect */}
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors"
            >
              <div className="p-2 rounded-xl group-hover:bg-blue-50 transition-colors">
                <ArrowLeft size={20} />
              </div>
              <span className="font-bold text-xs uppercase tracking-widest">Back</span>
            </button>
            
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Registry</span>
              <ChevronRight size={12} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Edit Mode</span>
            </div>

            <button 
              form="edit-form"
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-xs shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest"
            >
              <Save size={14} /> Save
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <form id="edit-form" onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT: STATIC IDENTITY CARD */}
            <div className="lg:col-span-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="sticky top-28 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 p-8 text-center"
              >
                <div className="relative mx-auto w-32 h-32 mb-6">
                  <div className="w-full h-full rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-black shadow-inner">
                    {form.name ? form.name.charAt(0) : "?"}
                  </div>
                  <div className="absolute -bottom-2 -right-2 p-2 bg-emerald-500 rounded-lg border-4 border-white shadow-md">
                    <ShieldCheck size={16} className="text-white" />
                  </div>
                </div>
                
                <h2 className="text-2xl font-black tracking-tight text-slate-800">{form.name || "New Student"}</h2>
                <p className="text-slate-400 font-medium text-sm mb-6">{form.email}</p>
                
                <div className="space-y-3 pt-4 border-t border-slate-50">
                  <SidebarLabel icon={<Book size={14}/>} label="Roll Number" value={form.rollNumber} />
                  <SidebarLabel icon={<GraduationCap size={14}/>} label="Admission" value={form.admissionNumber} />
                </div>
              </motion.div>
            </div>

            {/* RIGHT: SCROLLABLE FORM SECTION */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* STATUS BOX */}
              <AnimatePresence>
                {msg.text && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className={`p-4 rounded-2xl font-bold text-xs uppercase tracking-widest text-center border ${
                      msg.type === "success" ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-blue-50 border-blue-100 text-blue-600"
                    }`}
                  >
                    {msg.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* FORM CARD 1: PERSONAL */}
              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200/60 p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><User size={20}/></div>
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Personal Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <FormInput label="Full Name" name="name" value={form.name} onChange={handleChange} />
                  <FormInput label="Contact Number" name="phone" value={form.phone} onChange={handleChange} />
                  <FormSelect label="Gender" name="gender" value={form.gender} onChange={handleChange} 
                    options={[{v: "Male", l: "Male"}, {v: "Female", l: "Female"}]} />
                  <FormInput label="Official Email" value={form.email} disabled />
                  <div className="md:col-span-2">
                    <FormInput label="Full Residential Address" name="address" value={form.address} onChange={handleChange} icon={<MapPin size={16}/>} />
                  </div>
                </div>
              </div>

              {/* FORM CARD 2: ACADEMIC */}
              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200/60 p-8 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><Info size={20}/></div>
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Academic Registry</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormInput label="Admission No" name="admissionNumber" value={form.admissionNumber} onChange={handleChange} />
                  <FormInput label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} />
                  <FormInput label="Section" name="section" value={form.section} onChange={handleChange} />
                  <FormInput label="Guardian Name" name="guardianName" value={form.guardianName} onChange={handleChange} />
                  <FormInput label="Guardian Contact" name="guardianContact" value={form.guardianContact} onChange={handleChange} />
                  <FormInput label="Joining Date" name="joiningDate" type="date" value={form.joiningDate} onChange={handleChange} />
                </div>
              </div>

            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  );
};

/* --- MINI COMPONENTS --- */

const FormInput = ({ label, icon, ...props }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    <div className="relative">
      {icon && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">{icon}</div>}
      <input
        {...props}
        className={`w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-3.5 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 outline-none transition-all ${icon ? 'pl-11' : ''} disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed`}
      />
    </div>
  </div>
);

const FormSelect = ({ label, options, ...props }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    <select {...props} className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-3.5 text-sm font-bold text-slate-700 focus:border-blue-500 outline-none transition-all cursor-pointer">
      <option value="">Select</option>
      {options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </div>
);

const SidebarLabel = ({ icon, label, value }) => (
  <div className="flex items-center justify-between text-xs p-2.5 rounded-lg hover:bg-slate-50 transition-colors">
    <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-tighter">
      {icon} {label}
    </div>
    <span className="font-black text-slate-700">{value || "—"}</span>
  </div>
);

const LoadingSkeleton = () => (
  <div className="h-screen w-full flex items-center justify-center bg-[#F1F5F9]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Opening Dossier</span>
    </div>
  </div>
);

export default EditStudent;