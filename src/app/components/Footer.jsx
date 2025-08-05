
import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>&copy; {new Date().getFullYear()} TastyBites. All rights reserved.</p>
        <div className="space-x-4 mt-2 md:mt-0">
          <Link href="#" className="hover:text-yellow-300">Privacy</Link>
          <Link href="#" className="hover:text-yellow-300">Terms</Link>
          <Link href="#" className="hover:text-yellow-300">Instagram</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
