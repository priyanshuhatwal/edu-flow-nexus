import React, { useState, useEffect } from 'react';
import AppLayout from '../../../shared/layout/AppLayout';
import {
  LuArrowLeft,
  LuSave,
  LuUser,
  LuBookOpen,
  LuClipboardCheck,
  LuChevronDown
} from "react-icons/lu";
import api from '../../../api/axiosInstance';

const AddMarks = () => {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    studentId: '',
    semester: 'Spring 2026',
    marks: [
      { subject: 'Mathematics', code: 'MT-402', score: '' },
      { subject: 'Physics', code: 'PH-109', score: '' },
      { subject: 'Computer Science', code: 'CS-201', score: '' }
    ]
  });

  // Fetch Students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get("/teachers/getMyStudents");
        setStudents(res.data?.students || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStudents();
  }, []);

  // Student Change
  const handleStudentChange = (e) => {
    setFormData({
      ...formData,
      studentId: e.target.value
    });
  };

  // Marks Change
  const handleScoreChange = (index, value) => {
    const newMarks = [...formData.marks];
    newMarks[index].score = value;
    setFormData({ ...formData, marks: newMarks });
  };

  // Submit Marks
  const handleSubmit = async () => {

    if (!formData.studentId) {
      alert("Please select a student");
      return;
    }

    const emptyMarks = formData.marks.some(m => m.score === "");
    if (emptyMarks) {
      alert("Please fill all subject marks");
      return;
    }

    try {

      const payload = {
        student: formData.studentId,
        semester: formData.semester,
        examMode: "exam",
        subjects: formData.marks.map(item => ({
          subjectName: item.subject,
          courseCode: item.code,
          marks: Number(item.score)
        }))
      };

      const res = await api.post("/marks/addMark", payload);

      alert("Marks saved successfully");

      // Reset form
      setFormData({
        studentId: '',
        semester: 'Spring 2026',
        marks: [
          { subject: 'Mathematics', code: 'MT-402', score: '' },
          { subject: 'Physics', code: 'PH-109', score: '' },
          { subject: 'Computer Science', code: 'CS-201', score: '' }
        ]
      });

      console.log(res.data);

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to save marks");
    }
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto p-4 md:p-8 font-sans">

        {/* HEADER */}
        <div className="mb-8">
          <button className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-semibold text-sm mb-4">
            <LuArrowLeft className="w-4 h-4" />
            Back to Results
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-gray-900 tracking-tight">Add Marks</h1>
              <p className="text-gray-500 font-medium">Input student performance for the current session</p>
            </div>

            <button
              onClick={handleSubmit}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
            >
              <LuSave className="w-5 h-5" />
              Save Marks
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT SIDE */}
          <div className="lg:col-span-1 space-y-6">

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-indigo-600">
                <LuUser className="w-5 h-5" />
                <h2 className="font-bold">Student Info</h2>
              </div>

              <div className="space-y-4">

                {/* Student Select */}
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">
                    Select Student
                  </label>

                  <div className="relative">
                    <select
                      value={formData.studentId}
                      onChange={handleStudentChange}
                      className="w-full p-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-semibold appearance-none focus:ring-2 focus:ring-indigo-500/10 outline-none cursor-pointer"
                    >
                      <option value="">Select Student...</option>

                      {students.map((student) => (
                        <option key={student._id} value={student._id}>
                          {student.user?.name} - {student.classId?.name}{student.classId?.section}
                        </option>
                      ))}

                    </select>

                    <LuChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* Semester */}
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1">
                    Semester
                  </label>

                  <input
                    type="text"
                    readOnly
                    value={formData.semester}
                    className="w-full p-3 bg-gray-100 border-transparent rounded-xl text-sm font-semibold text-gray-500"
                  />
                </div>

              </div>
            </div>

            {/* Info Card */}
            <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
              <p className="text-xs text-amber-700 leading-relaxed font-medium">
                Ensure all marks are out of 100. Decimal values are accepted for internal assessments.
              </p>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-2">

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <LuBookOpen className="w-5 h-5 text-indigo-600" />
                  <h2 className="font-bold text-gray-800">Subject-wise Score</h2>
                </div>

                <span className="text-[10px] font-black bg-white px-2 py-1 rounded border border-gray-200 text-gray-400 uppercase tracking-widest">
                  Exam Mode
                </span>
              </div>

              <div className="p-6 space-y-4">

                {formData.marks.map((item, index) => (

                  <div
                    key={index}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-100 transition-all group"
                  >

                    <div>
                      <h3 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">
                        {item.subject}
                      </h3>
                      <p className="text-xs text-gray-400 font-medium">
                        Course Code: {item.code}
                      </p>
                    </div>

                    <div className="mt-3 sm:mt-0 flex items-center gap-3">

                      <input
                        type="number"
                        placeholder="00"
                        className="w-20 p-2.5 bg-white border border-gray-200 rounded-lg text-center font-black text-lg text-indigo-600 focus:ring-4 focus:ring-indigo-500/10 outline-none"
                        value={item.score}
                        onChange={(e) =>
                          handleScoreChange(index, e.target.value)
                        }
                      />

                      <span className="text-gray-300 font-bold">/</span>
                      <span className="text-gray-400 font-bold">100</span>

                      <LuClipboardCheck
                        className={`w-5 h-5 transition-colors ${
                          item.score ? 'text-emerald-500' : 'text-gray-200'
                        }`}
                      />

                    </div>

                  </div>

                ))}

              </div>

              <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100">
                <p className="text-xs text-center text-gray-400 font-medium italic">
                  Changes will be drafted until you click the Save button above.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </AppLayout>
  );
};

export default AddMarks;

