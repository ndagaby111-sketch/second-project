import React, { useState } from "react";
import { Link } from "react-router-dom";

function Topbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          MyWebsite
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">

          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-400 transition">
            About
          </Link>

          <Link to="/service" className="hover:text-blue-400 transition">
            Service
          </Link>

          <Link to="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden bg-gray-800 px-3 py-2 rounded"
        >
          Menu
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 flex flex-col items-center py-4 space-y-3">

          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-400">
            About
          </Link>

          <Link to="/service" className="hover:text-blue-400">
            Service
          </Link>

          <Link to="/contact" className="hover:text-blue-400">
            Contact
          </Link>

        </div>
      )}

    </nav>
  );
}

export default Topbar;