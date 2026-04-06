import React, { useState, useEffect } from "react";

function Hero() {

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");

  useEffect(() => {
    setTitle("Welcome to My Website");
    setSubtitle("Built with React and React Hooks");
  }, []);

  return (
    <div className="bg-linear-to-r from-blue-600 to-indigo-700 text-white py-24 px-6">

      <div className="max-w-6xl mx-auto text-center">

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {title}
        </h1>

        <p className="text-lg md:text-xl mb-8 text-gray-200">
          {subtitle}
        </p>

        <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300">
          Get Started
        </button>

      </div>

    </div>
  );
}

export default Hero;