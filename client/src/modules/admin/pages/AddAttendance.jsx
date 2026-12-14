import { Users, UserCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import AppLayout from "../../../shared/layout/AppLayout";
import { useEffect, useState } from "react";

export default function AttendanceOrbitSelection() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // RESPONSIVE DETECTION
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const items = [
    {
      title: "Student Attendance",
      icon: <Users size={40} className="text-blue-600" />,
      color:
        "bg-blue-50 border-blue-200 shadow-[0_0_20px_rgba(59,130,246,0.25)]",
      mobilePos: { x: 0, y: 0 },
      desktopPos: { x: -180, y: 40 },
      path: "/studentattendance",
    },
    {
      title: "Teacher Attendance",
      icon: <UserCheck size={40} className="text-indigo-600" />,
      color:
        "bg-indigo-50 border-indigo-200 shadow-[0_0_20px_rgba(99,102,241,0.25)]",
      mobilePos: { x: 0, y: 130 },
      desktopPos: { x: 180, y: -40 },
      path: "/teacherattendance",
    },
  ];

  return (
    <AppLayout>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden p-4">

        {/* BACKGROUND RINGS */}
        <div className="absolute hidden md:block w-[500px] h-[500px] lg:w-[900px] lg:h-[900px] border border-gray-200 rounded-full animate-pulse" />
        <div className="absolute hidden md:block w-[350px] h-[350px] lg:w-[600px] lg:h-[600px] border border-gray-200 rounded-full animate-spin-slow" />

        {/* HEADING */}
        <div className="absolute top-20 text-center px-4">
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Select Attendance Type
          </h1>
          <p className="text-gray-600 mt-2">
            Choose whose attendance you want to mark
          </p>
        </div>

        {/* ORBIT BUTTONS */}
        <div className="relative flex flex-col md:flex-row items-center justify-center w-full h-full pt-40 md:pt-0">

          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: isMobile ? item.mobilePos.x : item.desktopPos.x,
                y: isMobile ? item.mobilePos.y : item.desktopPos.y,
              }}
              whileHover={{
                scale: !isMobile ? 1.12 : 1,
                rotate: !isMobile ? 5 : 0,
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className={`
                absolute md:static
                rounded-full p-7
                flex flex-col items-center gap-2
                cursor-pointer
                border
                bg-white
                ${item.color}
                transition-all
              `}
            >
              <Link to={item.path} className="flex flex-col items-center">
                {item.icon}
                <span className="font-semibold text-gray-800 text-lg mt-1">
                  {item.title}
                </span>
              </Link>
            </motion.div>
          ))}

        </div>

        {/* FLOATING DOTS */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(16)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute w-1.5 h-1.5 bg-blue-400/30 rounded-full"
              initial={{
                opacity: 0,
                x: Math.random() * window.innerWidth - window.innerWidth / 2,
                y: Math.random() * window.innerHeight - window.innerHeight / 2,
              }}
              animate={{
                opacity: Math.random() * 0.6 + 0.2,
                y: (Math.random() - 0.5) * 30,
                x: (Math.random() - 0.5) * 30,
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                repeatType: "mirror",
              }}
            />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
