import React, { useEffect, useState } from "react";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, User, Layers, CalendarClock, IdCard, BookOpen,
  Phone, Mail, ChevronDown, ChevronRight, Trash2,
  Printer, Share2, ShieldCheck, MapPin, Sparkles, X, Info,
  UserPlus, Search
} from "lucide-react";

const ClassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [classData, setClassData] = useState(null);
  const [seats, setSeats] = useState([]);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [teacherModalOpen, setTeacherModalOpen] = useState(false); // New State
  const [activeSeat, setActiveSeat] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [openStudentIndex, setOpenStudentIndex] = useState(null);
  const [teachersData, setTeacherData] = useState([]);

  useEffect(() => { fetchClass(); }, [id]);

  const fetchClass = async () => {
    try {
      const res = await api.get(`/classes/class/${id}`);
      const data = res?.data?.findClass || res?.data;
      setClassData(data);


      setSeats(data?.seatLayout || []);
    } catch (error) { console.error(error.response); }
  };


  useEffect(() => {
    const fetchAllTeachers = async () => {
      try {
        const res = await api.get(`users/teachers`);
        setTeacherData(res.data?.teachers);



      } catch (error) {
        console.error(error);

      }
    }

    fetchAllTeachers()
  }, [])


  const flatSeats = seats.flat();
  const totalSeats = flatSeats.length || classData?.totalSeats;
  const bookedSeats = flatSeats.filter((s) => s.studentId).length;
  const occupancy = totalSeats ? Math.round((bookedSeats / totalSeats) * 100) : 0;

  const handleSeatClick = (seat) => {
    if (seat.studentId) return;
    setActiveSeat(seat);
    setAssignModalOpen(true);
  };



  const handleAssignClassTeacher = async (teacherId) => {
    try {
      const res = await api.put(`/classes/${id}/classTeacher`, { teacherId });
      setClassData(res.data.updateClass);
      setTeacherModalOpen(false)
    } catch (error) {
      console.error(error);
    }

  }

  return (
    <AppLayout>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="max-w-[1600px] mx-auto p-6 lg:p-10 space-y-8 bg-[#FBFDFF] min-h-screen mt-20"
      >

        {/* --- HEADER --- */}
        <header className="flex flex-col xl:flex-row justify-between items-start gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-indigo-600 text-[10px] font-black text-white rounded-full uppercase tracking-widest">Live Room</span>
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Floor {classData?.floor || "0"} • {classData?.classCode}</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              {classData?.name} <span className="text-indigo-600">— {classData?.section}</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* NEW: ADD CLASS TEACHER BUTTON */}
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => setTeacherModalOpen(true)}
              className="px-5 py-3 bg-white border border-slate-100 rounded-2xl text-slate-700 shadow-sm hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-2 text-sm font-bold"
            >
              <UserPlus size={18} className="text-indigo-600" />
              Add Class Teacher
            </motion.button>

            {/* NEW: TEACHERS BUTTON */}
            <motion.button
              whileHover={{ y: -2 }}
              onClick={() => navigate(`/admin/${id}/assignTeachers`)}
              className="px-5 py-3 bg-white border border-slate-100 rounded-2xl text-slate-700 shadow-sm hover:text-indigo-600 hover:border-indigo-200 transition-all flex items-center gap-2 text-sm font-bold"
            >
              <Users size={18} className="text-indigo-600" />
              Teachers
            </motion.button>

            <div className="h-10 w-[1px] bg-slate-200 mx-2 hidden md:block" />

            <motion.button whileHover={{ y: -2 }} onClick={() => window.print()} className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-500 shadow-sm hover:text-indigo-600 transition-all">
              <Printer size={20} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl flex items-center gap-2"
            >
              <Sparkles size={16} /> Manage Schedule
            </motion.button>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

          {/* --- LEFT: TECHNICAL CORE --- */}
          <div className="xl:col-span-8 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <EliteStat icon={<User size={18} />} label="Lead Instructor" value={classData?.classTeacher?.user?.name} color="indigo" />
              <EliteStat icon={<CalendarClock size={18} />} label="Time Slot" value={classData?.shift} color="amber" />
              <EliteStat icon={<BookOpen size={18} />} label="Instructional Medium" value={classData?.medium} color="emerald" />
              <EliteStat icon={<Layers size={18} />} label="Academic Type" value={classData?.classType} color="violet" />
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] relative overflow-hidden">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Interactive Seat Map</h2>
                  <p className="text-slate-400 text-sm font-medium">Click an empty terminal to assign a student index.</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Live Occupancy</p>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-black text-indigo-600">{occupancy}%</span>
                    <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${occupancy}%` }} className="h-full bg-indigo-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 lg:gap-6">
                {flatSeats.length > 0 ? flatSeats.map((seat, index) => (
                  <SeatTerminal key={index} seat={seat} onClick={() => handleSeatClick(seat)} />
                )) : (
                  <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-100 rounded-3xl text-slate-300 font-bold uppercase tracking-widest">
                    Virtual Layout Pending
                  </div>
                )}
              </div>

              <div className="mt-10 flex gap-6 pt-6 border-t border-slate-50">
                <LegendItem color="bg-indigo-600" label="Assigned" />
                <LegendItem color="bg-slate-100" label="Vacant" />
                <LegendItem color="bg-amber-400" label="Maintenance" />
              </div>
            </div>
          </div>

          {/* --- RIGHT: INTELLIGENCE PANEL --- */}
          <aside className="xl:col-span-4 space-y-6">
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
              <ShieldCheck size={120} className="absolute -right-8 -bottom-8 text-white/5 group-hover:rotate-12 transition-transform duration-700" />
              <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Faculty-in-Charge</h4>
              <div className="relative z-10">
                <p className="text-xl font-bold mb-1">{classData?.classTeacher?.user?.name || "Unassigned"}</p>
                <p className="text-slate-400 text-sm mb-6 font-medium">{classData?.classTeacher?.user?.email || "faculty@school.edu"}</p>
                <div className="flex flex-col gap-3">
                  <ContactPill icon={<Phone size={14} />} text={classData?.classTeacher?.phone} />
                  <ContactPill icon={<Mail size={14} />} text={classData?.classTeacher?.user?.email} />
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6 px-2">
                <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest">Enrolled Index</h4>
                <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-[10px] font-black">
                  {(classData?.students || []).length} TOTAL
                </span>
              </div>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {classData?.students?.map((st) => (
                  <StudentAccordion
                    key={st._id}
                    st={st}
                    isOpen={openStudentIndex === st._id}
                    toggle={() => setOpenStudentIndex(openStudentIndex === st._id ? null : st._id)}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={() => setDeleteModal(true)}
              className="w-full p-6 bg-rose-50 text-rose-600 rounded-[2rem] font-bold text-xs uppercase tracking-[0.2em] hover:bg-rose-600 hover:text-white transition-all flex items-center justify-center gap-3 border border-rose-100"
            >
              <Trash2 size={16} /> Decommission Class
            </button>
          </aside>
        </div>

        {/* --- MODALS --- */}
        <AnimatePresence>
          {/* MODAL: ASSIGN STUDENT TO SEAT */}
          {assignModalOpen && (
            <EliteModal title={`Terminal ${activeSeat?.label}`} onClose={() => setAssignModalOpen(false)}>
              <div className="space-y-4">
                <p className="text-sm font-medium text-slate-500 px-2">Select a student from the verified registry to assign to this terminal.</p>
                <div className="grid gap-2">
                  {classData?.students?.map((st) => (
                    <button key={st._id} className="flex items-center justify-between p-4 bg-slate-50 hover:bg-indigo-600 hover:text-white rounded-2xl transition-all group">
                      <div className="text-left">
                        <p className="font-bold text-sm">{st.name}</p>
                        <p className="text-[10px] font-medium opacity-60">ID: {st._id.slice(-6)}</p>
                      </div>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </EliteModal>
          )}

          {/* NEW MODAL: ADD CLASS TEACHER */}
          {teacherModalOpen && (
            <EliteModal title="Assign Class Teacher" onClose={() => setTeacherModalOpen(false)}>
              <div className="space-y-6">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search faculty by name or ID..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Available Faculty</p>
                  {
                    teachersData.map((item, index) => {
                      return <button onClick={() => handleAssignClassTeacher(item.details?._id)} key={index} className="w-full flex items-center justify-between p-4 hover:bg-indigo-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-200" />
                          <div className="text-left">
                            <p className="font-bold text-sm capitalize text-slate-900">{item?.name}</p>
                            <p className="text-[10px] text-slate-500 font-medium">{item?.details?.subject}</p>
                          </div>
                        </div>
                        <div className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold group-hover:bg-indigo-600 group-hover:text-white transition-colors">ASSIGN</div>
                      </button>
                    })
                  }

                </div>
              </div>
            </EliteModal>
          )}

          {/* MODAL: DELETE CLASS */}
          {deleteModal && (
            <EliteModal title="System Warning" onClose={() => setDeleteModal(false)} type="danger">
              <div className="text-center space-y-6">
                <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                  <Info size={32} />
                </div>
                <p className="text-slate-600 font-medium">Are you sure you want to decommission <b>{classData?.name}</b>? This will purge all seating configurations.</p>
                <div className="flex gap-3">
                  <button onClick={() => setDeleteModal(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest">Abort</button>
                  <button className="flex-1 py-4 bg-rose-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-rose-200">Confirm</button>
                </div>
              </div>
            </EliteModal>
          )}
        </AnimatePresence>

      </motion.div>
    </AppLayout>
  );
};

/* --- SUB-COMPONENTS --- */

const EliteStat = ({ icon, label, value, color }) => {
  const colorClasses = {
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600"
  };

  return (
    <div className="bg-white border border-slate-100 p-5 rounded-[2rem] shadow-sm group hover:border-indigo-200 transition-colors">
      <div className={`p-3 rounded-2xl ${colorClasses[color] || 'bg-slate-50'} w-fit mb-3 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-lg font-black text-slate-900 truncate">{value || "Not Set"}</p>
    </div>
  );
};

