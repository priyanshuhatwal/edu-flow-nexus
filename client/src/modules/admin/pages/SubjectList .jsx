import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  BookOpen,
  PlusCircle,
  SquarePen,
  Trash,
  Search,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";

/* =====================
        TOAST
===================== */
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className={`
          fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 
          px-4 sm:px-6 py-3 sm:py-4 rounded-xl shadow-2xl
          text-white font-medium flex items-center gap-3 max-w-[90vw] sm:max-w-md
          ${
            type === "success"
              ? "bg-gradient-to-r from-green-600 to-green-700"
              : "bg-gradient-to-r from-red-600 to-red-700"
          }
        `}
      >
        {type === "success" ? (
          <BookOpen size={18} />
        ) : (
          <AlertTriangle size={18} />
        )}
        <span className="text-sm sm:text-base">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-white/80 hover:text-white transition text-lg"
          aria-label="Close toast"
        >
          ✕
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

/* =====================
      CONFIRM MODAL
===================== */
const ConfirmModal = ({ visible, onCancel, onConfirm, loading }) => {
  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={onCancel}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle size={24} className="text-red-600" />
            <h3 className="text-xl font-semibold text-gray-900">
              Delete Subject?
            </h3>
          </div>
          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            This action cannot be undone. All associated chapters and data will be permanently removed.
          </p>
          <div className="flex flex-col sm:flex-row justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-5 py-2.5 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition order-2 sm:order-1"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="px-5 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:opacity-50 order-1 sm:order-2"
            >
              {loading && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {loading ? "Deleting..." : "Delete Subject"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* =====================
      SUBJECT LIST
===================== */
export default function SubjectList() {
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "" });
  const [deleteLoading, setDeleteLoading] = useState(false);

  const navigate = useNavigate();

  const showToast = (msg, type = "success") => {
    setToast({ message: msg, type });
  };

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const res = await api.get("/subject/all-subjects");
      setSubjects(res.data.subjects || []);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      showToast("Failed to load subjects", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleDelete = async () => {
    if (!selectedId) return;
    setDeleteLoading(true);
    try {
      await api.delete(`/subject/${selectedId}`);
      setSubjects((prev) => prev.filter((s) => s._id !== selectedId));
      showToast("Subject deleted successfully");
      setShowConfirm(false);
      setSelectedId(null);
    } catch (err) {
      showToast("Failed to delete subject", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const filteredSubjects = subjects.filter((s) =>
    (s.name || s.subjectName || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto mt-20">
        {/* Header */}
        <div className="flex flex-col gap-6 mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Subjects
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">
                Manage and organize all subjects in your school
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/addsubject")}
              className="
                flex items-center justify-center gap-2
                px-5 sm:px-6 py-2.5 sm:py-3 
                bg-blue-600 hover:bg-blue-700 active:bg-blue-800
                text-white rounded-xl font-medium shadow-md transition-all
                w-full sm:w-auto
              "
            >
              <PlusCircle size={18} />
              Add Subject
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search subjects by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-full pl-10 pr-4 py-3 rounded-xl 
                border border-gray-300 bg-white
                focus:border-blue-500 focus:ring-2 focus:ring-blue-200/30
                outline-none transition-all shadow-sm
                text-gray-700 placeholder-gray-400
              "
            />
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[50vh]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : filteredSubjects.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-12 text-center shadow-sm">
            <BookOpen size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl sm:text-2xl font-medium text-gray-700 mb-3">
              {search ? "No matching subjects" : "No subjects yet"}
            </h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto text-sm sm:text-base">
              {search
                ? "Try a different search term"
                : "Start by adding a new subject to your curriculum"}
            </p>
            {!search && (
              <button
                onClick={() => navigate("/admin/addsubject")}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Add Your First Subject
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            <AnimatePresence>
              {filteredSubjects.map((subject, index) => (
                <motion.div
                  key={subject._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-xl hover:border-blue-300 transition-all duration-300 group"
                >
                  <Link
                    to={`/admin/SubjectDetails/${subject._id}`}
                    className="block"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                        <BookOpen size={22} className="sm:size-24" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 truncate group-hover:text-blue-700 transition">
                          {subject.name || subject.subjectName}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Code: {subject.code || "—"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                        {subject.chapters?.length || 0} Chapters
                      </span>
                      <ChevronRight
                        className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
                        size={20}
                      />
                    </div>
                  </Link>

                  <div className="mt-5 sm:mt-6 flex justify-end gap-2">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/admin/Subjectedit/${subject._id}`);
                      }}
                      className="p-2.5 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition"
                      title="Edit subject"
                      aria-label="Edit subject"
                    >
                      <SquarePen size={18} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedId(subject._id);
                        setShowConfirm(true);
                      }}
                      className="p-2.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition"
                      title="Delete subject"
                      aria-label="Delete subject"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        visible={showConfirm}
        onCancel={() => {
          setShowConfirm(false);
          setSelectedId(null);
        }}
        onConfirm={handleDelete}
        loading={deleteLoading}
      />

      {/* Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "" })}
      />
    </AppLayout>
  );
}