import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ExteriorDesigns() {
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleProjects, setVisibleProjects] = useState(8);
  const reduceMotion = useReducedMotion();

  const styles = ["All", "Modern", "Classic", "Villa", "Commercial"];

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "exteriorDesigns"));
        const projectsData = querySnapshot.docs.map((doc) => {
          const data = doc.data() || {};
          const imageUrl = data.imageUrl || data.image || data.exteriorImage || "";
          const isActive = data.isActive === true;
          // Derive a normalized style if missing using keywords
          let style = data.style;
          let styleNormalized = style;
          if (!style) {
            const kw = Array.isArray(data.keywords)
              ? data.keywords.map((k) => String(k).toLowerCase())
              : typeof data.keywords === "string"
              ? data.keywords.toLowerCase().split(",").map((k) => k.trim())
              : [];
            if (kw.some((k) => k.includes("modern"))) styleNormalized = "Modern";
            else if (kw.some((k) => k.includes("classic"))) styleNormalized = "Classic";
            else if (kw.some((k) => k.includes("villa"))) styleNormalized = "Villa";
            else if (kw.some((k) => k.includes("commercial"))) styleNormalized = "Commercial";
            else styleNormalized = "Modern"; // sensible default
          }
          return {
            id: doc.id,
            title: data.title || "Untitled Project",
            style: style || undefined,
            styleNormalized,
            imageUrl,
            isActive,
          };
        });
        setProjects(projectsData);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching projects: ", err);
        setError("Failed to load projects. Please try again later.");
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const onlyActive = projects.filter((p) => p.isActive === true);
  const filteredProjects =
    selectedStyle === "All"
      ? onlyActive
      : onlyActive.filter((p) => {
          const val = (p.style || p.styleNormalized || "").toLowerCase();
          return val === selectedStyle.toLowerCase();
        });

  const projectsToShow = filteredProjects.slice(0, visibleProjects);

  const loadMoreProjects = () => setVisibleProjects((prev) => prev + 6);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="w-full min-h-screen py-12 px-4 sm:px-6 font-sans">
      <div className="max-w-7xl mx-auto text-center mb-10 mt-14">
        <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Exteriors</h2>
        <p className="text-text text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Explore our stunning exterior projects.
        </p>
      </div>
      <hr className="my-10 border-t-2 border-border" />

      {/* Style Filters */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8">
        {styles.map((style) => (
          <button
            key={style}
            onClick={() => { setSelectedStyle(style); setVisibleProjects(6); }}
            className={`btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5 ${
              selectedStyle === style
                ? "bg-primary text-white shadow"
                : "bg-surface text-text hover:bg-primary hover:text-white"
            }`}
          >
            {style}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && <p className="text-center py-20">Loading...</p>}

      {/* Error */}
      {error && <p className="text-center py-20 text-red-600">{error}</p>}

      {/* Projects Grid */}
      {!loading && !error && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
        >
          <AnimatePresence>
            {projectsToShow.map((project) => (
              <motion.div key={project.id} variants={cardVariants} className=" rounded-xl shadow-md overflow-hidden">
                <Link to={`/exteriors/${project.id}`}>
                  {project.imageUrl && (
                    <img src={project.imageUrl} alt={project.title} className="w-full h-70 object-contain" />
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-lg text-text">{project.title}</h3>
                    <p className="text-sm text-text-muted">{project.style || project.styleNormalized}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Load More */}
      {!loading && visibleProjects < filteredProjects.length && (
        <div className="text-center mt-8">
          <button
            onClick={loadMoreProjects}
            className="btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5"
          >
            View More Designs
          </button>
        </div>
      )}
    </section>
  );
}

