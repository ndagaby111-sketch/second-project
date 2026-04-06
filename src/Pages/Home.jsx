import React, { useEffect } from 'react'
import Hero from '../Components/Hero'

function Home() {

  useEffect(() => {
    console.log("Home Page Loaded")
  }, [])

  return (
    <div>

      <Hero />

      {/* Intro Section */}
      <div className="max-w-5xl mx-auto text-center py-16">

        <h2 className="text-3xl font-bold mb-4">
          This is the Home Page
        </h2>

        <p className="text-gray-600 text-lg mb-12">
          Build modern web applications using React and Tailwind CSS.
        </p>

        {/* Cards Section */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">Web Development</h3>
            <p className="text-gray-600">
              Build responsive and modern websites using React and Tailwind.
            </p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Learn More
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">UI/UX Design</h3>
            <p className="text-gray-600">
              Create beautiful and user-friendly interfaces for web apps.
            </p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Learn More
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition">
            <h3 className="text-xl font-semibold mb-3">App Development</h3>
            <p className="text-gray-600">
              Develop powerful applications using modern technologies.
            </p>
            <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Learn More
            </button>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Home