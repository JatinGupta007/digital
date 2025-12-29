"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden px-6 md:px-8 lg:px-16">
      {/* Light grid background (optional image) */}
      <div className="absolute inset-0 bg-white">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
        linear-gradient(to right, #e5e7eb 1px, transparent 1px),
        linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
      `,
            backgroundSize: "100px 100px",
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl text-center">
        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-black leading-tight">
          Page Not{" "}
          <span className="inline-block bg-blue-600 text-white px-4 py-1 rounded-md">
            Found
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-gray-500 text-base sm:text-lg max-w-xl mx-auto">
          The page you looking for could not be found. It might have been
          removed, renamed, or did not exist in the first place.
        </p>

        {/* Button */}
        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-8 py-4 rounded-full transition"
          >
            Back To Home
            <FiArrowRight className="text-lg" />
          </Link>
        </div>

        {/* Error badge */}
        <div className="absolute right-0 top-1/2 translate-x-full -translate-y-1/2 hidden md:block">
          <span className="bg-purple-500 text-white text-sm px-4 py-2 rounded-full shadow-md">
            Error 404 Not Found
          </span>
        </div>
      </div>
    </section>
  );
}
