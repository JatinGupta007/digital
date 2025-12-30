"use client"
import Image from "next/image";
import {
  FaChevronRight,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";
import { useState } from "react";

export default function CTAFooter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    setEmail("");
  };

  return (
    <footer className="bg-gradient-to-br from-[#FF6B35] to-[#ff8556]">
      {/* CTA Section */}
      <div className="py-16 px-6 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-block border-2 border-white/50 rounded-full px-6 py-3 mb-6">
            <span className="text-white font-medium">
              Empowering Your Digital Journey
            </span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Lets Bring Your{" "}
            <span className="bg-yellow-200 text-gray-900 px-4">Vision</span> To
            Live
          </h2>

          {/* Description */}
          <p className="text-white text-lg mb-10 leading-relaxed">
            Ready to elevate your brand? Let's collaborate on your next digital
            project.
          </p>

          {/* CTA Button */}
          <button className="inline-flex items-center gap-3 bg-white text-[#FF6B35] px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            Start Your Project
            <FaChevronRight className="text-sm" />
          </button>
        </div>
      </div>

      {/* Footer Content */}
      <div className="border-t border-white/20 py-16 px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Newsletter Section */}
          <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-8 mb-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image src="/whitelogo.png" width={200} height={100} alt="logo" />
            </div>

            {/* Newsletter */}
            <div className="flex-1 max-w-2xl w-full text-center lg:text-right">
              <h3 className="text-2xl font-bold text-white mb-4">
                Quick Thinking In your Mailbox!
              </h3>
              <form
                onSubmit={handleSubmit}
                className="flex gap-3 max-w-lg ml-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 pl-4 md:px-6 py-2 md:py-3 bg-white rounded-full text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-semibold transition-colors whitespace-nowrap"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>

          {/* Footer Links Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* About Us */}
            <div>
              <h4 className="text-white text-xl font-bold mb-4">About Us</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Meet the Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Testimonials
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white text-xl font-bold mb-4">Services</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Web Design
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Web Developer
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    Digital Marketing
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white text-xl font-bold mb-4">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:kitpro@gmail.com"
                    className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                  >
                    <div className="bg-white rounded-full p-2 flex-shrink-0">
                      <FaEnvelope className="text-[#FF6B35] text-sm" />
                    </div>
                    <span>kitpro@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+6212345678"
                    className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
                  >
                    <div className="bg-white rounded-full p-2 flex-shrink-0">
                      <FaPhone className="text-[#FF6B35] text-sm" />
                    </div>
                    <span>+62 123 456 78</span>
                  </a>
                </li>
                <li>
                  <div className="flex items-center gap-3 text-white/90">
                    <div className="bg-white rounded-full p-2 flex-shrink-0">
                      <FaMapMarkerAlt className="text-[#FF6B35] text-sm" />
                    </div>
                    <span>East Malang</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-white text-xl font-bold mb-4">
                Social Media
              </h4>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors border border-white/30"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="text-white text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors border border-white/30"
                  aria-label="Instagram"
                >
                  <FaInstagram className="text-white text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors border border-white/30"
                  aria-label="Facebook"
                >
                  <FaFacebook className="text-white text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-white/10 hover:bg-white/20 rounded-full p-3 transition-colors border border-white/30"
                  aria-label="YouTube"
                >
                  <FaYoutube className="text-white text-xl" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/90 text-sm">
              © 2025 kitpro. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a
                href="#"
                className="text-white/90 hover:text-white text-sm transition-colors"
              >
                Terms & Conditions
              </a>
              <a
                href="#"
                className="text-white/90 hover:text-white text-sm transition-colors"
              >
                Cookies
              </a>
              <a
                href="#"
                className="text-white/90 hover:text-white text-sm transition-colors"
              >
                Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
