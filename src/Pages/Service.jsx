import React from "react";

function Service() {

  const services = [
    "Web Development",
    "React Application Development",
    "UI / UX Design",
    "Website Maintenance",
    "Responsive Website Design"
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">

      <div className="max-w-6xl mx-auto text-center">

        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Our Services
        </h1>

        <p className="text-gray-600 mb-12">
          We provide high quality web development services to help grow your business.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">

          {services.map((service, index) => (
            
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300"
            >
              <h2 className="text-xl font-semibold text-gray-700">
                {service}
              </h2>
            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Service;