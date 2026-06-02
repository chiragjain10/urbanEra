import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHome,
  FaCube,
  FaBuilding,
  FaUser,
  FaUsers,
  FaBlog,
  FaPaintBrush,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

// Modular Components
import TeamMembersModule from "./components/TeamMembers/TeamMembersModule";
import FloorPlansModule from "./components/FloorPlans/FloorPlansModule";
import ExteriorsModule from "./components/Exteriors/ExteriorsModule";
import InteriorDesignsModule from "./components/InteriorDesigns/InteriorDesignsModule";
import ProjectsModule from "./components/Projects/ProjectsModule";
import AboutUsModule from "./components/AboutUs/AboutUsModule";
import BlogsModule from "./components/Blogs/BlogsModule";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("Team Members");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate("/admin/login");
    }
  }, [user, navigate]);

  const sidebarItems = [
    { name: "Team Members", icon: FaUsers },
    { name: "Floor Plans", icon: FaHome },
    { name: "Exteriors", icon: FaCube },
    { name: "Interior Designs", icon: FaPaintBrush },
    { name: "Projects", icon: FaBuilding },
    { name: "About Us", icon: FaUser },
    { name: "Blogs", icon: FaBlog },
  ];

  const renderModule = () => {
    switch (activeTab) {
      case "Team Members": return <TeamMembersModule />;
      case "Floor Plans": return <FloorPlansModule />;
      case "Exteriors": return <ExteriorsModule />;
      case "Interior Designs": return <InteriorDesignsModule />;
      case "Projects": return <ProjectsModule />;
      case "About Us": return <AboutUsModule />;
      case "Blogs": return <BlogsModule />;
      default: return <TeamMembersModule />;
    }
  };

  if (!user) return null;

  return (
    <div className="flex h-screen bg-background pt-16">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-72 bg-[#1E293B] text-white flex flex-col shadow-2xl z-20 border-r border-border/10"
      >
        <div className="p-8 border-b border-white/5">
          <h2 className="text-2xl font-bold tracking-tight text-white">Admin Dashboard</h2>
          <p className="text-blue-300 text-[10px] mt-1 uppercase tracking-[0.2em] font-bold opacity-80">Urban Era Control</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {sidebarItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-300 font-bold
                ${activeTab === item.name
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
            >
              <item.icon className={`text-xl ${activeTab === item.name ? "text-white" : "text-slate-400"}`} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/10">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-red-500/10 hover:bg-red-500 text-red-100 rounded-2xl transition-all duration-300 font-bold group"
          >
            <FaSignOutAlt className="group-hover:rotate-12 transition-transform" />
            Sign Out
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {renderModule()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
