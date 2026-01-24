import React from "react";
import { FaLinkedin, FaGithub, FaEnvelope,FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-1 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Chanchala Sidar</h3>
          <p className="text-sm text-gray-400">
            Aspiring full-stack developer passionate about building clean,
            responsive, and user-friendly web applications.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#home" className="hover:text-white">About</a></li>
            <li><a href="#skills" className="hover:text-white">Skills</a></li>
            <li><a href="#projects" className="hover:text-white">Projects</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="https://github.com/Chanchala7654321" target="_blank" className="hover:text-white">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/chanchala-sidar" target="_blank" className="hover:text-white">LinkedIn</a></li>
            <li><a href="mailto:chanchalasidar24@navgurukul.org" className="hover:text-white">Email</a></li>
            <li><a href="https://x.com/Chanchala654321" className="hover:text-white">Twitter</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-3">Connect With Me</h4>
          <div className="flex space-x-4 text-xl text-gray-400">
            <a href="https://www.linkedin.com/in/chanchala-sidar" target="_blank" className="hover:text-blue-500"><FaLinkedin /></a>
            <a href="https://github.com/Chanchala7654321" target="_blank" className="hover:text-blue-500"><FaGithub /></a>
            <a href="mailto:chanchalasidar24@navgurukul.org" className="hover:text-blue-500"><FaEnvelope /></a>

            <a href="https://x.com/Chanchala654321" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
            {/* <a href="https://www.instagram.com/yourhandle" target="_blank" className="hover:text-pink-500"><FaInstagram /></a> */}

          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        © 2025 Chanchala Sidar. All rights reserved.
      </div>
    </footer>

  );
};

export default Footer;
