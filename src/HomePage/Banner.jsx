import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Banner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-[75vh] sm:min-h-[80vh] md:min-h-[85vh] lg:min-h-[90vh] flex items-end justify-center pt-16 pb-10 sm:pt-24 overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="./videos/intro_vid.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Subtle dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 z-[1]" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto sm:px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between lg:gap-8">
          {/* Right Text Content */}
          <div
            className={`w-full transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            } flex flex-col items-center lg:items-start lg:text-center pb-6`}
          >
            <div
              className="bg-transparent rounded-2xl p-4 sm:p-6 shadow-2xl mt-14 border border-white/20 hover:border-white/40 transition-all duration-500 relative overflow-hidden"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold leading-tight mb-3 sm:mb-4 text-white">
                <span className="text-white">Elevate Your</span>{" "}
                <span className="text-yellow-400">Space</span>
              </h1>

              <p className="hidden lg:block text-lg text-white/90 mb-6 leading-relaxed">
                Discover exquisite interior and exterior designs that transform
                ordinary spaces into extraordinary experiences. Premium
                craftsmanship meets innovative design for unparalleled results.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-center gap-3 sm:gap-4">
                <Link
                  to="/interiorDesigns"
                  className="px-5 py-3 text-sm sm:text-base font-semibold rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  Explore Designs
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <Link
                  to="/contact"
                  className="px-5 py-3 text-sm sm:text-base font-semibold rounded-xl bg-transparent border-2 border-white/40 text-white hover:bg-white/20 hover:border-white/60 transition-all duration-300"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
