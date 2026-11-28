import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#FAF6ED] text-[#1E1815] text-center">
      <h2 className="font-serif text-3xl font-extrabold text-[#5A121A] mb-2">404 - Page Not Found</h2>
      <p className="text-sm text-[#4A3F3B] mb-6">The sacred page you are searching for is not found.</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-[#E5A93C] text-[#3D0B10] font-bold text-xs uppercase tracking-wider"
      >
        Return to Home
      </Link>
    </div>
  );
}
