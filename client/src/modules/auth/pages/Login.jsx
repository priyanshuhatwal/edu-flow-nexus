import { useState, useContext, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import api from "../../../api/axiosInstance";
import {
  AlertTriangle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Terminal,
  Fingerprint,
  Cpu,
  Globe2,
  Sparkles,
} from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [storyText, setStoryText] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const APP_NAME = "EDU-FLOW : NEXUS";

  // Storytelling Typing Effect
  const fullText =
    "Initializing secure connection...\nVerifying user credentials...\nWelcome to the Academy.";
  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setStoryText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typingInterval);
    }, 50);
    return () => clearInterval(typingInterval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("SYSTEM ERROR: Credentials missing.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });
      const { user, token } = res.data;
      login(user, token);

      const routes = {
        admin: "/admin/dashboard",
        teacher: "/teacher/dashboard",
        student: "/student/dashboard",
      };
      navigate(routes[user.role] || "/login", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || "ACCESS DENIED. Invalid credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    // Main Container - Dark Sci-Fi Anime Theme
    <div className="min-h-screen w-full flex bg-[#05050A] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-hidden relative">
      {/* Animated Cyber-Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-[#05050A]"></div>
      </div>

      {/* Glowing Orbs (Anime style magic/tech particles) */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] z-0"
      />
      <motion.div
        animate={{ y: [0, 30, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{
          repeat: Infinity,
          duration: 5,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] z-0"
      />

      {/* LEFT SIDE: Storytelling & World Building */}
      <div className="hidden lg:flex lg:w-1/2 relative z-10 flex-col justify-between p-16 border-r border-white/5 bg-black/20 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
            <Terminal className="text-cyan-400" size={28} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-cyan-500 font-mono tracking-widest uppercase">
              Global Education Network
            </span>
            <span className="text-2xl font-black text-white tracking-widest">
              {APP_NAME}
            </span>
          </div>
        </motion.div>

        <div className="max-w-md">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 leading-tight mb-6">
              Shape <br /> The Future.
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              Enter the nexus. A centralized ecosystem designed for the next
              generation of scholars, mentors, and administrators.
            </p>
          </motion.div>

          {/* Terminal Storytelling Effect */}
          <div className="p-5 rounded-xl bg-black/40 border border-white/5 font-mono text-sm text-cyan-300 h-32 flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 animate-pulse"></div>
            <pre className="whitespace-pre-wrap">{storyText}</pre>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-2 h-4 bg-cyan-400 ml-1"
            ></motion.span>
          </div>
        </div>

        <div className="flex gap-8 text-sm font-mono text-slate-500">
          <span className="flex items-center gap-2">
            <Cpu size={16} className="text-cyan-500/50" /> System Online
          </span>
          <span className="flex items-center gap-2">
            <Globe2 size={16} className="text-fuchsia-500/50" /> Encrypted
          </span>
        </div>
      </div>

      {/* RIGHT SIDE: Cyber-Glass Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="w-full max-w-md p-8 sm:p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.05] shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden"
        >
          {/* Inner glowing highlight */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/10 blur-[50px] rounded-full"></div>

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <Terminal className="text-cyan-400" size={24} />
            </div>
            <span className="text-xl font-black text-white tracking-widest">
              {APP_NAME}
            </span>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-2 lg:justify-start justify-center">
              Authentication <Sparkles size={20} className="text-fuchsia-400" />
            </h2>
            <p className="text-slate-400 text-sm">
              Awaiting user authorization protocol.
            </p>
          </div>

          {/* Error HUD */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0, mb: 0 }}
                animate={{ opacity: 1, height: "auto", mb: 24 }}
                exit={{ opacity: 0, height: 0, mb: 0 }}
                className="overflow-hidden"
              >
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-400 text-sm font-mono backdrop-blur-md">
                  <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                  {error}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Custom Input 1 */}
            <div className="relative group">
              <Mail
                className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400 transition-colors duration-300"
                size={20}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Identification (Email)"
                className="w-full pl-10 pr-4 py-3 bg-transparent border-b border-slate-700 outline-none focus:border-cyan-400 transition-all font-medium text-white placeholder:text-slate-600"
              />
              {/* Animated bottom border on focus */}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-focus-within:w-full"></span>
            </div>

            {/* Custom Input 2 */}
            <div className="relative group">
              <Lock
                className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-fuchsia-400 transition-colors duration-300"
                size={20}
              />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Passcode"
                className="w-full pl-10 pr-12 py-3 bg-transparent border-b border-slate-700 outline-none focus:border-fuchsia-400 transition-all font-medium text-white placeholder:text-slate-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-fuchsia-400 transition-all duration-300 group-focus-within:w-full"></span>
            </div>

            {/* Cyberpunk style submit button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="relative w-full group mt-8 overflow-hidden rounded-xl p-[1px]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-fuchsia-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
              <div className="relative w-full bg-[#05050A] text-white py-4 rounded-xl font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-3 transition-all group-hover:bg-transparent">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Fingerprint
                      size={18}
                      className="text-cyan-300 group-hover:text-white transition-colors"
                    />
                    Authorize
                  </>
                )}
              </div>
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs font-mono text-slate-600 uppercase tracking-widest">
              Secure Gateway v3.0 //{" "}
              <span className="text-cyan-500/50">Online</span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
