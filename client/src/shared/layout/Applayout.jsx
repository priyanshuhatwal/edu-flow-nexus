import { useState, useEffect } from "react";
import SideBar from '../components/Sidebar';
import Navbar from "../components/Navbar";
import { motion, AnimatePresence } from "framer-motion";

export default function AppLayout({ children }) {
  const [isOpen, setIsOpen] = useState(() => {
    const saved = localStorage.getItem("sidebar-expanded");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsOpen(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    // Fixed: changed addEventListener to removeEventListener
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    if (!isMobile) {
      localStorage.setItem("sidebar-expanded", JSON.stringify(newState));
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#FDFDFF] overflow-hidden">
      <SideBar isOpen={isOpen} isMobile={isMobile} toggleSidebar={toggleSidebar} />

      <div className="flex flex-col flex-1 min-w-0 relative">
        <Navbar toggleSidebar={toggleSidebar} isSidebarOpen={isOpen} />

        {/* MAIN SCROLL AREA 
            Removed restricted max-widths for a "Gallery" feel 
        */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden pt-24">
          <motion.div 
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full px-4 sm:px-6 lg:px-10 pb-10"
          >
            {/* The Container: 
                Changed max-w-[1400px] to w-full. 
                Using a slightly larger max-w for ultra-wide safety, 
                or remove it entirely for true edge-to-edge.
            */}
            <div className="w-full mx-auto 2xl:max-w-[1800px]">
              {children}
            </div>
          </motion.div>
        </main>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobile && isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[45] lg:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>
    </div>
  );
}