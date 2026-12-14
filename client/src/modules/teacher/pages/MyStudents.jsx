import React, { useState, useEffect } from "react";
import {
  Search,
  Mail,
  UserPlus,
  MoreVertical,
  Phone,
  ExternalLink,
  GraduationCap,
  Users,
  UserCheck,
} from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";
import { Link } from "react-router-dom";
import api from "../../../api/axiosInstance";

const MyStudents = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get("/students/getstudentDetails");
        if (res.data && res.data.success) {
          setStudents(Array.isArray(res.data.data) ? res.data.data : []);
        }
      } catch (error) {
        console.error("Error fetching students:", error);
        setStudents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const getStudentAvatar = (student) => {
    const name = encodeURIComponent(student.user?.name || "Student");
    const gender = student.gender?.toLowerCase();
    const base = `https://api.dicebear.com/7.x/not-avataaars/svg?seed=${name}`;

    if (gender === "male")
      return `${base}&top=shortHair,beardPure&face=variant01`;
    if (gender === "female")
      return `${base}&top=longHair,bobCut&face=variant03`;
    return base;
  };

  const filteredStudents = students.filter((student) =>
    student.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#f8fafc] p-6 lg:p-10">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                Student Roster
              </h1>
              <p className="text-slate-500 font-medium">
                Manage your active classroom members
              </p>
            </div>
            <Link
              to="/teacher/addstudent"
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-200 active:scale-95"
            >
              <UserPlus size={20} />
              Register Student
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard
              icon={<Users className="text-blue-500" />}
              label="Total Students"
              value={students.length}
              color="bg-blue-50"
            />
            <StatCard
              icon={<GraduationCap className="text-purple-500" />}
              label="Sections"
              value="04"
              color="bg-purple-50"
            />
            <StatCard
              icon={<UserCheck className="text-emerald-500" />}
              label="Avg Attendance"
              value="92%"
              color="bg-emerald-50"
            />
          </div>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search by student name..."
              className="w-full pl-12 pr-6 py-4 bg-white border-none shadow-sm ring-1 ring-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all text-slate-700"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
                      Student Info
                    </th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
                      Roll No.
                    </th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
                      Gender
                    </th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">
                      Contact
                    </th>
                    <th className="px-6 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {loading
                    ? [1, 2, 3, 4, 5].map((n) => (
                        <tr key={n} className="animate-pulse">
                          <td colSpan="5" className="px-6 py-4">
                            <div className="h-10 bg-slate-50 rounded-lg w-full"></div>
                          </td>
                        </tr>
                      ))
                    : filteredStudents.map((student) => (
                        <tr
                          key={student._id}
                          className="hover:bg-slate-50/50 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={getStudentAvatar(student)}
                                alt=""
                                className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200"
                              />
                              <div>
                                <p className="font-bold text-slate-800 leading-none mb-1">
                                  {student.user?.name}
                                </p>
                                <p className="text-xs text-slate-400 font-medium">
                                  {student.user?.email}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-black text-slate-700">
                              #{student.rollNumber || "---"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                                student.gender?.toLowerCase() === "male"
                                  ? "bg-blue-50 text-blue-600"
                                  : "bg-pink-50 text-pink-600"
                              }`}
                            >
                              {student.gender || "N/A"}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 text-slate-600">
                              <Phone size={14} className="text-slate-300" />
                              <span className="text-sm font-medium">
                                {student.guardianContact || "N/A"}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                to={`/teacher/student/${student._id}`}
                                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                                title="View Profile"
                              >
                                <ExternalLink size={18} />
                              </Link>
                              <button className="p-2 text-slate-400 hover:text-slate-600 rounded-xl transition-all">
                                <MoreVertical size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>

            {!loading && filteredStudents.length === 0 && (
              <div className="py-20 text-center">
                <Search size={40} className="mx-auto text-slate-200 mb-4" />
                <h3 className="text-xl font-bold text-slate-800">
                  No students found
                </h3>
                <p className="text-slate-400">
                  Try adjusting your search criteria.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
    <div className={`p-3 rounded-2xl ${color}`}>{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">
        {label}
      </p>
      <p className="text-xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

export default MyStudents;
