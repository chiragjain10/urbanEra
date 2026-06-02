// src/pages/ProjectsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { db } from "../Firebase"; // apna Firebase config import karo
import { collection, getDocs } from "firebase/firestore";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Firebase se data fetch
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "projects")); // Firestore collection ka naam "projects"
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProjects(data);
      } catch (error) {
        console.error("Error fetching projects: ", error);
      }
    };

    fetchProjects();
  }, []);

  // Filtered data
  const filteredProjects =
    selectedType === "All"
      ? projects
      : projects.filter((project) => project.planType === selectedType);

  const openLightbox = (project) => {
    // Collect up to 4 images from available fields
    const imgs = [
      project.projectImage || project.imageUrl || project.image,
      project.firstFloorImage,
      project.groundFloorImage,
      project.additionalImage,
    ].filter(Boolean);
    if (imgs.length === 0) return;
    setCurrentImages(imgs);
    setCurrentIndex(0);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => setIsLightboxOpen(false);
  const nextSlide = () => setCurrentIndex((i) => (i + 1) % currentImages.length);
  const prevSlide = () => setCurrentIndex((i) => (i - 1 + currentImages.length) % currentImages.length);

  return (
    <section id="projects" className="bg-background text-text py-20 px-6 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 mt-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text mb-2 heading-underline">
            Our <span className="text-primary">Projects</span>
          </h2>
          
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Explore our completed projects and see how we turn visions into reality.
          </p>
        </div>
        <hr className="my-10 border-t-2 border-border" />
        {/* Filter Buttons */}
        {/* <div className="flex justify-center gap-4 mb-10">
          {[
            "All", "1 BHK", "2 BHK", "3 BHK", "Duplex", "Commercial"
          ].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-5 py-2 rounded-full font-medium transition-all border ${
                selectedType === type
                  ? "bg-primary text-white border-primary shadow-lg"
                  : "bg-surface text-text border-border hover:bg-primary/10 hover:text-primary"
              }`}
            >
              {type}
            </button>
          ))}
        </div> */}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openLightbox(project)}
                className="bg-surface border border-border/60 rounded-2xl shadow-premium overflow-hidden flex flex-col hover:shadow-premium hover:border-primary/40 transition-all cursor-pointer"
              >
                <div className="relative w-full h-64 overflow-hidden">
                  <img
                    src={project.imageUrl || project.image || project.projectImage}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Year */}
                  {project.year && (
                    <span className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold shadow-md">
                      {project.year}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h5 className="text-2xl font-bold text-text mb-2">
                    {project.name || project.title}
                  </h5>
                  {project.location && (
                    <p className="text-text-muted font-medium mb-1 flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-2 text-gray-500"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {project.location}
                    </p>
                  )}

                  {/* Description */}
                  {/* <div className="mt-4 flex-1">
                    <h4 className="font-semibold text-text mb-2">
                      Scope of Work:
                    </h4>
                    <p className="text-sm text-text-muted leading-relaxed">
                      {project.description || project.scope}
                    </p>
                  </div> */}
                </div>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-text-muted">
              No projects available
            </p>
          )}
        </div>
        {/* Lightbox */}
        {isLightboxOpen && currentImages.length > 0 && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/80" onClick={closeLightbox} />
            <div className="relative z-10 max-w-5xl w-full mx-4 bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden">
              <div className="relative w-full h-[70vh] bg-black">
                <img
                  src={currentImages[currentIndex]}
                  alt={`Project image ${currentIndex + 1}`}
                  className="w-full h-full object-contain"
                />
                <button aria-label="Previous" className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center" onClick={prevSlide}>‹</button>
                <button aria-label="Next" className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center" onClick={nextSlide}>›</button>
                <button aria-label="Close" className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black rounded-full w-10 h-10 flex items-center justify-center" onClick={closeLightbox}>✕</button>
              </div>
              <div className="p-3 text-center text-sm text-text-muted">
                {currentIndex + 1} / {currentImages.length}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
