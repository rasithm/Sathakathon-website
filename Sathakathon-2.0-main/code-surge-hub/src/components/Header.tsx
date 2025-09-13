import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/sathak-logo.png"; // replace with your logo

import "../index.css"; // make sure Google Font is imported in index.css

const HeaderSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-20 shadow-md bg-white">
      <div className="flex items-center justify-between px-4 md:px-8 h-16">
        {/* Logo */}
        <div className="flex items-center">
          <img src={logo} alt="Logo" className="h-14 w-22" />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex p-2 bg-white rounded-md border border-gray-300 shadow-sm">
          <ul className="flex space-x-8 font-semibold text-[#101935] tracking-wide">
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">HOME</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">TIMELINE</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">DOMAINS</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">RULES</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">PRIZE</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">SPONSORS</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">CONTACT</li>
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-[#101935] focus:outline-none">
            {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-white z-30 flex flex-col font-semibold text-[#101935]">
          {/* Top bar with logo and close */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-gray-300">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
            <button onClick={toggleMenu} className="text-[#101935]">
              <FaTimes size={28} />
            </button>
          </div>

          {/* Menu items */}
          <ul className="flex flex-col items-start px-6 py-6 space-y-6 text-lg">
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">HOME</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">TIMELINE</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">DOMAINS</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">RULES</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">PRIZE</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">SPONSORS</li>
            <li className="hover:text-cyan-700 transition-colors duration-300 cursor-pointer">CONTACT</li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default HeaderSection;


