import React, { useState, useEffect } from "react";
import api from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import { ArrowLeft, Save, ShieldCheck } from "lucide-react";

export default function AddStudent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [classData, setClassData] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    dob: "",
    admissionNumber: "",
    rollNumber: "",
    section: "",
    classId: "",
    guardianName: "",
    guardianContact: "",
    address: "",
  });

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await api.get("/teachers/getClassTeacher");
        // Accessing the nested array based on your provided snippets
        const classes = res.data?.getClass;
        
        setClassData(classes);
      } catch (error) {
        console.error("Class load failed", error.response);
        setMsg({ text: "Failed to load classes", type: "error" });
      }
    };
    fetchClasses();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/admin/create-student", form);
      setMsg({ text: "Profile created successfully", type: "success" });
      setTimeout(() => navigate("/teacher/mystudents"), 1500);
    } catch (error) {
      setMsg({
        text: error.response?.data?.message || "Error saving profile",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#FDFDFD] text-slate-900">
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="text-slate-400 hover:text-slate-900 transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-sm font-semibold tracking-tight">
                Create New Student
              </h1>
            </div>
            <button
              form="student-form"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 shadow-sm disabled:opacity-50"
            >
              {loading ? (
                "Saving..."
              ) : (
                <>
                  <Save size={16} /> Save Student
                </>
              )}
            </button>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-8 py-12">
          {msg.text && (
            <div
              className={`mb-8 p-4 rounded-lg border text-sm font-medium ${
                msg.type === "success"
                  ? "bg-emerald-50 border-emerald-100 text-emerald-800"
                  : "bg-red-50 border-red-100 text-red-800"
              }`}
            >
              {msg.text}
            </div>
          )}

          <form
            id="student-form"
            onSubmit={handleSubmit}
            className="space-y-12"
          >
            <FormRow
              title="Personal Information"
              description="The student's legal name and identity details."
            >
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Johnson"
                />
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="alex.j@school.com"
                />
                <Input
                  label="Password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                />
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-sm outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="">Select...</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <Input
                  label="Date of Birth"
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleChange}
                />
              </div>
            </FormRow>

            <hr className="border-slate-100" />

            <FormRow
              title="Academic Records"
              description="Assigned class and school identification numbers."
            >
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Admission Number"
                  name="admissionNumber"
                  value={form.admissionNumber}
                  onChange={handleChange}
                />
                <Input
                  label="Roll Number"
                  name="rollNumber"
                  value={form.rollNumber}
                  onChange={handleChange}
                />
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                    Assigned Class & Section
                  </label>
                  <select
                    name="classId"
                    value={form.classId}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-sm outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value="">Select a class...</option>
                    {classData.map((cls) => (
                      <option key={cls._id} value={cls.classId?._id || cls._id}>
                        {/* Check for nested classId object structure */}
                        {cls.classId?.name || "Unknown Class"} — Section{" "}
                        {cls.classId?.section || "N/A"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </FormRow>

            <hr className="border-slate-100" />

            <FormRow
              title="Guardian & Address"
              description="Primary contact information for emergencies."
            >
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Guardian Name"
                  name="guardianName"
                  value={form.guardianName}
                  onChange={handleChange}
                />
                <Input
                  label="Contact Phone"
                  name="guardianContact"
                  value={form.guardianContact}
                  onChange={handleChange}
                />
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                    Residential Address
                  </label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-sm outline-none focus:border-indigo-500 transition-colors resize-none"
                  />
                </div>
              </div>
            </FormRow>

            <div className="pt-8 flex items-center justify-between border-t border-slate-100">
              <div className="flex items-center gap-2 text-slate-400">
                <ShieldCheck size={16} />
                <span className="text-[11px] font-medium uppercase tracking-wider">
                  Secure Enrollment Portal
                </span>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-slate-900 text-white px-10 py-2.5 rounded-lg text-sm font-semibold hover:bg-black transition-all shadow-sm disabled:opacity-50"
              >
                {loading ? "Saving..." : "Create Profile"}
              </button>
            </div>
          </form>
        </main>
      </div>
    </AppLayout>
  );
}

const FormRow = ({ title, description, children }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <div className="col-span-1">
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
        {description}
      </p>
    </div>
    <div className="col-span-2">{children}</div>
  </div>
);

const Input = ({ label, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-tight ml-0.5">
      {label}
    </label>
    <input
      {...props}
      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 transition-all placeholder:text-slate-300"
    />
  </div>
);
