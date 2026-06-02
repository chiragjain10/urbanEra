import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function InteriorDesigns() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visibleProjects, setVisibleProjects] = useState(6);
  const reduceMotion = useReducedMotion();

  // Lightbox state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState([]);
  const [lightboxTitle, setLightboxTitle] = useState("");

  // Canonical category order
  const CATEGORY_ORDER = [
    { title: "All", firebaseKey: "All" },
    { title: "Bedroom", firebaseKey: "Bedroom" },
    { title: "Kitchen", firebaseKey: "Kitchen" },
    { title: "Living Room", firebaseKey: "Living" },
    { title: "Bath Room", firebaseKey: "BathRoom" },
    { title: "Kids Room", firebaseKey: "KidsRoom" },
    { title: "Pooja Room", firebaseKey: "PoojaRoom" },
    { title: "Outdoor Space", firebaseKey: "Outdoor" },
    { title: "Stair Area", firebaseKey: "Stair" },
    { title: "Bar", firebaseKey: "Bar" },
    { title: "Cafe", firebaseKey: "Cafe" },
    { title: "Cloth Store", firebaseKey: "Cloth Store" },
    { title: "Restaurant", firebaseKey: "Restaurant" },
    { title: "Car Showroom", firebaseKey: "Car showroom" },
    { title: "Barbershop", firebaseKey: "Barbershop" },

  ];

  // Normalize function (if DB values are inconsistent)
  const normalizeCategory = (raw) => {
    if (!raw || typeof raw !== "string") {
      return { title: "Uncategorized", firebaseKey: "Uncategorized" };
    }

    const val = raw.toLowerCase().trim();

    if (val.includes("living"))
      return { title: "Living Room", firebaseKey: "Living" };

    if (val.includes("kid"))
      return { title: "Kids Room", firebaseKey: "KidsRoom" };

    if (val.includes("pooja"))
      return { title: "Pooja Room", firebaseKey: "PoojaRoom" };

    if (val.includes("kitchen"))
      return { title: "Kitchen", firebaseKey: "Kitchen" };

    if (val.includes("bath"))
      return { title: "Bath Room", firebaseKey: "BathRoom" };

    if (val.includes("outdoor"))
      return { title: "Outdoor Space", firebaseKey: "Outdoor" };

    if (val.includes("stair"))
      return { title: "Stair Area", firebaseKey: "Stair" };

    if (val.includes("bed"))
      return { title: "Bedroom", firebaseKey: "Bedroom" };

    return { title: raw, firebaseKey: raw };
  };

  // Fetch data from Firestore
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "interiorDesigns"));
        // Helper to sanitize/normalize image URLs for mobile reliability
        const sanitizeUrl = (u) => {
          if (!u || typeof u !== "string") return null;
          const trimmed = u.trim();
          if (!trimmed) return null;
          // Use encodeURI to preserve protocol/host/query but encode spaces and unsafe chars
          try {
            return encodeURI(trimmed);
          } catch {
            return null;
          }
        };

        const projectsData = querySnapshot.docs
          .map((doc) => ({ id: doc.id, ...(doc.data() || {}) }))
          .filter((d) => d.schemaVersion === 2 && d.isActive === true)
          .map((d) => {
            const childArrRaw = Array.isArray(d.childImages)
              ? d.childImages
              : [d.child1, d.child2, d.child3];
            const childArr = (childArrRaw || [])
              .map((item) => {
                if (!item) return null;
                if (typeof item === "string") return sanitizeUrl(item);
                if (typeof item === "object") {
                  // Try common keys when childImages are stored as objects
                  return sanitizeUrl(item.url || item.src || item.image || item.downloadURL || item.path);
                }
                return null;
              })
              .filter(Boolean);
            return {
              id: d.id,
              category: normalizeCategory(d.category),
              mainImage: sanitizeUrl(d.mainImage) || null,
              childImages: childArr.slice(0, 3),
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

  const loadMoreProjects = () => {
    setVisibleProjects((prev) => prev + 6);
  };

  // Filter projects by firebaseKey (All shows everything)
  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category.firebaseKey === selectedCategory);

  const projectsToShow = filteredProjects.slice(0, visibleProjects);

  const fallbackImage =
    "https://via.placeholder.com/800x600?text=Interior+Design";

  // Lightbox helpers
  const openLightbox = (projectId, imageIndex = 0) => {
    const proj = filteredProjects.find((p) => p.id === projectId);
    if (!proj) return;
    const imgs = [proj.mainImage, ...proj.childImages].filter(Boolean);
    setLightboxImages(imgs);
    setLightboxTitle(proj.category?.title || "");
    setCurrentImageIndex(Math.min(Math.max(imageIndex, 0), Math.max(imgs.length - 1, 0)));
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => setIsLightboxOpen(false);
  const nextSlide = () =>
    setCurrentImageIndex((i) => (i + 1) % Math.max(lightboxImages.length, 1));
  const prevSlide = () =>
    setCurrentImageIndex(
      (i) => (i - 1 + Math.max(lightboxImages.length, 1)) % Math.max(lightboxImages.length, 1)
    );

  // Keyboard controls
  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isLightboxOpen]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
        delayChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: {
      y: reduceMotion ? 0 : 20,
      opacity: 0,
      scale: reduceMotion ? 1 : 0.98,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: reduceMotion
        ? { duration: 0.25, ease: "easeOut" }
        : { type: "spring", stiffness: 110, damping: 14 },
    },
    hover: {
      y: -5,
      scale: 1.015,
      transition: { type: "spring", stiffness: 260, damping: 14 },
    },
    exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
  };

  // Card with internal slider state
  function ProjectCard({ project }) {
    const images = [project.mainImage, ...project.childImages].filter(Boolean);
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(true);
    const [isTouch, setIsTouch] = useState(false);
    const touchStartXRef = React.useRef(null);

    const next = () => setSlide((s) => (s + 1) % Math.max(images.length, 1));
    const prev = () => setSlide((s) => (s - 1 + Math.max(images.length, 1)) % Math.max(images.length, 1));

    const currentSrc = images[slide] || fallbackImage;

    // Determine input type and set autoplay behavior
    useEffect(() => {
      const isCoarse =
        typeof window !== "undefined" &&
        (
          (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
          ("ontouchstart" in window) ||
          (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0)
        );
      setIsTouch(!!isCoarse);
      // Mobile/touch: autoplay runs. Desktop: start only on hover.
      setPaused(isCoarse ? false : true);
    }, []);

    // Autoplay with pause on hover
    useEffect(() => {
      if (paused || images.length <= 1) return;
      const id = setInterval(() => {
        setSlide((s) => (s + 1) % images.length);
      }, 3000);
      return () => clearInterval(id);
    }, [paused, images.length]);

    // Touch swipe handlers
    const onTouchStart = (e) => {
      touchStartXRef.current = e.touches[0].clientX;
    };
    const onTouchMove = (e) => {
      if (touchStartXRef.current == null) return;
      const dx = e.touches[0].clientX - touchStartXRef.current;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next(); else prev();
        touchStartXRef.current = null;
      }
    };
    const onTouchEnd = () => {
      touchStartXRef.current = null;
    };

    return (
      <div
        className="bg-surface rounded-2xl shadow-lg overflow-hidden border border-border cursor-pointer"
        onMouseEnter={() => { if (!isTouch) setPaused(false); }}
        onMouseLeave={() => { if (!isTouch) setPaused(true); }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onClick={() => openLightbox(project.id, slide)}
      >
        {/* Slider viewport */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide}
              src={currentSrc || fallbackImage}
              alt="Interior Slide"
              className="w-full h-56 object-cover will-change-transform will-change-opacity"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              loading="eager"
              decoding="async"
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                e.currentTarget.src = fallbackImage;
              }}
            />
          </AnimatePresence>
          {/* Prev / Next controls */}
          {images.length > 1 && (
            <>
              <button
                aria-label="Previous"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-8 h-8 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
              >
                ‹
              </button>
              <button
                aria-label="Next"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-8 h-8 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Dots */}
        {images.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 py-2">
            {images.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full ${i === slide ? "bg-primary" : "bg-border"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSlide(i);
                }}
              />
            ))}
          </div>
        )}

        <div className="p-4">
          <p className="text-text-muted text-sm">{project.category.title}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-background py-16 sm:py-20 px-4 sm:px-6 font-sans text-text">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto text-center mb-10 sm:mb-12 mt-4 sm:mt-6"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-primary mb-3 sm:mb-4">
          Creative <span className="text-text">Interior Designs</span>
        </h2>

        <p className="text-text-muted text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
          Browse our portfolio of stunning interior projects.
        </p>
      </motion.div>
      <hr className="my-10 border-t-2 border-border" />

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-8 sm:mb-12">
        {CATEGORY_ORDER.map((category) => (
          <button
            key={category.firebaseKey}
            onClick={() => {
              setSelectedCategory(category.firebaseKey);
              setVisibleProjects(6);
            }}
            className={`btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5 ${
              selectedCategory === category.firebaseKey
                ? "bg-primary text-white shadow"
                : "bg-surface text-text hover:bg-primary hover:text-white"
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading && <p className="text-center">Loading designs...</p>}

      {/* Error */}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Projects Grid */}
      {!loading && !error && (
        <>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-7xl mx-auto px-1 sm:px-0"
          >
            <AnimatePresence>
              {projectsToShow.length > 0 ? (
                projectsToShow.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={cardVariants}
                    whileHover="hover"
                    layout
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))
              ) : (
                <p className="text-center col-span-full">
                  No projects found for "{selectedCategory}".
                </p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Show More */}
          {visibleProjects < filteredProjects.length && (
            <div className="text-center mt-12">
              <button
                onClick={loadMoreProjects}
                className="btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5"
              >
                View More Designs
              </button>
            </div>
          )}
        </>
      )}

      {/* Lightbox Modal */}
      {isLightboxOpen && lightboxImages.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80"
            onClick={closeLightbox}
          />

          {/* Modal content */}
          <div className="relative z-10 max-w-5xl w-full mx-4 bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative w-full h-[60vh] sm:h-[70vh] bg-black">
              <img
                src={lightboxImages[currentImageIndex] || fallbackImage}
                alt={lightboxTitle}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
              />

              {/* Prev / Next */}
              <button
                aria-label="Previous"
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  prevSlide();
                }}
              >
                ‹
              </button>
              <button
                aria-label="Next"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  nextSlide();
                }}
              >
                ›
              </button>
              {/* Close */}
              <button
                aria-label="Close"
                className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
              >
                ✕
              </button>
            </div>

            {/* Caption */}
            <div className="p-4 sm:p-5">
              <div className="flex items-center justify-between text-sm text-text-muted mb-2">
                <span>{lightboxTitle}</span>
                <span>
                  {currentImageIndex + 1} / {lightboxImages.length}
                </span>
              </div>
              <p className="text-text text-base">
                Explore our interior design inspiration in the {lightboxTitle} category.
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {lightboxImages.map((img, idx) => (
                  <button
                    key={idx}
                    className={`border rounded-md overflow-hidden ${idx === currentImageIndex ? "ring-2 ring-primary" : ""}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(idx);
                    }}
                  >
                    <img
                      src={img || fallbackImage}
                      alt={`Thumb ${idx + 1}`}
                      className="w-full h-16 object-cover"
                      onError={(e) => {
                        e.currentTarget.src = fallbackImage;
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
