import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Ensure framer-motion is installed
import { useNavigate } from "react-router-dom";
import { 
  Eye, SquarePen, Trash, Plus, Search, AlertTriangle, 
  School, Layers, Clock, Users, Check, X
} from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";

export default function ClassList() {
  const [classes, setClasses] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]); // Array of selected IDs
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteMode, setDeleteMode] = useState("single"); // "single" or "bulk"
  const [activeDeleteId, setActiveDeleteId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const navigate = useNavigate();

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const res = await api.get("/classes/all-classes");
      setClasses(res.data.findAllClass || []);
    } catch (err) { console.error("Error fetching classes:", err); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchClasses(); }, []);

  // --- SELECTION LOGIC ---
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredClasses.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredClasses.map(c => c._id));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // --- DELETE LOGIC ---
  const openDeleteModal = (id = null) => {
    if (id) {
      setActiveDeleteId(id);
      setDeleteMode("single");
    } else {
      setDeleteMode("bulk");
    }
    setModalOpen(true);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const idsToDelete = deleteMode === "single" ? [activeDeleteId] : selectedIds;

    try {
      // Assuming your backend handles bulk or you loop (Bulk is better for prod)
      await Promise.all(idsToDelete.map(id => api.delete(`/classes/${id}`)));
      
      setClasses(prev => prev.filter(c => !idsToDelete.includes(c._id)));
      setSelectedIds([]);
      setModalOpen(false);
    } catch (err) {
      console.error("Deletion failed:", err);
    } finally {
      setDeleteLoading(false);
      setActiveDeleteId(null);
    }
  };

  const filteredClasses = classes.filter((c) =>
    `${c.name} ${c.section || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-6 mt-20">
        
        {/* --- ELITE HEADER --- */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
                <School size={14} className="text-white" />
              </div>
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">Academic Infrastructure</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Class Registry</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text" placeholder="Search index..." value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 pr-6 py-3 bg-white border border-slate-100 rounded-2xl text-sm focus:ring-4 focus:ring-indigo-500/5 transition-all w-72 shadow-sm"
              />
            </div>
            <button onClick={() => navigate("/addClass")} className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:bg-slate-800 transition-all">
              <Plus size={18} /> New Class
            </button>
          </div>
        </div>

        {/* --- BULK ACTION BAR --- */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
              className="bg-indigo-600 rounded-[2rem] p-4 px-8 flex items-center justify-between shadow-2xl shadow-indigo-200 sticky top-4 z-50 text-white"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-black text-xs">
                  {selectedIds.length}
                </div>
                <p className="text-sm font-bold uppercase tracking-widest">Records Selected</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setSelectedIds([])} className="px-4 py-2 hover:bg-white/10 rounded-xl text-xs font-bold transition-all uppercase tracking-widest">Cancel</button>
                <button 
                  onClick={() => openDeleteModal()}
                  className="px-6 py-2 bg-rose-500 hover:bg-rose-400 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg"
                >
                  Delete Selected
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- TABLE HEADER --- */}
        <div className="grid grid-cols-12 px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest items-center">
          <div className="col-span-1">
            <Checkbox 
                checked={selectedIds.length === filteredClasses.length && filteredClasses.length > 0} 
                onChange={toggleSelectAll} 
            />
          </div>
          <div className="col-span-4">Class Identity</div>
          <div className="col-span-2">Shift</div>
          <div className="col-span-2">Floor</div>
          <div className="col-span-1">Seats</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* --- LIST --- */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="w-10 h-10 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-3">
            {filteredClasses.map((c) => (
              <motion.div
                key={c._id}
                className={`grid grid-cols-12 items-center px-8 py-5 rounded-[2rem] border transition-all duration-300 ${
                  selectedIds.includes(c._id) 
                    ? 'bg-indigo-50/50 border-indigo-200 shadow-sm' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div className="col-span-1">
                  <Checkbox checked={selectedIds.includes(c._id)} onChange={() => toggleSelectOne(c._id)} />
                </div>
                
                <div className="col-span-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-900 font-black text-xs">
                    {c.name?.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{c.name} <span className="text-indigo-600 font-medium opacity-60">[{c.section}]</span></h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">ID: {c._id.slice(-6)}</p>
                  </div>
                </div>

                <div className="col-span-2 text-sm font-bold text-slate-600">{c.shift}</div>
                <div className="col-span-2">
                  <span className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-500 uppercase">Floor {c.floor}</span>
                </div>
                <div className="col-span-1 text-sm font-black text-slate-900">{c.totalSeats}</div>

                <div className="col-span-2 flex justify-end gap-2">
                  <ActionButton icon={<Eye size={16}/>} onClick={() => navigate(`/admin/ClassDetails/${c._id}`)} color="indigo" />
                  <ActionButton icon={<Trash size={16}/>} onClick={() => openDeleteModal(c._id)} color="rose" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* --- CONFIRMATION MODAL --- */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl">
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mb-6">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">Confirm Destruction</h3>
              <p className="text-slate-500 font-medium mb-8">
                {deleteMode === "single" 
                  ? "Are you sure you want to delete this specific class record?" 
                  : `Are you sure you want to delete ${selectedIds.length} selected class records? This action is irreversible.`}
              </p>
              <div className="flex gap-3">
                <button onClick={handleDelete} disabled={deleteLoading} className="flex-1 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-rose-700 transition-all disabled:opacity-50">
                  {deleteLoading ? "Processing..." : "Confirm Delete"}
                </button>
                <button onClick={() => setModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black uppercase text-[10px] tracking-widest">Abort</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

// --- UI COMPONENTS ---

const Checkbox = ({ checked, onChange }) => (
  <div 
    onClick={onChange}
    className={`w-5 h-5 rounded-md border-2 cursor-pointer flex items-center justify-center transition-all ${
      checked ? 'bg-indigo-600 border-indigo-600 shadow-lg shadow-indigo-100' : 'border-slate-200 bg-white'
    }`}
  >
    {checked && <Check size={12} className="text-white" strokeWidth={4} />}
  </div>
);

const ActionButton = ({ icon, onClick, color }) => (
  <button 
    onClick={onClick}
    className={`p-2.5 rounded-xl border border-transparent transition-all ${
      color === 'rose' ? 'hover:bg-rose-50 hover:text-rose-600 text-slate-400' : 'hover:bg-indigo-50 hover:text-indigo-600 text-slate-400'
    }`}
  >
    {icon}
  </button>
);