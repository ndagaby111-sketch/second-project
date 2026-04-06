import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow-md">

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-center space-x-8">

        <Link 
          to="/" 
          className="hover:text-blue-400 transition duration-300"
        >
          Home
        </Link>

        <Link 
          to="/about" 
          className="hover:text-blue-400 transition duration-300"
        >
          About
        </Link>

        <Link 
          to="/service" 
          className="hover:text-blue-400 transition duration-300"
        >
          Service
        </Link>

        <Link 
          to="/contact" 
          className="hover:text-blue-400 transition duration-300"
        >
          Contact
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;