const SeatTerminal = ({ seat, onClick }) => {
  const isBooked = Boolean(seat.studentId);
  return (
    <motion.button
      whileHover={{ y: -5, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        aspect-square rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-300
        ${isBooked
          ? "bg-indigo-600 border-indigo-700 text-white shadow-lg shadow-indigo-100"
          : "bg-white border-slate-100 text-slate-400 hover:border-indigo-200 hover:text-indigo-600"}
      `}
    >
      <span className="text-[10px] font-black opacity-60 uppercase mb-1">Row {seat.label?.charAt(0)}</span>
      <span className="text-xl font-black">{seat.label || "00"}</span>
    </motion.button>
  );
};

const StudentAccordion = ({ st, isOpen, toggle }) => (
  <div className={`rounded-2xl border transition-all ${isOpen ? 'bg-indigo-50 border-indigo-100 shadow-sm' : 'bg-white border-transparent hover:bg-slate-50'}`}>
    <button onClick={toggle} className="w-full flex justify-between items-center p-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[10px] font-black text-indigo-600 border border-indigo-100 shadow-sm">
          {st.name?.charAt(0)}
        </div>
        <span className="text-sm font-bold text-slate-800">{st.name}</span>
      </div>
      <ChevronRight size={16} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-14 pb-4 overflow-hidden">
          <div className="space-y-2 border-l-2 border-indigo-200 pl-4">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Guardian: <span className="text-slate-700">{st.guardianName || "N/A"}</span></p>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Contact: <span className="text-slate-700">{st.guardianContact || "N/A"}</span></p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const EliteModal = ({ children, title, onClose }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose} />
    <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="relative bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-8 sticky top-0 bg-white z-10">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X size={20} /></button>
      </div>
      {children}
    </motion.div>
  </div>
);

const ContactPill = ({ icon, text }) => (
  <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-xs font-medium text-indigo-100 group-hover:bg-white/10 transition-colors">
    {icon} {text || "Not Provided"}
  </div>
);

const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <div className={`w-2 h-2 rounded-full ${color}`} />
    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
  </div>
);

export default ClassDetails;