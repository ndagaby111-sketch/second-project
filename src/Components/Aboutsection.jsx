import React, { useState } from "react";

function Aboutsection() {
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-75 flex flex-col items-center justify-center bg-gray-100 py-12 px-4">

      <button
        onClick={() => setShow(!show)}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
      >
        {show ? "Hide About Information" : "Show About Information"}
      </button>

      {show && (
        <div className="mt-6 max-w-xl bg-white p-6 rounded-xl shadow-md text-gray-700 text-center">
          <p>
            This is a React project created using components,
            hooks and routing.
          </p>
        </div>
      )}

    </div>
  );
}

export default Aboutsection;