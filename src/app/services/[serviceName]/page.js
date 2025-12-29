"use client";

import React from "react";
import Image from "next/image";

import { FiArrowRight } from "react-icons/fi";
import { FaCheck, FaThumbsUp } from "react-icons/fa";

import HeroSection from "@/components/HeroSection";
import TestimonialsSection from "@/components/Testimonial";
import FaqsSection from "@/components/FaqsSection";

import { serviceData } from "@/components/ServiceData";

export default function Service({ params }) {
  const { serviceName } = React.use(params);

  const serviceDetails = serviceData.find(
    (service) => service.title === serviceName
  );

  const { workShowcaseData, faqs, testimonialsData, communitySectionData } =
    serviceDetails;

  const { badg, heading, subtitle, cards } = workShowcaseData;

  const serviceSectionData = {
    backgroundImage: "/page.png",
    opacity: 0.9,

    badge: {
      iconText: "🔥",
      text: "Selected Work!",
      highlight: " Transforming Your Ideas!",
    },

    heading: serviceName.replace("-", " "),
    description:
      "We craft visually appealing and user focused websites that elevate your brand and engage your audience.",
  };

  const {
    badge,
    title,
    descriptionLeft,
    descriptionRightTop,
    descriptionRightBottom,
    ctaText,
    stats,
    highlightCard,
  } = communitySectionData;

  const getIcon = (type) => {
    if (type === "check") return <FaCheck />;
    if (type === "like") return <FaThumbsUp />;
  };

  return (
    <main>
      <HeroSection data={serviceSectionData} />

      <TestimonialsSection testimonialsData={testimonialsData} />

      <section className="px-6 md:px-10 lg:px-16 py-16 bg-white">
        <div className="mb-10">
          {/* Badge */}
          <span className="inline-block border border-gray-200 rounded-full px-5 py-2 text-sm text-gray-700 mb-6">
            {badge}
          </span>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-black leading-tight">
            {title.line1}
            <br />
            {title.line2}
          </h1>
        </div>
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT COLUMN */}
          <div>
            {/* Description */}
            <p className="mt-6 text-gray-500 text-base leading-relaxed max-w-xl">
              {descriptionLeft}
            </p>

            {/* CTA */}
            <div className="mt-10 flex items-center gap-4 cursor-pointer group">
              <span className="text-black font-medium">{ctaText}</span>
              <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white group-hover:scale-105 transition">
                <FiArrowRight />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-16 flex gap-16">
              {stats.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center">
                      {getIcon(item.icon)}
                    </div>
                    <span className="text-5xl font-bold text-black">
                      {item.value}
                    </span>
                  </div>
                  <p className="mt-2 text-gray-600">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col justify-between gap-12">
            <p className="text-gray-500 leading-relaxed">
              {descriptionRightTop}
            </p>

            <p className="text-gray-500 leading-relaxed">
              {descriptionRightBottom}
            </p>

            {/* Highlight Card */}
            <div className="bg-gray-50 rounded-3xl p-8 relative">
              <h3 className="text-2xl sm:text-3xl font-medium text-black">
                {highlightCard.text}{" "}
                <span className="bg-blue-600 text-white px-2">
                  {highlightCard.highlight}
                </span>{" "}
                {highlightCard.rest}
              </h3>

              <span className="inline-block mt-6 bg-purple-500 text-white text-sm px-5 py-2 rounded-full">
                {highlightCard.badge}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 px-4 md:px-8 lg:px-16 overflow-hidden">
        {/* GRID BACKGROUND */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
            linear-gradient(to right, #e5e7eb 1px, transparent 1px),
            linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)
          `,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Badge */}
          <span className="inline-block border border-gray-300 rounded-full px-6 py-2 text-sm mb-6 bg-white">
            {badg}
          </span>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            {heading}
          </h2>

          {/* Subtitle */}
          <p className="mt-4 max-w-3xl mx-auto text-gray-500">{subtitle}</p>

          {/* Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`group relative rounded-3xl overflow-hidden bg-white shadow-sm transition-all duration-500 ${
                  card.featured ? "lg:-translate-y-6" : ""
                }`}
              >
                {/* Image */}
                <div className="relative h-[220px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-contain p-6"
                  />

                  {/* Tag */}
                  <span className="absolute top-4 left-4 bg-yellow-200 text-black text-sm px-4 py-1 rounded-full">
                    {card.tag}
                  </span>
                </div>

                {/* Bottom content */}
                <div className="relative p-8 transition-all duration-500 group-hover:bg-linear-to-t group-hover:from-orange-100 group-hover:to-orange-200">
                  <h3 className="text-xl font-semibold text-black">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-gray-600">{card.desc}</p>

                  {/* Hover Button */}
                  <div className="hidden translate-y-4 group-hover:flex group-hover:translate-y-0 transition-all duration-500 mt-7">
                    <button className="flex items-center gap-2 bg-white text-orange-500 px-6 py-3 rounded-full shadow">
                      See More
                      <FiArrowRight />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqsSection faqs={faqs} />
    </main>
  );
}
