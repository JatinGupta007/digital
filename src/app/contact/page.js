"use client"

import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";
import { MdDirections } from "react-icons/md";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import FaqsSection from "@/components/FaqsSection";

const contactSectionData = {
  backgroundImage: "/page.png",
  opacity: 0.9,

  badge: {
    iconText: "🔥",
    text: "Selected Work!",
    highlight: " Transforming Your Ideas!",
  },

  heading: "Contact Us!",
  description:
    "We craft visually appealing and user focused websites that elevate your brand and engage your audience.",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    story: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    question: "How to order?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    question: "How long does it take?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

  return (
    <main>
      <HeroSection data={contactSectionData} />

      <section className="py-16 px-6 md:px-8 lg:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Let's Build Something Great Together
            </h2>

            <p className="text-gray-600 text-lg">
              Reach out and let's make your digital vision a reality.
            </p>
          </div>

          {/* Social Media Icons */}
          <div className="flex gap-4 mb-12">
            <a
              href="#"
              className="bg-[#FF6B35] hover:bg-[#ff8556] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="text-2xl" />
            </a>
            <a
              href="#"
              className="bg-[#FF6B35] hover:bg-[#ff8556] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <FaInstagram className="text-2xl" />
            </a>
            <a
              href="#"
              className="bg-[#FF6B35] hover:bg-[#ff8556] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook className="text-2xl" />
            </a>
            <a
              href="#"
              className="bg-[#FF6B35] hover:bg-[#ff8556] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors"
              aria-label="YouTube"
            >
              <FaYoutube className="text-2xl" />
            </a>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {/* Email Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-semibold text-lg mb-2">
                    Email
                  </h3>
                  <a
                    href="mailto:kitpro@gmail.com"
                    className="text-gray-600 hover:text-[#FF6B35] transition-colors"
                  >
                    kitpro@gmail.com
                  </a>
                </div>
                <div className="bg-blue-600 rounded-full p-3 group-hover:bg-blue-700 transition-colors">
                  <FaArrowRight className="text-white text-sm" />
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-semibold text-lg mb-2">
                    Phone
                  </h3>
                  <a
                    href="tel:+6212345678"
                    className="text-gray-600 hover:text-[#FF6B35] transition-colors"
                  >
                    +62 123 456 78
                  </a>
                </div>
                <div className="bg-blue-600 rounded-full p-3 group-hover:bg-blue-700 transition-colors">
                  <FaArrowRight className="text-white text-sm" />
                </div>
              </div>
            </div>

            {/* Office Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-semibold text-lg mb-2">
                    Office
                  </h3>
                  <p className="text-gray-600">East Malang</p>
                </div>
                <div className="bg-blue-600 rounded-full p-3 group-hover:bg-blue-700 transition-colors">
                  <FaArrowRight className="text-white text-sm" />
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-semibold text-lg mb-2">
                    Working Hours
                  </h3>
                  <p className="text-gray-600">10.00 am – 08.00 pm</p>
                </div>
                <div className="bg-blue-600 rounded-full p-3 group-hover:bg-blue-700 transition-colors">
                  <FaArrowRight className="text-white text-sm" />
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Image & Info */}
            <div className="space-y-6">
              {/* Team Image */}
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Partner Card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-gray-900 font-semibold text-lg mb-2">
                      Partner & Collaboration
                    </h3>
                    <a
                      href="mailto:kitpro@gmail.com"
                      className="text-gray-600 hover:text-[#FF6B35] transition-colors"
                    >
                      kitpro@gmail.com
                    </a>
                  </div>
                  <div className="bg-blue-600 rounded-full p-3 group-hover:bg-blue-700 transition-colors">
                    <FaArrowRight className="text-white text-sm" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-gradient-to-br from-[#FF6B35] to-[#ff8556] rounded-3xl p-8 shadow-xl">
              <div className="space-y-6">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white font-semibold mb-2 block">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter Your Name"
                      className="w-full px-6 py-3 rounded-full text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                  <div>
                    <label className="text-white font-semibold mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Your Email"
                      className="w-full px-6 py-3 rounded-full text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                </div>

                {/* Phone & Subject Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-white font-semibold mb-2 block">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter Your Number"
                      className="w-full px-6 py-3 rounded-full text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                  <div>
                    <label className="text-white font-semibold mb-2 block">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Enter Your Subject"
                      className="w-full px-6 py-3 rounded-full text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                    />
                  </div>
                </div>

                {/* Your Story */}
                <div>
                  <label className="text-white font-semibold mb-2 block">
                    Your Story
                  </label>
                  <textarea
                    name="story"
                    value={formData.story}
                    onChange={handleChange}
                    placeholder="Tell us about your interested in"
                    rows={6}
                    className="w-full px-6 py-4 rounded-3xl text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="w-full bg-yellow-200 hover:bg-yellow-300 text-gray-900 font-bold py-4 rounded-full transition-colors text-lg"
                >
                  Submit Button
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-8 lg:px-16 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-lg w-full h-[260px] sm:h-[320px] md:h-[400px] lg:h-[460px]">
            {/* Google Map iframe */}
            <iframe
              loading="lazy"
              src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near"
              title="London Eye, London, United Kingdom"
              aria-label="London Eye, London, United Kingdom"
              className="absolute inset-0 w-full h-full border-0"
            ></iframe>

            {/* Optional floating action (like Google UI) */}
            <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md px-3 py-2 flex items-center gap-2 cursor-pointer">
              <MdDirections className="text-blue-600 text-lg" />
              <span className="text-sm font-medium text-blue-600">
                Directions
              </span>
            </div>
          </div>
        </div>
      </section>

      <FaqsSection faqs={faqs} />
    </main>
  );
}
