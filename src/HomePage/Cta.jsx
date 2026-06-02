import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

export default function CallToAction() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
        duration: 0.8,
      },
    },
  };

  const buttonVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
        delay: 0.5,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(52, 80, 159, 0.3)", // Updated shadow color
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  return (
    <motion.section
      id="cta"
      className="bg-primary dark:bg-slate-900 py-24 px-6 font-sans overflow-hidden transition-colors duration-300" // Themed background, responds to dark mode
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        ref={ref}
        className="max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight" // Headline stays white for contrast
          variants={itemVariants}
        >
         <div className="text-white/80 dark:text-primary">
          Ready to <span className="text-white/80 dark:text-primary">Design</span> Your Dream Space?
         </div>
        </motion.h2>
        <motion.p
          className="text-white/90 dark:text-slate-200 text-xl mb-10 max-w-3xl mx-auto transition-colors" // Themed paragraph color
          variants={itemVariants}
        >
          Let us help you bring your vision to life. Our team of expert designers is ready to create a space that’s not just beautiful, but perfectly tailored to your lifestyle.
        </motion.p>
        <motion.a
          href="#contact"
          className="inline-block font-bold px-10 py-4 rounded-full shadow-lg transition duration-300 transform hover:scale-105 
          bg-white text-text dark:bg-white/10 dark:text-white dark:border dark:border-white/20" // Light: white button; Dark: translucent button with border
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
        >
          Get Your Free Quote
        </motion.a>
      </motion.div>
    </motion.section>
  );
}