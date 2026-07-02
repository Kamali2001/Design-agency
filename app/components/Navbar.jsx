"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // Detect active section while scrolling
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }, []);

  const linkStyle = (name) =>
    `transition cursor-pointer hover:text-violet-400 ${
      active === name ? "text-violet-500 font-semibold" : "text-gray-300"
    }`;

  const closeMenu = () => setOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Design<span className="text-violet-500">Agency</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8">
          <li>
            <a href="#home" className={linkStyle("home")}>Home</a>
          </li>
          <li>
            <a href="#services" className={linkStyle("services")}>Services</a>
          </li>
          <li>
            <a href="#portfolio" className={linkStyle("portfolio")}>Portfolio</a>
          </li>
          <li>
            <a href="#contact" className={linkStyle("contact")}>Contact</a>
          </li>
        </ul>

        {/* Hire Button */}
        <a
          href="#contact"
          className="hidden md:block bg-violet-600 hover:bg-violet-700 px-5 py-2 rounded-lg text-white transition"
        >
          Hire Us
        </a>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700">
          
          <a href="#home" onClick={closeMenu}
            className="block px-6 py-4 text-gray-300 hover:bg-slate-800">
            Home
          </a>

          <a href="#services" onClick={closeMenu}
            className="block px-6 py-4 text-gray-300 hover:bg-slate-800">
            Services
          </a>

          <a href="#portfolio" onClick={closeMenu}
            className="block px-6 py-4 text-gray-300 hover:bg-slate-800">
            Portfolio
          </a>

          <a href="#contact" onClick={closeMenu}
            className="block px-6 py-4 text-gray-300 hover:bg-slate-800">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}