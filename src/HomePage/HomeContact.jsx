import React, { useState } from "react";
import { FiPhone, FiMail, FiInstagram } from "react-icons/fi"; // Phone, Mail, Instagram
import { FaYoutube, FaPinterest } from "react-icons/fa"; // YouTube & Pinterest
import { FaStar } from "react-icons/fa"; // For stars
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const number = "918770112022"; // primary WhatsApp
    const msg = encodeURIComponent(
      [
        `Hello, I would like to contact Urban Era Builders.`,
        formData.name ? `Name: ${formData.name}` : null,
        formData.email ? `Email: ${formData.email}` : null,
        formData.phone ? `Phone: ${formData.phone}` : null,
        formData.message ? `Message: ${formData.message}` : null,
      ]
        .filter(Boolean)
        .join("\n")
    );
    const href = `https://wa.me/${number}?text=${msg}`;
    window.open(href, "_blank");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <motion.section
      id="contact"
      className="py-16 md:py-24 bg-background font-sans transition-colors duration-300"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-surface border border-border/60 rounded-3xl shadow-premium overflow-hidden md:flex md:items-stretch text-text"
          variants={itemVariants}
        >
          {/* Left Side: Client Details & Socials */}
          <div className="md:w-1/2 p-8 sm:p-12 md:p-16 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4 block text-text">
              Get in Touch
            </h2>
            <p className="mb-8 block text-sm font-medium text-text">
              Hum aapke sabhi sawalon ka jawab dene ke liye taiyar hain. Humse
              sampark karen aur hum jald hi aapse judenge.
            </p>

            <div className="space-y-6 mb-8">
              <ContactDetail
                icon={<FiPhone className="h-6 w-6 icon-themed" />}
                title="Phone Number"
                value="+91 8770112022"
                link="tel:+918770112022"
              />
              <ContactDetail
                icon={<FiPhone className="h-6 w-6 icon-themed" />}
                title="Phone Number"
                value="+91 9200303900"
                link="tel:+919200303900"
              />
              <ContactDetail
                icon={<FiMail className="h-6 w-6 icon-themed" />}
                title="Email"
                value="urbanerabuilder@gmail.com"
                link="mailto:urbanerabuilder@gmail.com"
              />
              <ContactDetail
                icon={<FiInstagram className="h-6 w-6 icon-themed" />}
                title="Instagram"
                value="@urbanera.studio"
                link="https://www.instagram.com/urbanera.studio?igsh=MXVwcjJoeHd0bXg3dw=="
              />
              <ContactDetail
                icon={<FaYoutube className="h-6 w-6 icon-themed" />}
                title="YouTube"
                value="@UrbaneraBuilders"
                link="https://www.youtube.com/@UrbaneraBuilders"
              />
              <ContactDetail
                icon={<FaPinterest className="h-6 w-6 icon-themed" />}
                title="Pinterest"
                value="@UrbanEraBuilder"
                link="https://in.pinterest.com/urbanerabuilder/"
              />
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="md:w-1/2 p-8 sm:p-12 md:p-16 text-text">
            <form onSubmit={handleSubmit} className="space-y-6">
              <InputField
                label="Full Name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />
              <InputField
                label="Email Address (Optional)"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              <InputField
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Apna message yahan likhen..."
                  className="block w-full px-4 py-3 rounded-md bg-surface border border-border text-text placeholder:text-text-muted shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-30"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div>
                <button
                  type="submit"
                  className="w-full btn-primary flex justify-center py-3 px-6 rounded-xl shadow-sm text-base font-semibold text-white hover:scale-[1.01] transition-all duration-300"
                >
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Google Map */}
        <motion.div
          className="mt-8 rounded-2xl shadow-xl overflow-hidden border border-border/50"
          variants={itemVariants}
        >
          <iframe
            title="Google Map Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2865.224626067243!2d75.88831897407456!3d22.7374066793746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdb7d908e5f9%3A0x2d3ee294ab92b24f!2sUrban%20Era%20Builders!5e1!3m2!1sen!2sin!4v1759149341945!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "350px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </motion.section>
  );
}

const ContactDetail = ({ icon, title, value, link }) => (
  <motion.div className="flex items-start" variants={itemVariants}>
    {icon}
    <div className="ml-4">
      <h4 className="font-semibold text-lg">{title}</h4>
      {link ? (
        <a
          href={link}
          className="text-sm opacity-80 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {value}
        </a>
      ) : (
        <p className="text-sm opacity-80">{value}</p>
      )}
    </div>
  </motion.div>
);

const InputField = ({ label, name, type, placeholder, value, onChange }) => (
  <motion.div className="space-y-2" variants={itemVariants}>
    <label htmlFor={name} className="block text-sm font-medium text-text">
      {label}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      placeholder={placeholder}
      className="block w-full px-4 py-3 rounded-md bg-surface border border-border shadow-sm focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-30"
      value={value}
      onChange={onChange}
    />
  </motion.div>
);
