import React from 'react'
import Aboutsection from '../Components/Aboutsection'
import Hero from '../Components/Hero'

function About() {
  return (
    <div className="text-center">

      <Hero />

      <div className="max-w-6xl mx-auto py-16 px-6">

        {/* Title */}
        <h1 className="text-4xl font-bold mb-6 text-gray-800">
          About Us
        </h1>

        <p className="text-gray-600 mb-12 text-lg">
          We build modern and responsive websites using React and Tailwind CSS.
          Our goal is to create fast, beautiful and user-friendly web applications.
        </p>

        {/* About Section */}
        <Aboutsection />

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">Fast Development</h3>
            <p className="text-gray-600">
              We use modern frameworks like React to build fast and scalable applications.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">Modern Design</h3>
            <p className="text-gray-600">
              Our designs are clean, responsive and optimized for all devices.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">Best Support</h3>
            <p className="text-gray-600">
              We provide reliable support and continuous improvements.
            </p>
          </div>

        </div>

        {/* Team Section */}
        <div className="mt-20">

          <h2 className="text-3xl font-bold mb-10">Our Team</h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="bg-white p-6 rounded-lg shadow">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="font-semibold text-lg">John Doe</h3>
              <p className="text-gray-500">Frontend Developer</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="font-semibold text-lg">Jane Smith</h3>
              <p className="text-gray-500">UI/UX Designer</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <img
                src="https://randomuser.me/api/portraits/men/12.jpg"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h3 className="font-semibold text-lg">Michael Lee</h3>
              <p className="text-gray-500">Backend Developer</p>
            </div>

          </div>

        </div>

        {/* Call To Action */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold mb-4">
            Want to work with us?
          </h2>

          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Contact Us
          </button>
        </div>

      </div>

    </div>
  )
}

export default About