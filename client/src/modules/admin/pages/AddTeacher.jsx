import { useState, useEffect } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import {
  ArrowLeft,
  UserPlus,
  GraduationCap,
  BookOpen,
  Image as ImageIcon
} from "lucide-react";

const AddTeacher = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });
  const [classes, setClasses] = useState([]);
  const [subjectsData, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    qualification: "",
    expertise: "",
    subject: "",
    experienceYears: "",
    salary: "",
    Phone: "",
    address: "",
    gender: "Male",
    joiningDate: "",
  });

  useEffect(() => {
    fetchClasses();
    fetchSubjects();
  }, []);

  const fetchClasses = async () => {
    try {
      const res = await api.get("/classes/all-classes");
      setClasses(res.data?.findAllClass || []);
    } catch (err) {
      console.error("Error fetching classes:", err);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/subject/all-subjects");
      setSubjects(res.data?.subjects || []);
    } catch (error) {
      console.error("Error fetching subjects:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "assignedClass") {
      setForm({ ...form, assignedClass: value ? [value] : [] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject) return setMsg({ text: "Subject is required", type: "error" });


    setLoading(true);
    setMsg({ text: "", type: "" });

    try {
      await api.post("/admin/create-teacher", form);
      setMsg({ text: "Teacher profile created successfully 🎉", type: "success" });
      setTimeout(() => navigate("/admin/teachers"), 1500);
    } catch (error) {
      setMsg({
        text: error.response?.data?.message || "Check all fields and try again ❌",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="min-h-screen bg-slate-50/50 p-4 md:p-8">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Directory</span>
          </button>
          <div className="text-right">
            <h1 className="text-2xl font-bold text-slate-800">Add New Teacher</h1>
            <p className="text-sm text-slate-500">Register a new faculty member to the system</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-0 bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
          
          {/* LEFT SIDE: IMAGE/DECOR */}
          <div className="lg:col-span-4 relative hidden lg:block">
            <img 
              src="https://images.pexels.com/photos/3380826/pexels-photo-3380826.jpeg" 
              alt="Teacher" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 via-indigo-900/20 to-transparent flex flex-col justify-end p-8 text-white">
              <div className="bg-white/20 backdrop-blur-md p-6 rounded-2xl border border-white/30">
                <GraduationCap className="mb-4" size={40} />
                <h2 className="text-2xl font-bold mb-2">Empower Education</h2>
                <p className="text-indigo-50 text-sm leading-relaxed">
                  Join our faculty of dedicated educators. Set up professional profiles and manage academic assignments with ease.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: FORM */}
          <div className="lg:col-span-8 p-8 md:p-12 overflow-y-auto max-h-[85vh]">
            <motion.form 
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <AnimatePresence>
                {msg.text && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className={`p-4 mb-8 text-sm font-semibold rounded-xl border ${
                      msg.type === "success"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {msg.text}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                <Input label="Full Name" name="name" placeholder="e.g. John Doe" value={form.name} onChange={handleChange} required />
                <Input label="Email Address" name="email" type="email" placeholder="john@school.com" value={form.email} onChange={handleChange} required />
                <Input label="Secure Password" name="password" type="password" placeholder="••••••••" value={form.password} onChange={handleChange} required />
                <Input label="Phone Number" name="Phone" placeholder="+1 (555) 000-0000" value={form.Phone} onChange={handleChange} />
                <Input label="Date of Birth" name="dob" type="date" value={form.dob} onChange={handleChange} required />

                <Select
                  label="Gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  options={["Male", "Female", "Other"]}
                />

                <CustomSelect
                  label="Primary Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  options={subjectsData}
                  placeholder="Select Subject"
                />


                <Input label="Qualification" name="qualification" placeholder="e.g. M.Sc. Mathematics" value={form.qualification} onChange={handleChange} />
                <Input label="Area of Expertise" name="expertise" placeholder="e.g. Calculus, Algebra" value={form.expertise} onChange={handleChange} required />
                <Input label="Experience (Years)" type="number" name="experienceYears" value={form.experienceYears} onChange={handleChange} />
                <Input label="Proposed Salary" type="number" name="salary" placeholder="0.00" value={form.salary} onChange={handleChange} />
              </div>

              <div className="mt-6">
                <label className="block text-xs font-bold mb-2 text-slate-500 uppercase tracking-wider">
                  Residential Address
                </label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter full home address..."
                  className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
                />
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {loading ? "Processing..." : <><UserPlus size={18} /> Create Teacher Profile</>}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="px-8 py-4 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl font-semibold transition-all"
                >
                  Cancel
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

/* --- Refined Sub-components --- */

const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-xs font-bold mb-2 text-slate-500 uppercase tracking-wider">
      {label} {props.required && <span className="text-red-500">*</span>}
    </label>
    <input
      {...props}
      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
    />
  </div>
);

const Select = ({ label, options = [], ...props }) => (
  <div>
    <label className="block text-xs font-bold mb-2 text-slate-500 uppercase tracking-wider">
      {label}
    </label>
    <select
      {...props}
      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none appearance-none"
    >
      {options.map((op, i) => (
        <option key={i} value={op}>{op}</option>
      ))}
    </select>
  </div>
);

const CustomSelect = ({ label, options, placeholder, isClass, ...props }) => (
  <div>
    <label className="block text-xs font-bold mb-2 text-slate-500 uppercase tracking-wider">
      {label} *
    </label>
    <select
      {...props}
      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
    >
      <option value="">{placeholder}</option>
      {options.map((item) => (
        <option key={item._id} value={isClass ? item._id : item.name}>
          {isClass ? `${item.name} - ${item.section}` : item.name}
        </option>
      ))}
    </select>
  </div>
);

export default AddTeacher;