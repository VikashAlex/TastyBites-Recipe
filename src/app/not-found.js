
import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="h-[73vh] flex items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-green-700 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">Oops! Page not found.</p>

        <Link href="/" className="inline-block bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800 transition">
          Go Home
        </Link>
      </div>
    </div>
  );
}
