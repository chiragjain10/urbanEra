import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaHeart, FaStar, FaHandshake, FaPalette } from "react-icons/fa"; // Import new icons

const reasons = [
  {
    icon: <FaPalette className="text-4xl icon-themed" />,
    title: "Tailored Designs",
    description:
      "We believe every space has a unique story. Our designs are customized to reflect your personal style and needs.",
  },
  {
    icon: <FaHandshake className="text-4xl icon-themed" />,
    title: "Client-Centric Approach",
    description:
      "Your satisfaction is our priority. We work closely with you from concept to completion, ensuring a seamless experience.",
  },
  {
    icon: <FaStar className="text-4xl icon-themed" />,
    title: "Exceptional Quality",
    description:
      "We use only the highest quality materials and skilled craftsmanship to ensure your space is built to last.",
  },
  {
    icon: <FaHeart className="text-4xl icon-themed" />,
    title: "Passion for Excellence",
    description:
      "Our team is driven by a passion for creating beautiful, functional spaces that you’ll love for years to come.",
  },
];

export default function WhyChooseUs() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2, // Trigger when 20% of the section is visible
  });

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
        stiffness: 100,
        damping: 12,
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
        stiffness: 100,
        damping: 12,
        duration: 0.8,
      },
    },
  };

  return (
    <motion.section
      id="why-choose-us"
      ref={ref}
      className="bg-background py-20 px-6 font-sans overflow-hidden transition-colors duration-300"
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto text-center mb-12">
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold tracking-tight text-text mb-3 heading-underline"
          variants={headingVariants}
        >
          Why <span className="text-primary">Choose Us</span>
        </motion.h2>
        
        <motion.p
          className="text-text-muted text-lg max-w-2xl mx-auto"
          variants={headingVariants}
        >
          We are dedicated to creating spaces that are not just beautiful, but also truly yours.
        </motion.p>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"
        variants={containerVariants}
      >
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            className="bg-surface border border-border/60 hover:border-primary/40 rounded-2xl shadow-lg hover:shadow-2xl p-8 text-center transition-all duration-300 hover:-translate-y-1"
            variants={itemVariants}
          >
            <div className="flex justify-center items-center w-16 h-16 mx-auto bg-primary/10 rounded-full mb-6 border border-primary/20">
              {reason.icon}
            </div>
            <h3 className="text-xl font-semibold text-text group-hover:text-primary transition-colors mb-3">
              {reason.title}
            </h3>
            <p className="text-text-muted text-sm">{reason.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}