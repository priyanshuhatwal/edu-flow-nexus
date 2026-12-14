import { useState, useEffect } from "react";
import AppLayout from "../../../shared/layout/AppLayout";
import { motion } from "framer-motion";
import api from "../../../api/axiosInstance";
import { useNavigate } from "react-router-dom";

const AddSubject = () => {
  const navigate = useNavigate();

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
      try {
        const res = await api.get("/classes/all-classes");
        setClasses(res.data.findAllClass || []);
      } catch (error) {
        console.log("Class fetch error:", error);
      }
    };
    fetchClasses();
  }, []);

  /* HANDLE CHANGE */
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "chapterNumber" || name === "chapterName") {
      setForm({
        ...form,
        chapters: {
          ...form.chapters,
          [name]: value,
        },
      });
      return;
    }
    setForm({ ...form, [name]: value });
  };

  /* SUBMIT */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      await api.post("/subject/create-subject", form);
      setMsg("Subject created successfully 🎉");
      setTimeout(() => navigate("/admin/SubjectList"), 1200);
    } catch (error) {
      setMsg(error.response?.data?.message || "Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 bg-gray-50 min-h-screen mt-20">

        {/* LEFT INFO PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="
            bg-white rounded-2xl p-10
            border border-gray-200 shadow-sm
            flex flex-col justify-between
          "
        >
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
              Add Subject
            </h1>

            <p className="text-gray-600 text-lg">
              Create subjects, assign classes and define academic structure.
            </p>

            <div className="space-y-3 mt-6">
              {[
                "Assign class to subject",
                "Define chapters",
                "Set academic year & board",
                "Configure grading system",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-indigo-600 font-bold">✔</span>
                  <p className="text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="
            bg-white p-8 rounded-2xl
            border border-gray-200 shadow-sm
            grid grid-cols-1 sm:grid-cols-2 gap-6
          "
        >
          {msg && (
            <p
              className={`col-span-2 p-3 rounded-lg text-center text-sm font-medium ${
                msg.includes("success")
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-red-100 text-red-700 border border-red-200"
              }`}
            >
              {msg}
            </p>
          )}

          <h2 className="col-span-2 text-xl font-semibold text-indigo-600">
            Subject Information
          </h2>

          <Input label="Subject Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Description" name="description" value={form.description} onChange={handleChange} />

          <Select
            label="Class"
            name="classId"
            value={form.classId}
            onChange={handleChange}
            options={classes.map((cls) => ({
              label: `${cls.name} ${cls.section}`,
              value: cls._id,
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

          <Input type="number" label="Periods Per Week" name="periodsPerWeek" value={form.periodsPerWeek} onChange={handleChange} />

          <Select
            label="Schedule Day"
            name="defaultSchedule"
            value={form.defaultSchedule}
            onChange={handleChange}
            options={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]}
          />

          <Input type="number" label="Total Marks" name="totalMarks" value={form.totalMarks} onChange={handleChange} />
          <Input type="number" label="Passing Marks" name="passingMarks" value={form.passingMarks} onChange={handleChange} />

          <Select
            label="Grading Type"
            name="gradingType"
            value={form.gradingType}
            onChange={handleChange}
            options={["MARKS", "GRADE", "BOTH"]}
          />

          <h2 className="col-span-2 text-xl mt-4 font-semibold text-indigo-600">
            Chapter Details
          </h2>

          <Input type="number" label="Chapter Number" name="chapterNumber" value={form.chapters.chapterNumber} onChange={handleChange} />
          <Input label="Chapter Name" name="chapterName" value={form.chapters.chapterName} onChange={handleChange} />

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="
              col-span-2 mt-4
              bg-indigo-600 hover:bg-indigo-700
              text-white p-3 rounded-xl font-semibold
              transition
            "
          >
            {loading ? "Creating..." : "Create Subject"}
          </motion.button>
        </motion.form>
      </div>
    </AppLayout>
  );
};

/* INPUT */
const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm text-gray-600 mb-1">{label}</label>
    <input
      {...props}
      className="
        w-full p-3 rounded-lg
        bg-white border border-gray-300
        focus:ring-2 focus:ring-indigo-500
        outline-none
      "
    />
  </div>
);

/* SELECT */
const Select = ({ label, options, ...props }) => (
  <div>
    <label className="block text-sm text-gray-600 mb-1">{label}</label>
    <select
      {...props}
      className="
        w-full p-3 rounded-lg
        bg-white border border-gray-300
        focus:ring-2 focus:ring-indigo-500
      "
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

export default AddSubject;
