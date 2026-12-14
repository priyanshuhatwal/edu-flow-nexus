import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, GraduationCap, IdCard, ShieldCheck } from "lucide-react";

export default function TeacherIdCard({ teacher }) {
  const avatar =
    teacher?.details?.gender === "Male"
      ? "/Male.jpeg"
      : "/Female.jpeg";

  const teacherId = teacher?._id?.slice(-8).toUpperCase() || "EMP0001";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 p-4 sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* ID Card Container */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200/80 relative">
          {/* Top Accent Bar */}
          <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600" />

          {/* Header with School Branding */}
          <div className="pt-6 pb-4 px-6 text-center border-b border-gray-100">
            <div className="flex justify-center items-center gap-3 mb-2">
              <ShieldCheck className="text-blue-600" size={28} />
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800 tracking-tight">
                School Name
              </h1>
            </div>
            <p className="text-sm text-gray-500 font-medium">
              TEACHER IDENTITY CARD
            </p>
          </div>

          {/* Main Content */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Photo & Name */}
            <div className="flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative mb-4"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-blue-200">
                  <img
                    src={avatar}
                    alt={`${teacher?.name || "Teacher"}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow">
                  Active
                </div>
              </motion.div>

              <h2 className="text-2xl font-bold text-gray-900 mb-1 text-center">
                {teacher?.name || "Teacher Name"}
              </h2>
              <p className="text-sm text-gray-600 font-medium">
                {teacher?.details?.designation || "Subject Teacher"}
              </p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 bg-gray-50 p-5 rounded-xl border border-gray-100">
              <DetailItem
                icon={IdCard}
                label="Employee ID"
                value={teacherId}
              />
              <DetailItem
                icon={GraduationCap}
                label="Qualification"
                value={teacher?.details?.qualification || "M.Sc., B.Ed."}
              />
              <DetailItem
                icon={Phone}
                label="Phone"
                value={teacher?.details?.phone || "+91 98765 43210"}
              />
              <DetailItem
                icon={Mail}
                label="Email"
                value={teacher?.email || "teacher@school.edu"}
              />
            </div>

            {/* QR Code Section */}
            <div className="flex flex-col items-center gap-3 pt-4">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                Scan for Verification
              </p>
              <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-inner">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${teacherId}`}
                  alt="QR Code for verification"
                  className="w-28 h-28 sm:w-32 sm:h-32"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center text-xs text-gray-500">
            <p>Valid for Academic Year 2025–26</p>
            <p className="mt-1">Authorized by Principal</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* =======================
     DETAIL ITEM
======================= */
const DetailItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow transition">
    <div className="p-2 bg-blue-100 rounded-md text-blue-600">
      <Icon size={18} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium text-gray-900 truncate">{value}</p>
    </div>
  </div>
);