import { useState, useEffect } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import api from "../../../api/axiosInstance";
import { useNavigate, useParams } from "react-router-dom";

const EditSubject = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    description: "",
    academicYear: "",
    boards: "",
    periodsPerWeek: "",
    defaultSchedule: "",
    totalMarks: "",
    passingMarks: "",
    gradingType: "",
    classId: "",
    chapters: {
      chapterNumber: "",
      chapterName: "",
    },
  });

  const [classes, setClasses] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  /* FETCH CLASSES */
  useEffect(() => {
    const fetchClasses = async () => {
      const res = await api.get("/classes/all-classes");
      setClasses(res.data.findAllClass || []);
    };
    fetchClasses();
  }, []);

  /* FETCH SUBJECT */
  useEffect(() => {
    const fetchSubject = async () => {
      const res = await api.get(`/subject/subject/${id}`);
      const data = res.data.subject || res.data;

      setForm({
        name: data.name || "",
        description: data.description || "",
        academicYear: data.academicYear || "",
        boards: data.boards || "",
        periodsPerWeek: data.periodsPerWeek || "",
        defaultSchedule: data.defaultSchedule || "",
        totalMarks: data.totalMarks || "",
        passingMarks: data.passingMarks || "",
        gradingType: data.gradingType || "",
        classId: data.classId || "",
        chapters: {
          chapterNumber: data.chapters?.[0]?.chapterNumber || "",
          chapterName: data.chapters?.[0]?.chapterName || "",
        },
      });
    };
    fetchSubject();
  }, [id]);

  /* HANDLE INPUT */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "chapterNumber" || name === "chapterName") {
      setForm({
        ...form,
        chapters: { ...form.chapters, [name]: value },
      });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  /* SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      await api.put(`/subject/update/${id}`, form);
      setMsg("Subject updated successfully ✔");
      setTimeout(() => navigate("/SubjectList"), 1200);
    } catch (error) {
      setMsg("Update failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">

        {/* LEFT INFO */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Edit Subject
          </h1>

          <p className="text-gray-600 mb-6">
            Update subject information, chapters, and grading structure.
          </p>

          <ul className="space-y-3 text-gray-600">
            {[
              "Update subject name & description",
              "Change class & academic year",
              "Modify chapter details",
              "Adjust grading & marks",
            ].map((i, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-blue-600 font-bold">✔</span> {i}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-6"
        >
          {msg && (
            <p
              className={`col-span-2 p-3 rounded-md text-center font-medium ${
                msg.includes("success")
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {msg}
            </p>
          )}

          <h2 className="col-span-2 text-lg font-semibold text-blue-600">
            Subject Details
          </h2>

          <Input label="Subject Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Description" name="description" value={form.description} onChange={handleChange} />

          <Select
            label="Class"
            name="classId"
            value={form.classId}
            onChange={handleChange}
            options={classes.map((c) => ({
              label: `${c.name} ${c.section}`,
              value: c._id,
            }))}
          />

          <Select
            label="Academic Year"
            name="academicYear"
            value={form.academicYear}
            onChange={handleChange}
            options={["2024-25", "2025-26", "2026-27"]}
          />

          <Select
            label="Board"
            name="boards"
            value={form.boards}
            onChange={handleChange}
            options={["CBSE", "RBSE"]}
          />

          <Input label="Periods / Week" type="number" name="periodsPerWeek" value={form.periodsPerWeek} onChange={handleChange} />
          <Select label="Schedule Day" name="defaultSchedule" value={form.defaultSchedule} onChange={handleChange} options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]} />
          <Input label="Total Marks" type="number" name="totalMarks" value={form.totalMarks} onChange={handleChange} />
          <Input label="Passing Marks" type="number" name="passingMarks" value={form.passingMarks} onChange={handleChange} />

          <Select
            label="Grading Type"
            name="gradingType"
            value={form.gradingType}
            onChange={handleChange}
            options={["MARKS", "GRADE", "BOTH"]}
          />

          <h2 className="col-span-2 text-lg font-semibold text-indigo-600 mt-4">
            Chapter Details
          </h2>

          <Input label="Chapter Number" type="number" name="chapterNumber" value={form.chapters.chapterNumber} onChange={handleChange} />
          <Input label="Chapter Name" name="chapterName" value={form.chapters.chapterName} onChange={handleChange} />

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold"
          >
            {loading ? "Updating..." : "Update Subject"}
          </motion.button>
        </motion.form>
      </div>
    </AppLayout>
  );
};

/* ================= REUSABLE INPUT ================= */
const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm text-gray-600 mb-1">{label}</label>
    <input
      {...props}
      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

/* ================= REUSABLE SELECT ================= */
const Select = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block text-sm text-gray-600 mb-1">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Select</option>
      {options.map((op) => (
        <option key={op.value || op} value={op.value || op}>
          {op.label || op}
        </option>
      ))}
    </select>
  </div>
);

export default EditSubject;
