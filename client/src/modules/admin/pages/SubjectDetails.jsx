import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import {
  BookOpen,
  Layers,
  SquarePen,
  ArrowLeft,
  User,
  School,
  Hash,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

export default function SubjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSubject = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/subject/subject/${id}`);
      let data = res.data.subject || res.data.data || res.data || null;

      // Ensure chapters is always an array
      if (data && !Array.isArray(data.chapters)) {
        data.chapters = data.chapters ? [data.chapters] : [];
      }

      setSubject(data);
    } catch (err) {
      console.error("Error fetching subject:", err);
      setError("Failed to load subject details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubject();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-600">Loading subject details...</p>
          </div>
        </div>
      </AppLayout>
    );
  }

  // Error / Not Found State
  if (error || !subject) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <AlertCircle size={64} className="text-red-500 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            {error || "Subject not found"}
          </h2>
          <p className="text-gray-600 mb-6 max-w-md">
            The subject you're looking for might have been removed or is temporarily unavailable.
          </p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Go Back
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6 lg:p-10 max-w-7xl mx-auto">
        {/* Header with Back & Edit */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 transition"
              aria-label="Go back"
            >
              <ArrowLeft size={22} />
            </button>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                {subject.name}
              </h1>
              <p className="text-gray-600 mt-1">
                Detailed overview of the subject and its chapters
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/admin/Subjectedit/${subject._id}`)}
            className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium shadow-md transition"
          >
            <SquarePen size={18} />
            Edit Subject
          </button>
        </div>

        {/* Subject Overview Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 lg:p-8 mb-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
            <BookOpen className="text-blue-600" size={28} />
            Subject Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <InfoCard icon={<BookOpen />} label="Subject Name" value={subject.name} />
            <InfoCard icon={<Hash />} label="Subject Code" value={subject.code || "—"} />
            <InfoCard icon={<School />} label="Academic Year" value={subject.academicYear || "—"} />
            <InfoCard icon={<Layers />} label="Board / Curriculum" value={subject.boards || "—"} />
            <InfoCard icon={<User />} label="Assigned Teacher" value={subject.teacherName || "Not Assigned"} />
            <InfoCard
              icon={<Layers />}
              label="Total Chapters"
              value={
                <span className="text-3xl font-bold text-blue-600">
                  {subject.chapters?.length || 0}
                </span>
              }
            />
          </div>
        </div>

        {/* Chapters Section */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Layers className="text-indigo-600" size={28} />
              Chapters
            </div>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {subject.chapters?.length || 0} chapter{subject.chapters?.length !== 1 ? "s" : ""}
            </span>
          </h2>

          {subject.chapters?.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-12 text-center">
              <BookOpen size={56} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-medium text-gray-700 mb-2">
                No chapters added yet
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Start organizing this subject by adding chapters and topics.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {subject.chapters.map((chapter, index) => (
                  <motion.div
                    key={chapter._id || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl hover:border-blue-300 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                          {chapter.chapterNumber}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition">
                            {chapter.chapterName}
                          </h3>
                          <p className="text-sm text-gray-500 mt-1">
                            Chapter {chapter.chapterNumber}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={20} />
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

// Reusable Info Card (Light Theme)
const InfoCard = ({ icon, label, value }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 hover:bg-gray-100 hover:border-blue-300 transition-all group">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-blue-100 rounded-lg text-blue-600 group-hover:bg-blue-200 transition">
        {icon}
      </div>
      <div>
        <p className="text-xs text-gray-600 uppercase tracking-wider">{label}</p>
        <p className="text-lg font-semibold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  </div>
);