import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import './App.css';

import Loader from "./Component/Loder"; 
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";
import FloatingWhatsApp from "./Component/FloatingWhatsApp";
import Home from "./HomePage/Home";
import FloorPlans from "./Pages/FloorPlansPage";
import ExteriorDesigns from "./Pages/3DExteriorDesigns";
import InteriorDesigns from "./Pages/InteriorDesigns";
import AboutUs from "./Pages/AboutUs";
import BlogPage from "./Pages/BlogPage";
import BlogDetail from "./Pages/BlogDetail";
import ContactUs from "./Pages/ContactPage";
import ProjectsPage from "./Pages/ProjectPage";
import AdminPanel from "./Admin/AdminPenal";
import PopupForm from "./Component/PopupFrom";
import FloorPlanDetails from "./Pages/FoolerPenaDetails";
import ExteriorDesignDetail from "./Pages/3DExteriorDesignDetail";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./Pages/AdminLogin";
import NotFound from "./Pages/NotFound";

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setShowPopup(true), 5000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  if (loading) return <Loader />;

  return (
    <div className={`${darkMode ? 'dark' : ''} bg-background text-text min-h-screen transition-colors duration-300`}>
      <ScrollToTop />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      {showPopup && <PopupForm />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/exteriors" element={<ExteriorDesigns />} />
        <Route path="/exteriors/:id" element={<ExteriorDesignDetail />} />
        <Route path="/interiorDesigns" element={<InteriorDesigns />} />
        <Route path="/aboutUs" element={<AboutUs />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/floorPlans" element={<FloorPlans />} />
        <Route path="/floorPlansdetails/:id" element={<FloorPlanDetails />} />

        {/* Admin routes */}
        <Route path="/admin/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPanel />
            </ProtectedRoute>
          }
        />
        {/* 404 - Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

export default App;
