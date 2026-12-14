import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  PlusCircle,
  SquarePen,
  Trash,
  Search,
  UserStar,
  AlertTriangle,
  Users,
  CheckCircle2,
  XCircle,
  Eye
} from "lucide-react";

export default function TeachersList() {
  const [teachers, setTeachers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [deleteLoading, setDeleteLoading] = useState(false);

  const navigate = useNavigate();

  /* ---------------- STATS ---------------- */
  const stats = useMemo(() => ({
    total: teachers.length,
    active: teachers.filter(t => t.status === "active").length,
    inactive: teachers.filter(t => t.status !== "active").length
  }), [teachers]);

  /* ---------------- FETCH TEACHERS ---------------- */
  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users/teachers");
      setTeachers(res.data.teachers || []);
    } catch (error) {
      setToast({ message: "Failed to load teachers", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  /* ---------------- DELETE TEACHER ---------------- */
  const handleDeleteTeacher = async () => {
    if (!selectedId) return;

    setDeleteLoading(true);
    try {
      await api.delete(`/users/userdelete/${selectedId}`);

      setTeachers(prev => prev.filter(t => t._id !== selectedId));
      setToast({ message: "Teacher deleted successfully", type: "success" });
    } catch (error) {
      setToast({ message: "Failed to delete teacher", type: "error" });
    } finally {
      setDeleteLoading(false);
      setShowConfirm(false);
      setSelectedId(null);
    }
  };

  /* ---------------- TOAST AUTO HIDE ---------------- */
  useEffect(() => {
    if (toast.message) {
      const timer = setTimeout(() => {
        setToast({ message: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const filteredTeachers = teachers.filter(t =>
    t.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6 my-10">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">
              Faculty Directory
            </h1>
            <p className="text-slate-500 mt-1">
              Manage, monitor, and update teacher profiles.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/create-teacher")}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow"
          >
            <PlusCircle size={20} />
            Add Faculty
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard icon={<Users className="text-indigo-600" />} label="Total Teachers" value={stats.total} />
          <StatCard icon={<CheckCircle2 className="text-emerald-600" />} label="Active Now" value={stats.active} />
          <StatCard icon={<XCircle className="text-rose-600" />} label="On Leave" value={stats.inactive} />
        </div>

        {/* SEARCH */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name..."
            className="w-full pl-12 pr-4 py-4 border rounded-2xl focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* TABLE */}
        <div className="bg-white border rounded-2xl overflow-hidden">
          {loading ? (
            <LoadingState />
          ) : filteredTeachers.length === 0 ? (
            <EmptyState search={search} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold">Instructor</th>
                    <th className="px-6 py-4 text-left text-xs font-bold">Qualification</th>
                    <th className="px-6 py-4 text-left text-xs font-bold">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredTeachers.map(t => (
                    <tr key={t._id} className="hover:bg-slate-50 group">
                      <td className="px-6 py-4">
                        <div className="font-semibold">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.email}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {t.details?.qualification || "General"}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={t.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100">
                          <ActionButton icon={<Eye size={16} />} color="blue"
                            onClick={() => navigate(`/admin/teacherDetails/${t._id}`)} />
                          <ActionButton icon={<SquarePen size={16} />} color="amber"
                            onClick={() => navigate(`/admin/edit-teacher/${t._id}`)} />
                          <ActionButton icon={<Trash size={16} />} color="red"
                            onClick={() => { setSelectedId(t._id); setShowConfirm(true); }} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* CONFIRM DELETE MODAL */}
      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="text-rose-600" />
                <h3 className="font-bold text-lg">Delete Teacher?</h3>
              </div>

              <p className="text-sm text-slate-600 mb-6">
                This action cannot be undone.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 border rounded-lg"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteTeacher}
                  disabled={deleteLoading}
                  className="px-4 py-2 bg-rose-600 text-white rounded-lg"
                >
                  {deleteLoading ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST */}
      <AnimatePresence>
        {toast.message && (
          <motion.div
            className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl text-white shadow-lg
              ${toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"}`}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}

/* ---------------- HELPERS ---------------- */

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white p-5 rounded-2xl border flex gap-4">
    <div className="p-3 bg-slate-100 rounded-xl">{icon}</div>
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const StatusBadge = ({ status }) => (
  <span className={`px-2 py-1 rounded-full text-xs font-medium
    ${status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
    {status === "active" ? "Active" : "On Leave"}
  </span>
);

const ActionButton = ({ icon, color, onClick }) => {
  const colors = {
    amber: "bg-amber-100 text-amber-700",
    red: "bg-rose-100 text-rose-700",
    blue: "bg-indigo-100 text-indigo-700"
  };
  return (
    <button onClick={onClick} className={`p-2 rounded-lg ${colors[color]}`}>
      {icon}
    </button>
  );
};

const LoadingState = () => (
  <div className="p-20 text-center">
    <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
    <p className="mt-4 text-slate-500">Loading teachers...</p>
  </div>
);

const EmptyState = ({ search }) => (
  <div className="p-20 text-center">
    <UserStar size={40} className="mx-auto text-slate-400 mb-4" />
    <h3 className="font-bold">
      {search ? "No results found" : "No teachers added yet"}
    </h3>
  </div>
);