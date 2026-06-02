import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { useInView } from "react-intersection-observer";

const testimonials = [
  {
    id: 1,
    name: "Mohit Verma",
    role: "Home Owner",
    feedback: "Quality work, Timely work completion With Affordable rates.",
  },
  {
    id: 2,
    name: "Arvind sahu",
    role: "Office Manager",
    feedback: "Our office interior now looks modern and stylish. Clients love visiting our workspace!",
  },
  {
    id: 3,
    name: "Palakchhabra Palakch",
   
    feedback: "The design team brought my restaurant to life. The atmosphere has become a customer magnet.",

    id: 4,
    name: "Ritesh Gangole",
    feedback: "Requirements full filled with urban Era builder's.Er kamal jadavji",

    id: 5,
    name: "Nitin Nishant",
    feedback: "The team delivered an excellent design that perfectly balanced functionality and aesthetics. Their attention to detail and ability to understand our vision made the entire process smooth and stress-free. Highly recommended!",

    id: 6,
    name: "Sai Kiran",
    feedback: "Creative, professional, and reliable — this firm transformed our ideas into a beautiful, practical space. From concept to execution, they showed great commitment and innovation 💯",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Auto scroll functionality
  useEffect(() => {
    if (!autoPlay || !inView) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000); // 5 seconds interval

    return () => clearInterval(interval);
  }, [autoPlay, inView]); // Dependencies added

  // Pause auto-play when user hovers over slider
  const handleMouseEnter = () => {
    setAutoPlay(false);
  };

  const handleMouseLeave = () => {
    setAutoPlay(true);
  };

  // Animation variants for the whole section
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <motion.section
      id="testimonials"
      ref={ref}
      className="bg-background py-20 px-6 font-sans overflow-hidden transition-colors duration-300"
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center mb-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-text mr-4">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
        </div>
        <div className="mx-auto h-1.5 w-20 bg-gradient-to-r from-primary to-accent rounded-full mb-6"></div>

        <div
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[index].id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-surface border border-border/60 shadow-premium rounded-xl p-8"
            >
              <p className="text-lg text-text italic mb-6">
                “{testimonials[index].feedback}”
              </p>
              <h4 className="text-xl font-semibold text-primary">
                {testimonials[index].name}
              </h4>
              <p className="text-text-muted font-medium">
                {testimonials[index].role}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-primary text-white p-3 rounded-full shadow-lg hover:brightness-110 transition"
          >
            <FiChevronLeft className="icon-themed" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary text-white p-3 rounded-full shadow-lg hover:brightness-110 transition"
          >
            <FiChevronRight className="icon-themed" />
          </button>

          {/* Auto-play indicator */}
          <div className="flex justify-center mt-4 space-x-1">
            {testimonials.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? "bg-primary w-6" : "bg-gray-300 w-1.5"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}