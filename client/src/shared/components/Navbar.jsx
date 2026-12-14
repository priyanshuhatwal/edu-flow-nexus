import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom"; // Navigation ke liye
import { 
  Bell, Search, PanelLeft, Globe, UserCircle, 
  Settings2, LogOut, ChevronRight, Crown 
} from "lucide-react";

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const { user, logout } = useContext(AuthContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [dropdownOpen, setDropdownOpen] = useState(false); // Dropdown state
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const leftOffset = isMobile ? "0px" : (isSidebarOpen ? "280px" : "88px");

  return (
    <header
      style={{ left: leftOffset }}
      className="fixed top-0 right-0 z-40 h-20 lg:h-24 flex items-center justify-center px-4 lg:px-8 transition-all duration-300 ease-in-out"
    >
      <div 
        className={`
          w-full h-16 flex items-center justify-between px-4 lg:px-6 rounded-2xl transition-all duration-300
          ${isScrolled 
            ? "bg-white/70 backdrop-blur-md border border-white/40 shadow-sm" 
            : "bg-transparent border-b border-slate-200/50"}
        `}
      >
        {/* Left Side */}
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="p-2 rounded-xl text-slate-600 hover:bg-white transition-all">
            <PanelLeft size={20} />
          </button>
        </div>

        {/* Center: Search */}
        {!isMobile && (
          <div className="relative w-1/3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="w-full bg-slate-100/50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/10 transition-all outline-none"
              placeholder="Search..."
            />
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-3 relative">
          <button className="p-2 text-slate-500 hidden sm:block"><Globe size={18} /></button>
          
          <button className="p-2 text-slate-500 relative">
            <Bell size={18} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-600 rounded-full border border-white" />
          </button>

          <div className="h-8 w-[1px] bg-slate-200 mx-1 hidden sm:block" />

          {/* Profile Button with Dropdown Trigger */}
          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1 pr-2 rounded-xl hover:bg-white/50 transition-all"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                {user?.name?.[0].toUpperCase() || "U"}
              </div>
              {!isMobile && (
                <div className="text-left leading-none">
                  <p className="text-[11px] capitalize font-black text-slate-900">{user?.name?.split(' ')[0]}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-0.5">{user?.role}</p>
                </div>
              )}
            </button>

            {/* DROPDOWN MENU */}
            {dropdownOpen && (
              <>
                {/* Backdrop to close dropdown when clicking outside */}
                <div 
                  className="fixed inset-0 z-[-1]" 
                  onClick={() => setDropdownOpen(false)} 
                />
                
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-100 p-2 overflow-hidden animate-in fade-in zoom-in duration-200">
                  
                  {/* Status Header */}
                  <div className="p-3 mb-2 bg-slate-900 rounded-xl text-white relative overflow-hidden">
                    <Crown className="absolute -right-2 -bottom-2 w-12 h-12 text-white/10 -rotate-12" />
                    <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Active Member</p>
                    <p className="font-bold truncate text-xs mt-1">{user?.email}</p>
                  </div>

                  {/* Menu Items */}
                  <div className="space-y-0.5">
                    <DropdownItem 
                      icon={<UserCircle size={16} />} 
                      label="Identity" 
                      onClick={() => { setDropdownOpen(false); navigate("/profile"); }} 
                    />
                    <DropdownItem 
                      icon={<Settings2 size={16} />} 
                      label="Preferences" 
                      onClick={() => { setDropdownOpen(false); navigate("/settings"); }} 
                    />
                    
                    <div className="h-[1px] bg-slate-100 my-1 mx-2" />
                    
                    <button
                      onClick={logout}
                      className="w-full flex items-center justify-between p-2.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <LogOut size={16} />
                        <span className="text-sm font-bold">Sign Out</span>
                      </div>
                      <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

// Helper Component for Dropdown Items
const DropdownItem = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="w-full flex items-center justify-between p-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all group"
  >
    <div className="flex items-center gap-3">
      <div className="text-slate-400 group-hover:text-indigo-600">{icon}</div>
      <span className="text-sm font-bold">{label}</span>
    </div>
    <ChevronRight size={14} className="text-slate-300 group-hover:translate-x-1 transition-all" />
  </button>
);

export default Navbar;