import React from "react";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <div className="p-4 mb-8 bg-indigo-600 text-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold">Upgrade to Pro 🚀</h2>
      <p className="mt-2 text-sm">
        This is a placeholder CTA (Call To Action) component.  
        You can edit <code>src/components/CTA.js</code> to customize it.
      </p>
      <Link
        to="/"
        className="inline-block mt-3 px-4 py-2 bg-white text-indigo-600 rounded-lg font-semibold shadow hover:bg-gray-100"
      >
        Go Home
      </Link>
    </div>
  );
}

export default CTA;
