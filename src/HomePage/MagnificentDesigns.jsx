import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import PopupForm from "../Component/PopupFrom";

// Array of design projects with multiple images for each
const projects = [
  {
    id: 1,
    title: "Elevation",
    description: "A clean and elegant design focused on open spaces and natural light.",
    images: [
      "images/Elevation.png",
      "images/elevastionNew1.png",
      "images/elevastionNew2.png",
      "images/elevastionNew3.png"
    ],
  },
  {
    id: 2,
    title: "Floor Plan",
    description: "Bringing rustic charm and a cozy, inviting feel to a contemporary home.",
    images: [
      "images/flooer.avif",
      "images/PlanNew1.png",
      "images/PlanNew2.png",
      "images/PlanNew3.png"
    ],
  },
  {
    id: 3,
    title: "Commerical",
    description: "A bold design combining raw textures and sleek finishes for a unique urban look.",
    images: [
      "images/commerical.png",
      "images/CommercicalNew1.jpg",
      "images/commercicalNew2.jpg",
      "images/commercicalNew3.jpg"
    ],
  },
  {
    id: 4,
    title: "Bed Room",
    description: "Spacious and luxurious villa design with premium amenities and stunning views.",
    images: [
      "images/bedRoom.png",
      // "images/bedroomNew1.png",
      "images/bedroomNew2.jpg",
      "images/bedroomNew3.jpg"
    ],
  },
  {
    id: 5,
    title: "Kitchen",
    description: "Modern apartment design maximizing space efficiency and contemporary aesthetics.",
    images: [
      "images/Kitchen.png",
      "images/Kicthannew1.jpg",
      "images/kitchanNew2.jpg",
      // "images/kitchennew3.jpg"
    ],
  },
  {
    id: 6,
    title: "AI Enchance",
    description: "Classic design with modern comforts, perfect for family living and entertaining.",
    images: [
      "images/ai.png",
      "images/AI9.png",
      "images/Ai10.png",
      "images/AI11.png"
    ],
  },
];

// Image slider component for each card
const ImageSlider = ({ images, title, onImageInteraction, isHovered }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide functionality - only when card is hovered
  useEffect(() => {
    // Agar sirf 1 image hai toh auto-slide ki zarurat nahi
    if (images.length <= 1 || !isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 1050); // 1.5 second

    // Cleanup interval on unmount or when hover state changes
    return () => clearInterval(interval);
  }, [images.length, isHovered]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index, e) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  // Handle image area click - only open popup if clicking directly on image (not buttons)
  const handleImageClick = (e) => {
    // Check if click was on the image itself, not on buttons or dots
    if (e.target === e.currentTarget || e.target.tagName === 'IMG') {
      onImageInteraction();
    }
  };

  return (
    <div 
      className="relative w-full h-72 overflow-hidden group"
      onClick={handleImageClick}
    >
      {/* Main Image with smooth transition */}
      <motion.img
        key={currentIndex}
        src={images[currentIndex]}
        alt={`${title} - Image ${currentIndex + 1}`}
        className="w-full h-full object-contain cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        onError={(e) => {
          e.target.src = "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
        }}
      />
      
      {/* Navigation Arrows - Only show if multiple images */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
            aria-label="Next image"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots Indicator - Only show if multiple images */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={(e) => goToImage(index, e)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Image Counter - Only show if multiple images */}
      {images.length > 1 && (
        <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* Auto-slide indicator - Show when auto-slide is active */}
      {images.length > 1 && isHovered && (
        <div className="absolute top-3 left-3 bg-green-500/80 text-white text-xs px-2 py-1 rounded-full z-10">
          Auto
        </div>
      )}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default function MagnificentDesigns() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [popupOpen, setPopupOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("Floor Plan");
  const [hoveredCard, setHoveredCard] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "tween",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const handleCardClick = (title) => {
    setSelectedService(title);
    setPopupOpen(true);
  };

  const handleTitleClick = (e, title) => {
    e.stopPropagation();
    setSelectedService(title);
    setPopupOpen(true);
  };

  const handleDescriptionClick = (e, title) => {
    e.stopPropagation();
    setSelectedService(title);
    setPopupOpen(true);
  };

  const handleMouseEnter = (cardId) => {
    setHoveredCard(cardId);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
  };

  return (
    <motion.section
      id="magnificent-designs"
      ref={ref}
      className="bg-background py-20 px-6 font-sans overflow-hidden transition-colors duration-300"
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-3 heading-underline"
          variants={itemVariants}
        >
          Magnificent <span className="text-primary">House Designs</span>
        </motion.h2>
        
        <motion.p
          className="text-text-muted text-lg max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Explore our collection of stunning house designs that blend artistry with functionality.
        </motion.p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        variants={containerVariants}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="gradient-cap bg-surface border border-border/60 hover:border-primary/40 rounded-2xl shadow-premium overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-premium hover:scale-[1.02] group"
            variants={itemVariants}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
            onClick={() => handleCardClick(project.title)}
            onMouseEnter={() => handleMouseEnter(project.id)}
            onMouseLeave={handleMouseLeave}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { 
              if (e.key === 'Enter' || e.key === ' ') { 
                handleCardClick(project.title); 
              } 
            }}
          >
            {/* Image Slider Component */}
            <ImageSlider 
              images={project.images} 
              title={project.title}
              onImageInteraction={() => handleCardClick(project.title)}
              isHovered={hoveredCard === project.id}
            />
            
            <div className="p-6 text-center">
              <h3 
                className="text-xl font-semibold text-text group-hover:text-primary transition-colors mb-2 cursor-pointer"
                onClick={(e) => handleTitleClick(e, project.title)}
              >
                {project.title}
              </h3>
              <p 
                className="text-text-muted text-sm cursor-pointer"
                onClick={(e) => handleDescriptionClick(e, project.title)}
              >
                {project.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Popup Form */}
      {popupOpen && (
        <PopupForm
          open={popupOpen}
          onClose={() => setPopupOpen(false)}
          defaultService={selectedService}
        />
      )}
    </motion.section>
  );
}