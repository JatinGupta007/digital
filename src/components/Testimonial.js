"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";


export default function TestimonialsSection({testimonialsData}) {
  const { tag, heading, subtitle, cta, testimonials } = testimonialsData;

  return (
    <section className="px-6 md:px-8 lg:px-16 py-16">
      <div className="relative  mx-auto rounded-[2.5rem] overflow-hidden bg-orange-500">
        {/* GRID BACKGROUND */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e5e7eb 1px, transparent 1px),
              linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 p-7 lg:p-9">
          {/* LEFT CONTENT */}
          <div className="text-white lg:col-span-5">
            <span className="inline-block border border-white/50 rounded-full px-5 py-2 text-sm mb-6">
              {tag}
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              {heading.line1}
              <br />
              <span className="bg-yellow-300 text-black px-2">
                {heading.highlight}
              </span>
            </h2>

            <p className="mt-6 max-w-md text-white/90">{subtitle}</p>

            <div className="mt-12 flex items-center gap-4 cursor-pointer">
              <span className="font-medium">{cta}</span>
              <div className="w-12 h-12 rounded-full bg-white text-orange-500 flex items-center justify-center">
                <FiArrowRight />
              </div>
            </div>
          </div>

          {/* RIGHT SLIDER */}
          <div className="overflow-hidden lg:col-span-7 relative rounded-xl">
            <div className="flex flex-wrap  gap-6 animate-scroll hover:pause">
              {testimonials.map((item, i) => (
                <div
                  key={i}
                  className="min-w-[280px] bg-white rounded-2xl p-6 shadow-lg"
                >
                  {/* Stars */}
                  <div className="flex gap-1 text-orange-500 mb-3">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-6">{item.text}</p>

                  <div className="flex items-center gap-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-black">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap  gap-6 animate-scroll hover:pause mt-7">
              {testimonials.map((item, i) => (
                <div
                  key={i}
                  className="min-w-[280px] bg-white rounded-2xl p-6 shadow-lg"
                >
                  {/* Stars */}
                  <div className="flex gap-1 text-orange-500 mb-3">
                    {Array.from({ length: item.stars }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-6">{item.text}</p>

                  <div className="flex items-center gap-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold text-black">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* animation */}
      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          width: max-content;
          animation: scroll 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
