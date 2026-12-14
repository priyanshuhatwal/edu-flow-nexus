import React from "react";
import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { menuConfig } from "../config/menuConfig";

export default function SideBar({ isOpen, isMobile }) {
  const location = useLocation();
  const { user } = useAuth();
  const menuGroups = menuConfig[user?.role] || [];

  return (
    <aside
      className={`
        fixed lg:relative h-screen bg-white border-r border-slate-200/60 z-[50] flex flex-col 
        transition-all duration-300 ease-in-out
        ${isOpen ? "w-[280px]" : "w-[88px]"}
        ${isMobile && !isOpen ? "-translate-x-full" : "translate-x-0"}
      `}
    >
      {/* Branding Area */}
      <div className="h-20 flex items-center px-6 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0 shadow-sm">
            <GraduationCap className="text-white" size={22} />
          </div>
          
          <div className={`flex flex-col transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-0 invisible"}`}>
            <span className="text-sm font-black text-slate-900 uppercase tracking-tighter whitespace-nowrap">Academix</span>
            <span className="text-[9px] text-blue-600 font-bold uppercase tracking-widest flex items-center gap-1 whitespace-nowrap">
              <Sparkles size={8} /> Pro Terminal
            </span>
          </div>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-6">
        {menuGroups.map((group, idx) => (
          <div key={idx} className="mb-6">
            <p className={`px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 transition-opacity ${isOpen ? "opacity-100" : "opacity-0 h-0 overflow-hidden"}`}>
              {group.group}
            </p>

            <nav className="space-y-1">
              {group.items.map((item) => {
                const active = location.pathname.startsWith(item.path);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`
                      relative group flex items-center h-11 rounded-xl transition-all duration-200
                      ${active ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"}
                      ${!isOpen ? "justify-center" : "px-4"}
                    `}
                  >
                    <Icon size={19} className="shrink-0" strokeWidth={active ? 2.5 : 2} />

                    <span className={`ml-3 text-sm font-bold whitespace-nowrap transition-all duration-200 ${isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2 absolute"}`}>
                      {item.name}
                    </span>

                    {/* Tooltip for collapsed state */}
                    {!isOpen && !isMobile && (
                      <div className="absolute left-16 px-2 py-1 bg-slate-800 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[100]">
                        {item.name}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* User Section */}
      <div className="p-4 border-t border-slate-50">
        <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 transition-all ${!isOpen ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center uppercase text-white font-bold text-xs shrink-0">
            {user?.name?.[0]}
          </div>
          <div className={`min-w-0 overflow-hidden transition-all duration-200 ${isOpen ? "w-full opacity-100" : "w-0 opacity-0"}`}>
            <p className="text-xs font-bold text-slate-900 capitalize truncate">{user?.name}</p>
            <p className="text-[9px] font-medium text-slate-500 uppercase">{user?.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}