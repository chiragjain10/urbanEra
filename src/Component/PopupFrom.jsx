import React, { useEffect, useState } from "react";

const WHATSAPP_NUMBERS = ["918770112022", "919200303900"];

const PopupForm = ({ onClose = () => {}, defaultService = "" }) => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup on every page load with a small delay
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  const [formData, setFormData] = useState({
    userName: "",
    phoneNumber: "",
    city: "",
    serviceType: "",
    requirement: "",
  });


  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      serviceType: defaultService || prev.serviceType,
    }));
  }, [defaultService]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // WhatsApp message format
    const msg = encodeURIComponent(
      `Hello! I am ${formData.userName || ""} from ${formData.city || ""}.\n\n` +
      `📞 Phone: ${formData.phoneNumber || ""}\n` +
      `🛠 Service: ${formData.serviceType || "Not specified"}\n` +
      `${formData.requirement ? "📝 Requirement: " + formData.requirement : ""}`
    );

    // Redirect to WhatsApp (first number)
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBERS[0]}?text=${msg}`;
    window.open(whatsappLink, "_blank");

    // Reset and close popup
    setFormData({
      userName: "",
      phoneNumber: "",
      city: "",
      serviceType: "",
      requirement: "",
    });
    setShowPopup(false);
    onClose();
  };

  const closePopup = () => {
    setShowPopup(false);
    onClose();
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 bg-black/80 overflow-y-auto h-full w-full flex justify-center items-center z-[80] backdrop-blur-sm">
      <div className="relative p-6 sm:p-7 bg-gray-900 text-white border border-gray-700 w-96 max-w-sm mx-auto rounded-2xl shadow-xl max-h-[85vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={closePopup}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors duration-200"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-lg sm:text-xl font-bold text-white mb-3 text-center">
          Get a Free Consultation!
        </h3>
        <p className="text-xs text-gray-400 text-center mt-4">
          Enter your details below and we’ll contact you via WhatsApp.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Service Type Dropdown */}
          <div>
            <label htmlFor="serviceType" className="sr-only">
              Service Type
            </label>
            <select
              id="serviceType"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
            >
              <option value="">Choose our Service</option>
              <option>Floor Plan</option>
              <option>Interior design</option>
              <option>3D Elevation</option>
              <option>Complete Design</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <input
              type="text"
              id="userName"
              name="userName"
              value={formData.userName}
              onChange={handleInputChange}
              placeholder="Your Name"
              required
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
            />
          </div>

          {/* Phone */}
          <div>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="Your Phone Number"
              required
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
            />
          </div>

          {/* City */}
          <div>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Your City"
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
            />
          </div>

          {/* Requirement */}
          <div>
            <textarea
              id="requirement"
              name="requirement"
              rows={2}
              value={formData.requirement}
              onChange={handleInputChange}
              placeholder="Requirement"
              className="w-full px-4 py-2 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-green-500/20"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
