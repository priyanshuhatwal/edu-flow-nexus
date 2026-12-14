import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import { Mail, Phone, Building } from "lucide-react";

const EditTeacher = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    qualification: "",
    subject: "",
    experienceYears: "",
    phone: "",
    salary: "",
    gender: "",
    joiningDate: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        const res = await api.get(`/users/teachers/${id}`);
        const t = res.data.teacher;

        setForm({
          name: t.name,
          email: t.email,
          qualification: t.details?.qualification || "",
          subject: t.details?.subject || "",
          experienceYears: t.details?.experienceYears || "",
          phone: t.details?.phone || "",
          salary: t.details?.salary || "",
          gender: t.details?.gender || "",
          joiningDate: t.details?.joiningDate?.split("T")[0] || "",
          address: t.details?.address || "",
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTeacher();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/teacher/${id}`, form);
      setMsg("Teacher updated successfully ✔");
      setTimeout(() => navigate("/teachers"), 1200);
    } catch {
      setMsg("Update failed ❌");
    }
  };

  return (
    <AppLayout>
      <div className="p-6">

        {/* PAGE TITLE */}
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Edit Teacher
        </h1>

        {msg && (
          <div
            className={`mb-5 p-3 rounded-lg text-center font-medium ${
              msg.includes("success")
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {msg}
          </div>
        )}

        {loading ? (
          <p className="text-gray-500">Loading…</p>
        ) : (
          <form className="grid grid-cols-1 xl:grid-cols-3 gap-8" onSubmit={handleSubmit}>

            {/* LEFT PROFILE */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white border border-gray-200 p-8 rounded-xl shadow-sm flex flex-col items-center text-center"
            >
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-5xl text-white font-bold">
                {form.name?.charAt(0)?.toUpperCase()}
              </div>

              <h2 className="text-xl text-gray-800 mt-4 font-semibold">
                {form.name}
              </h2>

              <p className="text-gray-500 mb-4 text-sm">
                {form.subject || "Subject Not Assigned"}
              </p>

              <div className="w-full h-px bg-gray-200 my-4"></div>

              <div className="w-full space-y-3 text-left">
                <ProfileItem icon={<Mail size={18} />} label={form.email} />
                <ProfileItem icon={<Phone size={18} />} label={form.phone || "No phone"} />
                <ProfileItem icon={<Building size={18} />} label={`Salary: ₹${form.salary || "N/A"}`} />
              </div>

              <div className="mt-8 grid grid-cols-3 w-full text-center gap-3">
                <Stat num="5+" label="Classes" />
                <Stat num={`${form.experienceYears || 0}+`} label="Years" />
                <Stat num="97%" label="Rating" />
              </div>
            </motion.div>

            {/* PERSONAL DETAILS */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm space-y-6"
            >
              <h2 className="text-lg font-semibold text-blue-600">
                Personal Details
              </h2>

              <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />
              <DisabledInput label="Email Address" value={form.email} />
              <Input label="Phone Number" name="phone" value={form.phone} onChange={handleChange} />

              <Select
                label="Gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
                options={[
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                ]}
              />

              <Input label="Address" name="address" value={form.address} onChange={handleChange} />
            </motion.div>

            {/* PROFESSIONAL DETAILS */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm space-y-6"
            >
              <h2 className="text-lg font-semibold text-indigo-600">
                Professional Details
              </h2>

              <Input label="Qualification" name="qualification" value={form.qualification} onChange={handleChange} />
              <Input label="Subject" name="subject" value={form.subject} onChange={handleChange} />
              <Input label="Experience (Years)" type="number" name="experienceYears" value={form.experienceYears} onChange={handleChange} />
              <Input label="Salary (₹)" type="number" name="salary" value={form.salary} onChange={handleChange} />
              <Input label="Joining Date" type="date" name="joiningDate" value={form.joiningDate} onChange={handleChange} />

              <motion.button
                whileTap={{ scale: 0.96 }}
                className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg font-semibold mt-4"
              >
                Save Changes
              </motion.button>
            </motion.div>
          </form>
        )}
      </div>
    </AppLayout>
  );
};

export default EditTeacher;

/* ================= REUSABLE ================= */

const Input = ({ label, ...props }) => (
  <div>
    <label className="text-sm text-gray-600 mb-1 block">{label}</label>
    <input
      {...props}
      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

const DisabledInput = ({ label, value }) => (
  <div>
    <label className="text-sm text-gray-600 mb-1 block">{label}</label>
    <input
      disabled
      value={value}
      className="w-full p-3 rounded-lg border border-gray-300 bg-gray-100 text-gray-500 cursor-not-allowed"
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="text-sm text-gray-600 mb-1 block">{label}</label>
    <select
      {...props}
      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500"
    >
      <option value="">Select {label}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  </div>
);

const ProfileItem = ({ icon, label }) => (
  <div className="flex items-center gap-3 text-gray-700 text-sm">
    <span className="text-blue-600">{icon}</span>
    <p>{label}</p>
  </div>
);

const Stat = ({ num, label }) => (
  <div>
    <p className="text-xl font-bold text-blue-600">{num}</p>
    <p className="text-gray-500 text-xs">{label}</p>
  </div>
);
