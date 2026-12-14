import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  Plus, SquarePen, Trash, Search, User, Eye,
  AlertTriangle, Check, X, Filter, MoreHorizontal
} from "lucide-react";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, mode: "single", id: null });
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [toast, setToast] = useState({ msg: "", type: "" });

  const navigate = useNavigate();

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users/students");
      console.log(res);
      
      setStudents(res.data.students || []);
    } catch (error) {
      showToast("System failed to synchronize records", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 4000);
  };

  // --- SELECTION LOGIC ---
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredStudents.length) setSelectedIds([]);
    else setSelectedIds(filteredStudents.map(s => s._id));
  };

  const toggleSelectOne = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  // --- DELETE LOGIC ---
  const confirmDelete = async () => {
    setDeleteLoading(true);
    const idsToDelete = modal.mode === "single" ? [modal.id] : selectedIds;
    
    try {
      // Logic assumes sequential deletion if backend doesn't have bulk endpoint
      await Promise.all(idsToDelete.map(id => api.delete(`/users/userdelete/${id}`)));
      
      setStudents(prev => prev.filter(s => !idsToDelete.includes(s._id)));
      showToast(`${idsToDelete.length} Record(s) purged successfully`);
      setSelectedIds([]);
      setModal({ open: false, mode: "single", id: null });
    } catch (err) {
      showToast("Purge protocol failed", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-8 min-h-screen">
        
        {/* TOP BAR: IDENTITY & ACTION */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded">Registry v2.0</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Student Identity Hub</h1>
            <p className="text-slate-500 font-medium">Monitoring {students.length} active academic profiles.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text" placeholder="Search Identity..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 pr-6 py-3 bg-white border border-slate-100 rounded-2xl text-sm focus:ring-4 focus:ring-blue-500/5 transition-all w-64 shadow-sm"
              />
            </div>
            <button 
              onClick={() => navigate("/admin/addStudent")}
              className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:shadow-blue-200/50 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus size={18} strokeWidth={3} />
              New Admission
            </button>
          </div>
        </div>

        {/* BULK COMMAND BAR */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div 
              initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
              className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-8 py-4 rounded-[2rem] shadow-2xl flex items-center gap-8 border border-white/10 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 border-r border-white/10 pr-8">
                <span className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-black">{selectedIds.length}</span>
                <span className="text-xs font-bold uppercase tracking-widest">Selected</span>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => setSelectedIds([])} className="text-xs font-bold hover:text-blue-400 transition-colors">Deselect</button>
                <button 
                  onClick={() => setModal({ open: true, mode: "bulk", id: null })}
                  className="flex items-center gap-2 px-5 py-2 bg-rose-500 hover:bg-rose-600 rounded-xl text-xs font-black uppercase transition-all shadow-lg shadow-rose-500/20"
                >
                  <Trash size={14} /> Purge Records
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DATA CONTAINER */}
        <div className="space-y-4">
          {/* Header */}
          <div className="hidden lg:grid grid-cols-12 px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            <div className="col-span-1">
               <Checkbox checked={selectedIds.length === filteredStudents.length && students.length > 0} onChange={toggleSelectAll} />
            </div>
            <div className="col-span-4">Student Particulars</div>
            <div className="col-span-2">Admission / Roll</div>
            <div className="col-span-2">Academic Path</div>
            <div className="col-span-1 text-center">Status</div>
            <div className="col-span-2 text-right">Operational</div>
          </div>

          {loading ? (
             <LoadingPlaceholder />
          ) : filteredStudents.map((s, i) => (
            <motion.div
              key={s._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`grid grid-cols-1 lg:grid-cols-12 items-center px-8 py-5 rounded-[2.5rem] border transition-all duration-500 group ${
                selectedIds.includes(s._id) 
                ? 'bg-blue-50/50 border-blue-200 shadow-inner' 
                : 'bg-white border-slate-100 hover:border-blue-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.03)]'
              }`}
            >
              <div className="col-span-1 mb-4 lg:mb-0">
                <Checkbox checked={selectedIds.includes(s._id)} onChange={() => toggleSelectOne(s._id)} />
              </div>

              <div className="col-span-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 font-bold group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                  {s.name?.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900 text-lg tracking-tight group-hover:text-blue-700 transition-colors">{s.name}</span>
                  <span className="text-xs font-medium text-slate-400">{s.email}</span>
                </div>
              </div>

              <div className="col-span-2 space-y-1">
                <p className="text-sm font-bold text-slate-700">{s.details?.admissionNumber || 'N/A'}</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Roll: {s.details?.rollNumber || '00'}</p>
              </div>

              <div className="col-span-2 flex flex-col">
                <span className="text-sm font-bold text-slate-700">Section {s.details?.section || '—'}</span>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{s.details?.gender || 'Other'}</span>
              </div>

              <div className="col-span-1 flex justify-center">
                 <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)] animate-pulse"></span>
              </div>

              <div className="col-span-2 flex justify-end items-center gap-2">
                 <ActionBtn icon={<Eye size={16}/>} color="blue" onClick={() => navigate(`/admin/student/${s._id}`)} />
                 <ActionBtn icon={<SquarePen size={16}/>} color="amber" onClick={() => navigate(`/admin/edit-student/${s._id}`)} />
                 <ActionBtn icon={<Trash size={16}/>} color="rose" onClick={() => setModal({ open: true, mode: "single", id: s._id })} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* UNIQUE GLASS MODAL */}
      <AnimatePresence>
        {modal.open && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-slate-900/20">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[3rem] p-10 max-w-md w-full shadow-2xl border border-slate-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Trash size={120} />
              </div>
              <div className="w-14 h-14 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-6">
                <AlertTriangle size={28} />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Security Override</h2>
              <p className="text-slate-500 font-medium leading-relaxed mb-8">
                {modal.mode === "bulk" 
                  ? `System is preparing to purge ${selectedIds.length} data objects. Associated academic history will be encrypted and lost.`
                  : "Are you certain you wish to remove this identity profile? This action targets permanent deletion."}
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={confirmDelete} 
                  disabled={deleteLoading}
                  className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-lg shadow-rose-200 hover:bg-rose-700 transition-all disabled:opacity-50"
                >
                  {deleteLoading ? "Purging..." : "Confirm Deletion"}
                </button>
                <button onClick={() => setModal({ ...modal, open: false })} className="w-full py-4 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-xs tracking-[0.2em]">Abort Process</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ELITE TOAST */}
      <AnimatePresence>
        {toast.msg && (
          <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }}
            className={`fixed top-10 right-10 z-[100] px-6 py-4 rounded-2xl shadow-2xl border-l-4 flex items-center gap-4 backdrop-blur-md ${
              toast.type === 'error' ? 'bg-white border-rose-500 text-rose-600' : 'bg-white border-emerald-500 text-emerald-600'
            }`}
          >
            <div className={`p-2 rounded-lg ${toast.type === 'error' ? 'bg-rose-50' : 'bg-emerald-50'}`}>
              {toast.type === 'error' ? <X size={16}/> : <Check size={16}/>}
            </div>
            <span className="text-xs font-black uppercase tracking-widest">{toast.msg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

/* --- ATOMIC COMPONENTS --- */

const Checkbox = ({ checked, onChange }) => (
  <button 
    onClick={onChange}
    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
      checked ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-100' : 'bg-white border-slate-200'
    }`}
  >
    {checked && <Check size={14} className="text-white" strokeWidth={4} />}
  </button>
);

const ActionBtn = ({ icon, color, onClick }) => (
  <button 
    onClick={onClick}
    className={`p-3 rounded-xl border border-transparent transition-all hover:shadow-sm ${
      color === 'blue' ? 'text-slate-400 hover:text-blue-600 hover:bg-blue-50' :
      color === 'amber' ? 'text-slate-400 hover:text-amber-600 hover:bg-amber-50' :
      'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
    }`}
  >
    {icon}
  </button>
);

const LoadingPlaceholder = () => (
  <div className="space-y-4 animate-pulse">
    {[1, 2, 3].map(i => (
      <div key={i} className="h-24 bg-slate-50 rounded-[2.5rem]" />
    ))}
  </div>
);