import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center">
      <p>© 2025 Chanchala Sidar. All rights reserved.</p>
      <div className="flex justify-center space-x-4 mt-2">
        <a href="#" className="hover:text-blue-500"><FaLinkedin /></a>
        <a href="#" className="hover:text-blue-500"><FaGithub /></a>
        <a href="#" className="hover:text-blue-500"><FaEnvelope /></a>
      </div>
    </footer>
  );
};

export default Footer;
