import { NavLink } from "react-router";
import { useState } from "react";
import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkClasses = ({ isActive }) =>
    `relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
     ${
       isActive
         ? "text-white bg-blue-500/20 shadow-md shadow-blue-500/20"
         : "text-gray-300 hover:text-white hover:bg-white/10"
     }`;

  const mobileNavLinkClasses = ({ isActive }) =>
    `block w-full text-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 transform
     ${
       isActive
         ? "text-white bg-blue-500/20 shadow-md shadow-blue-500/20 scale-[1.02]"
         : "text-gray-300 hover:text-white hover:bg-white/10 hover:scale-[1.02]"
     }`;

  return (
    <nav className="bg-gray-950/90 border-b border-gray-800 shadow-md sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="group flex items-center gap-3 transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-400/20 shadow-md shadow-blue-500/10 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-blue-500/20">
            <FaLaptopCode className="text-blue-400 text-xl transition-colors duration-300 group-hover:text-blue-300" />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-white font-semibold text-base tracking-wide transition-colors duration-300 group-hover:text-blue-300">
              Venhar Zeneli
            </span>
            <span className="text-gray-400 text-xs uppercase tracking-[0.2em] transition-colors duration-300 group-hover:text-gray-300">
              Frontend Portfolio
            </span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-3">
          <NavLink to="/" className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/projects" className={navLinkClasses}>
            Projects
          </NavLink>
          <NavLink to="/about" className={navLinkClasses}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClasses}>
            Contact
          </NavLink>
          <NavLink to="/blog" className={navLinkClasses}>
            Blog
          </NavLink>
        </div>

        {/* Mobile Button */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            title="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="cursor-pointer p-2 rounded-lg text-gray-200 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-300 active:scale-95"
          >
            <span
              className={`block transition-transform duration-300 ${
                menuOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div
          className={`mx-4 mb-4 mt-1 rounded-2xl border border-white/10 bg-gray-900/95 backdrop-blur-xl shadow-xl shadow-black/20 p-4 flex flex-col gap-3 transform transition-all duration-300 ${
            menuOpen ? "translate-y-0 scale-100" : "-translate-y-4 scale-95"
          }`}
        >
          <NavLink
            to="/"
            className={mobileNavLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/projects"
            className={mobileNavLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </NavLink>

          <NavLink
            to="/contact"
            className={mobileNavLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>

          <NavLink
            to="/about"
            className={mobileNavLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/blog"
            className={mobileNavLinkClasses}
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
