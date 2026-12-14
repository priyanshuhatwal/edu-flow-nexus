import { useEffect, useState } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";
import { CreditCard, Loader2, ArrowLeft, ChevronRight, LayoutGrid, Banknote, CalendarClock, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const CreateFee = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingClasses, setFetchingClasses] = useState(true);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    classId: "",
    amount: "",
    feeType: "",
    feeTime: "",
  });

  // Fetch classes
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get("/classes/all-Classes");
        setClasses(res.data?.findAllClass || []);
      } catch (error) {
        toast.error("Failed to load classes");
      } finally {
        setFetchingClasses(false);
      }
    };
    fetchClasses();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/fees/feeStructure", formData);
      toast.success("Fee structure established!");
      setTimeout(() => navigate("/class-fee-records"), 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <Toaster position="top-center" reverseOrder={false} />
      
      {/* BACKGROUND: Soft Slate Gray */}
      <div className="min-h-screen bg-[#F1F5F9] font-sans text-slate-900">
        
        {/* HEADER: Glassmorphism effect */}
        <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <button 
              onClick={() => navigate(-1)}
              className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <div className="p-2 rounded-xl group-hover:bg-indigo-50 transition-colors">
                <ArrowLeft size={20} />
              </div>
              <span className="font-bold text-xs uppercase tracking-widest">Back</span>
            </button>
            
            <div className="hidden md:flex items-center gap-2 text-slate-400">
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Financials</span>
              <ChevronRight size={12} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">New Structure</span>
            </div>

            <div className="w-20" /> {/* Spacer */}
          </div>
        </div>

        <div className="max-w-5xl mx-auto p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT: SUMMARY SIDEBAR */}
            <div className="lg:col-span-4">
              <motion.div 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-28 bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 p-8"
              >
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <CreditCard size={32} />
                </div>
                <h1 className="text-2xl font-black tracking-tight text-slate-800 leading-tight">Define Fee Structure</h1>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  Establish a new billing standard for students across selected academic divisions.
                </p>
                
                <div className="mt-8 pt-8 border-t border-slate-50 space-y-4">
                  <div className="flex items-center gap-3 text-slate-500 italic text-xs">
                    <Info size={14} />
                    <span>Fields are syncronized with the central registry.</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: FORM SECTION */}
            <div className="lg:col-span-8">
              <motion.form 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit} 
                className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200/60 p-8 md:p-10 space-y-8"
              >
                {/* Academic Target Section */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600"><LayoutGrid size={18}/></div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Target Audience</h3>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Academic Class</label>
                    <select
                      name="classId"
                      value={formData.classId}
                      onChange={handleChange}
                      required
                      disabled={fetchingClasses || loading}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all cursor-pointer appearance-none"
                    >
                      <option value="" disabled>{fetchingClasses ? "Syncing Classes..." : "Select Target Class"}</option>
                      {classes.map((cls) => (
                        <option key={cls._id} value={cls._id}>{cls.name} • {cls.section}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Financial Details Section */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><Banknote size={18}/></div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Billing Details</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput 
                      label="Fee Category Name" 
                      name="feeType" 
                      placeholder="e.g. Tuition, Laboratory, Sports" 
                      value={formData.feeType} 
                      onChange={handleChange} 
                      disabled={loading}
                    />
                    <FormInput 
                      label="Amount (INR)" 
                      name="amount" 
                      type="number" 
                      placeholder="0.00" 
                      value={formData.amount} 
                      onChange={handleChange} 
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Schedule Section */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-amber-50 rounded-lg text-amber-600"><CalendarClock size={18}/></div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Collection Cycle</h3>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Frequency</label>
                    <select
                      name="feeTime"
                      value={formData.feeTime}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all cursor-pointer"
                    >
                      <option value="" disabled>Select Billing Frequency</option>
                      <option value="Yearly">Annually (Yearly)</option>
                      <option value="Quarterly">Quarterly (Every 3 Months)</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={loading || fetchingClasses}
                    className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3 uppercase text-xs tracking-[0.2em]"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" size={20} />
                    ) : (
                      <>
                        <Save size={18} />
                        Establish Fee Record
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

/* --- HELPER COMPONENTS --- */

const FormInput = ({ label, ...props }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</label>
    <input
      {...props}
      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-sm font-bold text-slate-700 focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all"
    />
  </div>
);

const Save = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
  </svg>
);

export default CreateFee;