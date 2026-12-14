
import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaArrowUp,
  FaBehance,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {

  // Smooth Scroll Function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  // Back To Top Function
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="text-white py-8 px-[5vw]">

      <div className="container mx-auto max-w-7xl text-center relative">

        {/* Name / Logo */}
        <h2 className="text-xl font-semibold text-purple-500">
          Yesha Kushwaha
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1 transition-colors duration-300"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center space-x-4 mt-6">

          {[
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/yesha-kushwaha-06548422b/",
            },
            {
              icon: <FaXTwitter />,
              link: "https://x.com/YeshaKush1213",
            },
            {
              icon: <FaGithub />,
              link: "https://github.com/yeshakushwaha",
            },
            {
              icon: <FaBehance />,
              link: "https://www.behance.net/yeshakushwaha_1213",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform duration-300 transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}

        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2026 Yesha Kushwaha. All rights reserved.
        </p>

        {/* Back To Top Button */}
        <button
          onClick={handleBackToTop}
          aria-label="Back to Top"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center rounded-full border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all duration-300 hover:-translate-y-[60%]"
        >
          <FaArrowUp className="text-lg" />
        </button>

      </div>
    </footer>
  );
};

export default Footer;
