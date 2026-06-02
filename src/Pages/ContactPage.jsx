import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const number = '918770112022';
    const msg = encodeURIComponent([
      `Hello, I would like to contact Urban Era Builders.`,
      formData.name ? `Name: ${formData.name}` : null,
      formData.phone ? `Phone: ${formData.phone}` : null,
      formData.message ? `Message: ${formData.message}` : null,
    ].filter(Boolean).join('\n'));
    const href = `https://wa.me/${number}?text=${msg}`;
    window.open(href, '_blank');
    setFormData({ name: "", phone: "", message: "" });
  };

  const WA_NUMBERS = ['918770112022', '919200303900'];
  const whatsappMsg = encodeURIComponent(
    `Hello, I would like to know more about your design services. My name is ${formData.name}.`
  );
  const whatsappLink1 = `https://wa.me/${WA_NUMBERS[0]}?text=${whatsappMsg}`;
  const whatsappLink2 = `https://wa.me/${WA_NUMBERS[1]}?text=${whatsappMsg}`;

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

  return (
    <>
      <div className="hidden">
        {/* SEO के लिए Meta Title. आपके संदर्भ के लिए। */}
        <title>Contact – Home & Interior Design Services</title>
      </div>
      

      <motion.section
        id="contact"
        ref={ref}
        className="bg-background py-20 px-6 font-sans overflow-hidden transition-colors duration-300"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <div className="max-w-7xl mx-auto mt-6  ">
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-primary mb-4"
              variants={itemVariants}
            >
              Get in <span className="text-text">Touch</span>
            </motion.h2>
            <motion.p
              className="text-text-muted text-lg max-w-2xl mx-auto"
              variants={itemVariants}
            >
              We’d love to hear from you. Fill out the form below or connect with us directly.
            </motion.p>
          </div>
          <hr className="my-10 border-t-2 border-border" />
          {/* Flex container for form and contact info */}
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            {/* Contact Form - Left Side */}
            <motion.div 
              variants={itemVariants} 
              className="w-full lg:w-1/2 flex flex-col"
            >
              <form onSubmit={handleSubmit} className="bg-surface p-8 rounded-2xl shadow-xl flex-1 border border-border/50">
                <div className="mb-6">
                  <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-md bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="phone" className="block text-sm font-medium text-text mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-md bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-md bg-surface border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  className="w-full btn-primary text-white py-3 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-[1.01]"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send on WhatsApp
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info and Map - Right Side */}
            <motion.div 
              variants={itemVariants} 
              className="w-full lg:w-1/2 flex flex-col"
            >
              <div className="bg-surface p-8 rounded-2xl shadow-xl mb-8 flex-1 border border-border/50">
                <h3 className="text-xl md:text-2xl font-bold text-primary mb-6">
                  Connect with Us
                </h3>
                <ul className="space-y-5 text-text mb-6">
                  <li className="flex items-center">
                    <FiPhone className="text-primary mr-4 text-2xl flex-shrink-0" />
                    <a href="tel:+918770112022" className="hover:text-primary-dark transition-colors">
                      +91  8770112022 / +91 9200303900
                    </a>
                  </li>
                  <li className="flex items-center">
                    <FiMail className="text-primary mr-4 text-2xl flex-shrink-0" />
                    <a href="mailto:urbanerabuilder@gmail.com" className="hover:text-primary-dark transition-colors">
                      urbanerabuilder@gmail.com
                    </a>
                  </li>
                  <li className="flex items-start">
                    <FiMapPin className="text-primary mr-4 text-2xl mt-1 flex-shrink-0" />
                    <span> Shopping Complex, D 83, opp. Dainik Bhaskar Building, Opposite Press Complex, Complex, Choti Khajrani, Indore, Madhya Pradesh 452010 </span>
                  </li>
                </ul>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <motion.a
                    href={whatsappLink1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold transition-all duration-300 hover:bg-[#1EBE5A] hover:shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaWhatsapp className="text-xl mr-2" />
                    WhatsApp: 8770112022
                  </motion.a>
                  <motion.a
                    href={whatsappLink2}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold transition-all duration-300 hover:bg-[#1EBE5A] hover:shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaWhatsapp className="text-xl mr-2" />
                    WhatsApp: 9200303900
                  </motion.a>
                </div>
              </div>

              {/* Google Map */}
              <motion.div
                className="rounded-2xl shadow-xl overflow-hidden flex-1 border border-border/50"
                variants={itemVariants}
              >
                <iframe
                  title="Google Map Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2865.224626067243!2d75.88831897407456!3d22.7374066793746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdb7d908e5f9%3A0x2d3ee294ab92b24f!2sUrban%20Era%20Builders!5e1!3m2!1sen!2sin!4v1759149341945!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: '350px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
}