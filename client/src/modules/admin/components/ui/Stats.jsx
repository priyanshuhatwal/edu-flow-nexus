import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Stats = ({ title, value, icon: Icon }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="
        bg-white
        p-5
        rounded-2xl
        border border-gray-200
        flex items-center justify-between
        shadow-sm
        hover:shadow-md
        transition-all
      "
    >
      {/* LEFT CONTENT */}
      <div className="flex flex-col">
        <div className="text-gray-500 text-xs tracking-widest uppercase">
          {title}
        </div>

        <div className="text-4xl font-bold text-gray-800 mt-2">
          {value ?? 0}
        </div>

        {/* Growth */}
        <div className="flex items-center gap-1 mt-2">
          <ArrowUpRight size={16} className="text-green-600" />
          <p className="text-green-600 text-sm font-medium">
            +12% Growth
          </p>
        </div>
      </div>

      {/* RIGHT MINI GRAPH */}
      <div className="flex items-end gap-1 h-20 pr-1">
        {[30, 60, 40, 75, 55, 90].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${h}%` }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="
              w-3
              rounded-md
              bg-blue-500
            "
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Stats;
