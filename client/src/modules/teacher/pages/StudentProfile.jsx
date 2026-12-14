import React, { useState, useEffect } from 'react';
import { BookOpen, Award, Mail, MapPin, Calendar, Loader2, User, School, Hash, Phone } from 'lucide-react';
import AppLayout from '../../../shared/layout/AppLayout';
import api from '../../../api/axiosInstance';
import { useParams } from 'react-router-dom';

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    const fetchStudentDetails = async () => {
      setLoading(true);
      try {
        const res = await api.get(`teachers/getSingleStudent/${id}`);
        setStudent(res.data?.data || res.data);
      } catch (error) {
        console.error("Error fetching student details:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchStudentDetails();
  }, [id]);

  if (loading) {
    return (
      <AppLayout>
        <div className="flex h-screen items-center justify-center bg-gray-50">
          <Loader2 className="animate-spin text-indigo-600" size={48} />
        </div>
      </AppLayout>
    );
  }

  if (!student) {
    return (
      <AppLayout>
        <div className="flex h-[60vh] flex-col items-center justify-center text-center p-12">
          <h3 className="text-xl font-semibold text-gray-800">Profile Not Found</h3>
        </div>
      </AppLayout>
    );
  }

  // Helper to handle populated user vs flat name
  const displayName = student.user?.name || student.name || "N/A";
  const displayEmail = student.user?.email || student.email || "N/A";

  return (
    <AppLayout>
      <div className="min-h-screen bg-gray-50 pb-12">
        {/* Top Header Banner */}
        <div className="h-48 bg-gradient-to-r from-indigo-600 to-purple-700 w-full"></div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: Profile Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                <div className="p-8 text-center">
                  <div className="relative inline-block">
                    <div className="w-32 h-32 bg-white p-1 rounded-full shadow-lg mx-auto">
                      <div className="w-full h-full bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 text-4xl font-black uppercase ring-4 ring-indigo-50">
                        {displayName.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-gray-900">{displayName}</h2>
                  <p className="text-indigo-600 font-semibold text-sm tracking-wide uppercase mt-1">
                    {student.classId?.name} - {student.classId?.section}
                  </p>
                  
                  <div className="mt-8 space-y-4 text-left border-t border-gray-50 pt-6">
                    <div className="flex items-center text-gray-600 group">
                      <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-indigo-50 transition-colors mr-3">
                        <Mail size={18} className="text-indigo-500" />
                      </div>
                      <span className="text-sm font-medium truncate">{displayEmail}</span>
                    </div>
                    <div className="flex items-center text-gray-600 group">
                      <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-indigo-50 transition-colors mr-3">
                        <Hash size={18} className="text-indigo-500" />
                      </div>
                      <span className="text-sm font-medium">Roll: {student.rollNumber || "N/A"}</span>
                    </div>
                    <div className="flex items-center text-gray-600 group">
                      <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-indigo-50 transition-colors mr-3">
                        <Calendar size={18} className="text-indigo-500" />
                      </div>
                      <span className="text-sm font-medium">DOB: {student.dob ? new Date(student.dob).toLocaleDateString() : 'N/A'}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-white rounded-3xl shadow-md p-6 border border-gray-100 flex justify-around items-center">
                <div className="text-center">
                  <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">Attendance</p>
                  <p className="text-xl font-bold text-gray-800">{student.attendance || '92'}%</p>
                </div>
                <div className="h-8 w-px bg-gray-100"></div>
                <div className="text-center">
                  <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">GPA</p>
                  <p className="text-xl font-bold text-indigo-600">{student.gpa || 'N/A'}</p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Details */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Personal Information Grid */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center mb-6">
                  <User className="text-indigo-600 mr-2" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">Student Particulars</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem label="Full Name" value={displayName} icon={<User size={16}/>} />
                  <DetailItem label="Guardian/Father" value={student.fatherName || "N/A"} icon={<School size={16}/>} />
                  <DetailItem label="Contact Number" value={student.guardianContact || "N/A"} icon={<Phone size={16}/>} />
                  <DetailItem label="Admission Date" value={new Date(student.createdAt).toLocaleDateString()} icon={<Calendar size={16}/>} />
                </div>
              </div>

              {/* Courses/Academic Progress */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <BookOpen className="text-indigo-600 mr-2" size={20} />
                    <h3 className="text-lg font-bold text-gray-800">Academic Records</h3>
                  </div>
                  <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                    Term 2024-25
                  </span>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-gray-400 text-xs uppercase tracking-wider border-b border-gray-50">
                        <th className="pb-3 font-semibold">Subject</th>
                        <th className="pb-3 font-semibold text-center">Grade</th>
                        <th className="pb-3 font-semibold text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {(student.courses || []).map((course, i) => (
                        <tr key={i} className="group hover:bg-gray-50 transition-colors">
                          <td className="py-4 font-medium text-gray-700">{course.name}</td>
                          <td className="py-4 text-center font-bold text-indigo-600">{course.grade}</td>
                          <td className="py-4 text-right">
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                              Completed
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {(!student.courses || student.courses.length === 0) && (
                    <p className="text-center text-gray-400 py-6 italic text-sm">No course data available.</p>
                  )}
                </div>
              </div>

              {/* Bio / Remarks */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                <div className="flex items-center mb-4">
                  <Award className="text-indigo-600 mr-2" size={20} />
                  <h3 className="text-lg font-bold text-gray-800">Teacher's Remarks & Bio</h3>
                </div>
                <p className="text-gray-600 leading-relaxed italic">
                  "{student.bio || "No specific remarks or biography added for this student."}"
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

// Reusable Detail Component
const DetailItem = ({ label, value, icon }) => (
  <div className="flex items-start space-x-3">
    <div className="mt-1 text-gray-400">{icon}</div>
    <div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">{label}</p>
      <p className="text-sm font-semibold text-gray-700">{value}</p>
    </div>
  </div>
);

export default StudentProfile;