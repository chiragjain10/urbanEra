// Navbar.js
import React, { useState, useEffect } from "react";
import {
  MapIcon,
  BuildingOffice2Icon,
  PaintBrushIcon,
  CubeTransparentIcon,
  UsersIcon,
  BookOpenIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { FiX, FiMenu } from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const solid = scrolled || location.pathname !== "/";

  const logoSrc = solid
    ? darkMode
      ? "/images/URBAN_WhiteLogo.png"
      : "/images/URBAN_BlackLogo.png"
    : "/images/URBAN_WhiteLogo.png";

  const handleThemeToggle = () => {
    const next = !darkMode;
    setDarkMode(next);
    if (next) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { name: "Floor Plans", icon: MapIcon, path: "/floorPlans" },
    { name: "Exteriors", icon: BuildingOffice2Icon, path: "/exteriors" },
    { name: "Interior Design", icon: PaintBrushIcon, path: "/interiorDesigns" },
    { name: "Projects", icon: CubeTransparentIcon, path: "/projects" },
    { name: "About Us", icon: UsersIcon, path: "/aboutUs" },
    { name: "Blog", icon: BookOpenIcon, path: "/blog" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        solid
          ? "bg-surface/95 backdrop-blur-md shadow-premium h-12 md:h-14 lg:h-18 border-b border-border/50"
          : "bg-transparent h-14 md:h-18 lg:h-22"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between">
        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`text-xl p-2 rounded-lg transition-all duration-300 ${
              solid
                ? "text-text hover:bg-primary/10"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center h-full py-0 mr-2 md:mr-3 lg:mr-5"
        >
          <img
            src={logoSrc}
            alt="Urban Logo"
            className="h-4 sm:h-5 lg:h-6 max-h-full w-auto object-contain shrink-0"
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center space-x-2 lg:space-x-4 font-medium flex-wrap ml-2 md:ml-3 lg:ml-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.name} className="relative group">
                <Link
                  to={item.path}
                  className={`flex items-center py-2 rounded-lg transition-all duration-300 ${
                    solid
                      ? isActive(item.path)
                        ? "text-primary bg-primary/10 dark:text-accent dark:bg-accent/10 font-semibold"
                        : "text-text hover:text-primary hover:bg-primary/5 dark:hover:text-accent dark:hover:bg-accent/10"
                      : isActive(item.path)
                      ? "text-white/95 bg-white/10 font-semibold"
                      : "text-white hover:text-white/90 hover:bg-white/10"
                  }`}
                >
                  <Icon
                    className={`mr-1 w-4 h-4 ${
                      solid
                        ? darkMode
                          ? "text-accent"
                          : "text-[#B07D62]"
                        : "text-white"
                    }`}
                  />
                  <span className="text-base whitespace-nowrap">
                    {item.name}
                  </span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              to="/contact"
              className="btn-primary text-white px-6 py-2.5 rounded-xl font-semibold text-base flex items-center group transition-all duration-300 hover:scale-105 md:hidden"
            >
              Get Quote
            </Link>
          </li>

          {/* Dark Mode Toggle */}
          <li>
            <button
              onClick={handleThemeToggle}
              className={`relative p-2 rounded-xl transition-all duration-300 hover:scale-105 group shadow-sm hover:shadow-md ${
                solid
                  ? "bg-surface border border-border hover:border-primary/50"
                  : "bg-white/10 border border-white/30 hover:border-white/50"
              }`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <SunIcon
                  className={`w-6 h-6 transition-all duration-300 group-hover:rotate-12 ${
                    solid ? "text-accent" : "text-white"
                  }`}
                />
              ) : (
                <MoonIcon
                  className={`w-6 h-6 transition-all duration-300 group-hover:-rotate-12 ${
                    solid ? "text-primary" : "text-white"
                  }`}
                />
              )}
            </button>
          </li>
        </ul>

        {/* Mobile Dark Mode Toggle */}
        <div className="lg:hidden flex items-center space-x-3">
          <button
            onClick={handleThemeToggle}
            className={`p-2 rounded-lg transition-all duration-300 ${
              solid
                ? "bg-surface border border-border hover:border-primary/50"
                : "bg-white/10 border border-white/30"
            }`}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? (
              <SunIcon
                className={`w-5 h-5 ${solid ? "text-accent" : "text-white"}`}
              />
            ) : (
              <MoonIcon
                className={`w-5 h-5 ${solid ? "text-primary" : "text-white"}`}
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.aside
              key="drawer"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 35 }}
              className="lg:hidden fixed top-0 left-0 h-full min-h-[100dvh] w-[88vw] sm:w-80 max-w-sm
                         bg-white dark:bg-surface z-[70] shadow-xl border-r border-border 
                         flex flex-col pt-[env(safe-area-inset-top)]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-4 py-4 border-b border-border bg-white dark:bg-surface">
                <span className="font-semibold text-black dark:text-black">
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-primary/10"
                  aria-label="Close menu"
                >
                  <FiX className="text-xl text-black dark:text-black" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-1 overflow-y-auto px-4 py-6 flex flex-col space-y-4">
                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${
                    isActive("/")
                      ? "text-black dark:text-black bg-primary/10 dark:bg-accent/10"
                      : "text-black dark:text-black hover:text-primary dark:hover:text-accent hover:bg-primary/10 dark:hover:bg-accent/10"
                  }`}
                >
                  Home
                </Link>

                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`text-base font-medium flex items-center px-3 py-2 rounded-lg transition-all duration-300 ${
                        isActive(item.path)
                          ? "text-black  dark:text-black bg-primary/10 dark:bg-accent/10"
                          : "text-black dark:text-black hover:text-primary dark:hover:text-accent hover:bg-primary/10 dark:hover:bg-accent/10"
                      }`}
                    >
                      <Icon
                        className={`mr-3 w-5 h-5 ${
                          darkMode ? "text-black" : "text-black"
                        }`}
                      />
                      {item.name}
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer */}
              <div className="px-4 py-4 pb-[env(safe-area-inset-bottom)] border-t border-border">
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex justify-center items-center 
                             bg-[#B07D62] hover:bg-[#a06e54] 
                             text-black px-6 py-3 rounded-xl 
                             font-semibold text-base transition-all duration-300"
                >
                  Get Quote
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
