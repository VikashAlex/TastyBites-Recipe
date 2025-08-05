// File: Header.jsx
import React from "react";
import Link from "next/link";

function Header() {
  return (
    <header className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">TastyBites</h1>
        <nav className="space-x-6 text-sm md:text-base">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/recipes" className="hover:text-yellow-300 transition">Recipes</Link>
          <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
