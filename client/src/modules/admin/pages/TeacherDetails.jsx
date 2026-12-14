import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../../../api/axiosInstance";
import AppLayout from "../../../shared/layout/AppLayout";
import { formatDate } from "../../../utils/helpers";
import {
  ArrowLeft,
  SquarePen,
  Mail,
  Phone,
  Calendar,
  MapPin,
  ShieldCheck,
  Briefcase, // Teacher experience ke liye
  BookOpen, // Subjects ke liye
  Award, // Qualification ke liye
  User,
  Info,
  FileText,
  Building2, // Department ke liye
} from "lucide-react";

export default function TeacherDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [teacher, setTeacher] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeacher = async () => {
      try {
        // Teacher API endpoint call
        const res = await api.get(`/users/teachers/${id}`);
        const data = res.data?.teacher || res.data?.data || res.data;
        console.log(res);
        
        setTeacher(data);    

      } catch (err) {
        console.error("Teacher Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeacher();
  }, [id]);

  if (loading) return <LoadingScreen />;
  if (!teacher)
    return <div className="p-10 text-center">Teacher not found.</div>;

  // Gender-based dynamic theme (Male: Blue, Female: Rose)
  const isMale = teacher?.details?.gender === "Male";
  const themeGradient = isMale
    ? "from-blue-600 to-indigo-500"
    : "from-rose-500 to-pink-500";
  const themeBg = isMale ? "bg-blue-50" : "bg-rose-50";
  const themeText = isMale ? "text-blue-600" : "text-rose-600";

  return (
    <AppLayout>
      <div className="min-h-screen bg-[#FDFDFD]">
        {/* HEADER BAR */}
        <div className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-100 px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-all font-bold text-xs uppercase tracking-widest"
            >
              <ArrowLeft size={18} /> Back
            </button>

            <button
              onClick={() => navigate(`/admin/edit-teacher/${teacher._id}`)}
              className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-2xl font-bold text-xs shadow-xl shadow-slate-200 hover:bg-indigo-600 transition-all active:scale-95 uppercase tracking-widest"
            >
              <SquarePen size={14} /> Edit Profile
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* LEFT: IDENTITY COLUMN */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-28 space-y-6"
              >
                {/* PROFILE CARD */}
                <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100">
                  <div className={`h-32 bg-gradient-to-br ${themeGradient}`} />
                  <div className="px-8 pb-10">
                    <div className="relative -mt-16 mb-6">
                      <div className="w-32 h-32 rounded-[2.5rem] border-[6px] border-white shadow-xl overflow-hidden bg-slate-100">
                        {teacher.photo ? (
                          <img
                            src={teacher.photo}
                            className="w-full h-full object-cover"
                            alt="Teacher Profile"
                          />
                        ) : (
                          <div
                            className={`w-full h-full uppercase flex items-center justify-center bg-gradient-to-br ${themeGradient} text-white text-4xl font-black`}
                          >
                            {teacher.name?.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="absolute bottom-2 left-24 p-2.5 bg-indigo-500 rounded-full border-4 border-white shadow-lg" />
                    </div>

                    <h1 className="text-3xl font-black capitalize text-slate-900 tracking-tight">
                      {teacher.name}
                    </h1>
                    <p className="text-slate-400 font-medium text-sm mb-4">
                      {teacher.email}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-1">
                        <ShieldCheck size={12} /> Faculty Member
                      </span>
                      <span
                        className={`px-3 py-1 ${themeBg} ${themeText} rounded-full text-[10px] font-black uppercase tracking-widest border border-current/10`}
                      >
                        {teacher.details?.gender || "N/A"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* BENTO STATS (Department & Experience) */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                    <Building2 className="text-indigo-500 mb-2" size={18} />
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Dept.
                    </p>
                    <p className="text-lg font-black text-slate-800">
                      {teacher.details?.department || "General"}
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                    <Briefcase className="text-amber-500 mb-2" size={18} />
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Experience
                    </p>
                    <p className="text-2xl font-black text-slate-800">
                      {teacher.details?.experienceYears || "0"}{" "}
                      <span className="text-xs">Yrs</span>
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                    <Briefcase className="text-amber-500 mb-2" size={18} />
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Subject
                    </p>
                    <p className="text-1xl font-black text-slate-800">
                      {teacher.details?.subject || "0"}{" "}
                      <span className="text-xs"></span>
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-indigo-200 transition-colors">
                    <Briefcase className="text-amber-500 mb-2" size={18} />
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Subject
                    </p>
                    <p className="text-1xl font-black text-slate-800">
                      {teacher.details?.salary || "0"}{" "}
                      <span className="text-xs"></span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: DETAILS COLUMN */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-8 space-y-10"
            >
              {/* PROFESSIONAL INFO */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                    <Award size={20} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-[.3em] text-slate-400">
                    Professional Background
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <DossierCard
                    icon={<Award size={16} />}
                    title="Qualification"
                    value={teacher.details?.qualification}
                  />
                  <DossierCard
                    icon={<BookOpen size={16} />}
                    title="Expertise"
                    value={teacher.details?.expertise}
                  />
                  <DossierCard
                    icon={<Calendar size={16} />}
                    title="Joining Date"
                    value={formatDate(teacher.details?.joiningDate)}
                  />
                  <DossierCard
                    icon={<User size={16} />}
                    title="Employee ID"
                    value={teacher.details?.employeeId || "T-001"}
                  />
                </div>
              </section>

              {/* CONTACT & PERSONAL */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                    <Info size={20} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-[.3em] text-slate-400">
                    Contact & Personal
                  </h3>
                </div>
                <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
                  <InfoRow
                    icon={<Phone size={18} />}
                    label="Mobile Number"
                    value={teacher.details?.Phone}
                  />
                  <InfoRow
                    icon={<Calendar size={18} />}
                    label="Date of Birth"
                    value={formatDate(teacher.details?.dob)}
                  />
                  <InfoRow
                    icon={<Mail size={18} />}
                    label="Primary Email"
                    value={teacher.email}
                  />
                  <InfoRow
                    icon={<MapPin size={18} />}
                    label="Current Address"
                    value={teacher.details?.address}
                  />
                </div>
              </section>

              {/* BIO / REMARKS */}
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-2 bg-amber-50 rounded-xl text-amber-600">
                    <FileText size={20} />
                  </div>
                  <h3 className="text-xs font-black uppercase tracking-[.3em] text-slate-400">
                    Faculty Bio
                  </h3>
                </div>
                <div className="bg-slate-50 rounded-[2.5rem] p-8 border border-slate-100">
                  <p className="text-slate-600 font-medium leading-relaxed italic">
                    "
                    {teacher.details?.bio ||
                      "This faculty member has not provided a professional biography yet."}
                    "
                  </p>
                </div>
              </section>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

/* REUSABLE ATOMIC COMPONENTS (Maintain consistency with Students page) */

const DossierCard = ({ icon, title, value }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all">
    <div className="flex items-center gap-2 mb-2 text-slate-400">
      {icon}
      <span className="text-[10px] font-black uppercase tracking-widest">
        {title}
      </span>
    </div>
    <p className="text-lg font-black text-slate-800">
      {value || "Not Specified"}
    </p>
  </div>
);

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-start gap-4">
    <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl">{icon}</div>
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
        {label}
      </p>
      <p className="text-slate-900 font-bold">{value || "—"}</p>
    </div>
  </div>
);

const LoadingScreen = () => (
  <div className="h-screen w-full flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-[3px] border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
      <span className="text-[10px] font-black uppercase tracking-[.4em] text-slate-400">
        Loading Faculty Profile
      </span>
    </div>
  </div>
);