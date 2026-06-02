import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function FeaturedServices() {
  const services = [
    {
      title: "Floor Plans",
      image: "/images/Ground Floor.png", // Replace with your actual image path
      description: "Detailed and accurate floor planning tailored to your space.",
    },
    {
      title: "3D Design",
      image: "/images/3dNew.png", // Replace with your actual image path
      description: "Immersive 3D models that bring your ideas to life.",
    },
    {
      title: "Interior",
      image: "/images/interi.png", // Replace with your actual image path
      description: "Elegant interior design solutions with a cozy touch.",
    },

    {
      title: "Projects",
      image: "images/Project.jpg",
      description: "Complete project execution from start to finish.",
    }
  ];

  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1, // Reduced threshold for better mobile detection
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  // Animation variants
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
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
        duration: 0.6,
      },
    },
  };

  const headingVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.section
      id="services"
      className="bg-background py-16 md:py-20 px-4 sm:px-6 font-sans overflow-hidden transition-colors duration-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto text-center mb-8 md:mb-12">
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text heading-underline"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Our Featured <span className="text-primary">Services</span>
        </motion.h2>
        
        <motion.p
          className="text-text-muted mt-3 md:mt-4 text-base md:text-lg max-w-2xl mx-auto px-2"
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Explore our range of premium interior solutions designed to inspire your lifestyle.
        </motion.p>
      </div>

      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto px-2 sm:px-0"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        {services.map((service, index) => {
          // Map service title to routes
          const to =
            service.title === "Floor Plans" ? "/floorPlans" :
            service.title === "3D Design" ? "/exteriors" :
            service.title === "Interior" ? "/interiorDesigns" :
            "/projects";

          return (
            <Link key={index} to={to} className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl">
              <motion.div
                className="relative gradient-cap bg-surface border border-border/60 hover:border-primary/40 rounded-xl md:rounded-2xl shadow-premium p-4 md:p-6 text-center transition-all duration-300 hover:scale-[1.02] active:scale-[1.01] hover:shadow-premium h-72 md:h-80 overflow-hidden touch-manipulation"
                variants={itemVariants}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
              >
                {/* Background Image with base overlay */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 sm:group-hover:scale-110 group-active:scale-110"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzM0NTA5RiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9IjAuMzVlbSI+U2VydmljZSBJbWFnZTwvdGV4dD48L3N2Zz4=';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/30 to-transparent transition-all duration-500"></div>
                </div>

                {/* Always-visible Title */}
                {/* <div className="relative z-10 h-full flex flex-col justify-end pb-2  ">
                  <h3 className="text-xl md:text-2xl font-bold text-black mb-2 drop-shadow-lg">
                    {service.title}
                  </h3>
                </div> */}

                {/* Hover/Focus Overlay with Title + Description */}
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 transition-opacity duration-300">
                  <div className="text-center max-w-xs px-4">
                    <h4 className="text-white text-lg md:text-xl font-semibold mb-2 drop-shadow">
                      {service.title}
                    </h4>
                    <p className="text-white/95 text-sm md:text-base leading-snug">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>

    </motion.section>
  );
}