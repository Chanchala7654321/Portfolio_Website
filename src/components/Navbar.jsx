import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [active, setActive] = useState("home");

  const sections = ["home", "projects", "skills", "education", "contact"];

  const handleScroll = () => {
    const scrollPos = window.scrollY + 100;
    for (let id of sections) {
      const el = document.getElementById(id);
      if (
        el &&
        el.offsetTop <= scrollPos &&
        el.offsetTop + el.offsetHeight > scrollPos
      ) {
        setActive(id);
      }
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 flex justify-between items-center z-50">
      
      {/* Logo */}
      <div className="flex items-center gap-1 cursor-pointer">
        <span className="text-lg font-mono text-gray-400">&lt;</span>

        <span
          className="text-2xl md:text-3xl text-purple-400 hover:scale-105 transition-transform duration-300"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Chanchala Sidar
        </span>

        <span className="text-lg font-mono text-gray-400">/&gt;</span>
      </div>

      {/* Nav Links */}
      <ul className="flex space-x-6">
        {sections.map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              className={`hover:text-blue-500 ${
                active === item ? "text-blue-500 font-bold" : ""
              }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
