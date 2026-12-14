import { motion } from "framer-motion";
import { Check, X, User, Clock } from "lucide-react";
import AppLayout from "../../../shared/layout/AppLayout";
import { useState } from "react";

export default function TeacherAttendance() {
  const [selected, setSelected] = useState(null);
  const [attendance, setAttendance] = useState({});

  const teachers = [
    { id: 1, name: "Rahul Sharma", subject: "Maths" },
    { id: 2, name: "Priya Mehta", subject: "Science" },
    { id: 3, name: "Imran Khan", subject: "Computer" },
    { id: 4, name: "Ananya Gupta", subject: "English" },
  ];

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#f6f7fb] text-gray-800 p-8 relative">

        {/* HEADER */}
        <h1 className="text-3xl md:text-4xl font-extrabold
          bg-gradient-to-r from-blue-600 to-purple-600
          bg-clip-text text-transparent mb-10">
          Teacher Attendance
        </h1>

        {/* TEACHER CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, idx) => (
            <motion.div
              key={teacher.id}
              onClick={() => setSelected(teacher)}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="
                bg-white rounded-2xl p-6
                border border-gray-200
                shadow-md hover:shadow-lg
                cursor-pointer transition
              "
            >
              <div className="p-4 rounded-xl bg-blue-100 w-fit">
                <User size={40} className="text-blue-600" />
              </div>

              <h2 className="text-lg font-semibold mt-4">
                {teacher.name}
              </h2>

              <p className="text-gray-500 text-sm">
                {teacher.subject} Teacher
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm">
                <Clock size={16} className="text-gray-500" />
                <span>
                  {attendance[teacher.id] || "Attendance Not Marked"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SIDE PANEL */}
        {selected && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className="
              fixed right-0 top-0 h-full w-[360px] p-8
              bg-white border-l border-gray-200
              shadow-2xl z-50
            "
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 rounded-xl bg-purple-100">
                <User size={32} className="text-purple-600" />
              </div>

              <div>
                <h2 className="text-xl font-bold">{selected.name}</h2>
                <p className="text-gray-500 text-sm">
                  {selected.subject} Teacher
                </p>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="space-y-4">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setAttendance({ ...attendance, [selected.id]: "Present" });
                  setSelected(null);
                }}
                className="
                  w-full py-3 rounded-xl
                  bg-green-100 text-green-700
                  border border-green-300
                  flex items-center justify-center gap-2
                  font-semibold
                "
              >
                <Check size={20} /> Present
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setAttendance({ ...attendance, [selected.id]: "Absent" });
                  setSelected(null);
                }}
                className="
                  w-full py-3 rounded-xl
                  bg-red-100 text-red-700
                  border border-red-300
                  flex items-center justify-center gap-2
                  font-semibold
                "
              >
                <X size={20} /> Absent
              </motion.button>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700"
            >
              ✖
            </button>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
