// Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import {
  MapIcon,
  BuildingOffice2Icon,
  PaintBrushIcon,
  CubeTransparentIcon,
  UsersIcon,
  BookOpenIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const navItems = [
    { name: "Floor Plans", icon: MapIcon, to: "/floorPlans" },
    { name: "Exteriors", icon: BuildingOffice2Icon, to: "/exteriors" },
    { name: "Interior Design", icon: PaintBrushIcon, to: "/interiorDesigns" },
    { name: "Projects", icon: CubeTransparentIcon, to: "/projects" },
    { name: "About Us", icon: UsersIcon, to: "/aboutUs" },
    { name: "Blog", icon: BookOpenIcon, to: "/blog" },
  ];

  const quickLinks = [
    { name: "Contact", to: "/contact" },
    { name: "Blog", to: "/blog" },
    { name: "Projects", to: "/projects" },
    { name: "About Us", to: "/aboutUs" },
  ];

  return (
    <footer className="bg-surface text-text pt-12 pb-6 px-6 md:px-16 border-t border-border gradient-cap">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Info */}
        <div>
          <h2 className="text-3xl font-bold tracking-wide text-primary">DesignCraft</h2>
          <p className="mt-4 text-sm text-text-muted leading-relaxed">
            Transforming homes & offices with modern interior and 3D design
            solutions. Bringing your dream spaces to life.
          </p>

          {/* Social Media */}
          <div className="flex space-x-4 mt-4 text-text-muted">
            <a
              href="https://www.facebook.com/UrbanErabuilders"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary dark:hover:text-accent transition"
            >
              <FaFacebook className="w-6 h-6 icon-themed" />
            </a>
            <a
              href="https://www.instagram.com/urbanera.studio?igsh=MXVwcjJoeHd0bXg3dw=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary dark:hover:text-accent transition"
            >
              <FaInstagram className="w-6 h-6 icon-themed" />
            </a>
            <a
              href="https://www.linkedin.com/company/105326540/admin/dashboard/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary dark:hover:text-accent transition"
            >
              <FaLinkedin className="w-6 h-6 icon-themed" />
            </a>
          </div>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary">Our Services</h3>
          <ul className="space-y-3 text-sm">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="flex items-center gap-2 hover:text-primary dark:hover:text-accent transition"
                  >
                    <Icon className="h-5 w-5 icon-themed transition" />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  className="hover:text-primary dark:hover:text-accent transition cursor-pointer"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-primary">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-5 w-5 icon-themed" />
              <div className="flex flex-col">
                <a
                  href="tel:+918770112022"
                  className="hover:text-primary dark:hover:text-accent transition"
                >
                  +91 8770112022
                </a>
                <a
                  href="tel:+919200303900"
                  className="hover:text-primary dark:hover:text-accent transition"
                >
                  +91 9200303900
                </a>
              </div>
            </li>
            <li className="flex items-center gap-2">
              <EnvelopeIcon className="h-5 w-5 icon-themed" />
              <a
                href="mailto:urbanerabuilder@gmail.com"
                className="hover:text-primary dark:hover:text-accent transition"
              >
                urbanerabuilder@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 border-t border-border pt-6 text-center text-sm text-text-muted">
        <div className="max-w-7xl mx-auto space-y-1">
          <div>© {new Date().getFullYear()} . All Rights Reserved</div>
          <div>
            Designed by{" "}
            <a
              href="https://letskillify.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary dark:hover:text-accent transition"
            >
              Letskillify
            </a>
            .
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
  