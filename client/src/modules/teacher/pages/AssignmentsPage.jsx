import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Plus,
  Calendar,
  Clock,
  CheckCircle2,
  FileText,
  Eye,
  Pencil,
  Trash2,
  AlertCircle,
  Filter,
} from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";
import api from "../../../api/axiosInstance";

const Assignments = () => {
  const navigate = useNavigate();

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // all | published | drafts | upcoming | past

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        setLoading(true);
        const res = await api.get("/assingment/all"); // ← adjust endpoint
        setAssignments(res.data?.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load assignments. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  const filteredAssignments = assignments.filter((ass) => {
    if (filter === "all") return true;
    if (filter === "published") return ass.isPublished;
    if (filter === "drafts") return !ass.isPublished;
    if (filter === "upcoming") {
      return ass.isPublished && new Date(ass.dueDate) > new Date();
    }
    if (filter === "past") {
      return ass.isPublished && new Date(ass.dueDate) <= new Date();
    }
    return true;
  });

  const getStatusBadge = (assignment) => {
    if (!assignment.isPublished) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
          <Clock size={14} /> Draft
        </span>
      );
    }

    const due = new Date(assignment.dueDate);
    const now = new Date();

    if (due > now) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle2 size={14} /> Active
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
          <Calendar size={14} /> Past Due
        </span>
      );
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50/60">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white border-b shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-indigo-600" />
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                Assignments
              </h1>
            </div>

            <button
              onClick={() => navigate("/teacher/newAssignments")}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Plus size={18} />
              New Assignment
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {[
              { value: "all", label: "All" },
              { value: "published", label: "Published" },
              { value: "drafts", label: "Drafts" },
              { value: "upcoming", label: "Upcoming" },
              { value: "past", label: "Past" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                  filter === item.value
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Loading / Error / Empty */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-red-500 mb-3" />
              <p className="text-red-800">{error}</p>
            </div>
          ) : filteredAssignments.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10 text-center">
              <FileText className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No assignments found
              </h3>
              <p className="text-gray-600 mb-6">
                {filter === "all"
                  ? "You haven't created any assignments yet."
                  : `No ${filter} assignments.`}
              </p>
              <button
                onClick={() => navigate("/teacher/assignments/new")}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                <Plus size={18} />
                Create your first assignment
              </button>
            </div>
          ) : (
            /* Assignment Cards */
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredAssignments.map((ass) => (
                <div
                  key={ass._id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">
                          {ass.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {ass.subject} • {ass.classGrade}
                        </p>
                      </div>
                      {getStatusBadge(ass)}
                    </div>

                    <div className="space-y-3 text-sm text-gray-600 mb-5">
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>Due: {formatDate(ass.dueDate)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText size={16} />
                        <span>Total Marks: {ass.totalMarks || "—"}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t pt-4 mt-4">
                      <div className="text-xs text-gray-500">
                        Created: {formatDate(ass.createdAt)}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => navigate(`/teacher/assignments/view/${ass._id}`)}
                          className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => navigate(`/teacher/assignments/${ass._id}/edit`)}
                          className="p-2 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          // onClick={() => handleDelete(ass._id)}
                          className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default Assignments;