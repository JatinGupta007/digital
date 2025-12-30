"use client"

import { useState } from "react";
import { FaChevronUp, FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);

  const toggleDropdown = () => {
    setOpenDropdown(prev => !prev);
  };

  return (
    <nav className="bg-white">
      <div className="mx-auto px-6 md:px-8 lg:px-16 py-3 lg:py-0">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/">
              <Image src="/logo.png" alt="logo" width={130} height={100} />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-9 text-[#c36]">
            <div className="relative">
              <Link
                href="/about"
                className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium"
              >
                About
              </Link>
            </div>
            <div className="relative group h-20 py-7">
              <Link
                href="/services"
                className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium"
              >
                Services
                <FaChevronUp className="text-xs group-hover:rotate-180" />
              </Link>

              <div className="hidden absolute z-50 top-full -left-5 w-50 group-hover:flex flex-col bg-white rounded-xl shadow-xl p-3">
                <Link
                  href="/services/web-design"
                  className="text-[#c36] hover:text-[#FF6B35] font-medium py-2"
                >
                  Web Design
                </Link>
                <Link
                  href="/services/web-development"
                  className="text-[#c36] hover:text-[#FF6B35]  font-medium py-2"
                >
                  Web Development
                </Link>
                <Link
                  href="/services/digital-marketing"
                  className="text-[#c36] hover:text-[#FF6B35]  font-medium py-2"
                >
                  Digital Marketing
                </Link>
              </div>
            </div>
            <Link
              href="/pricing"
              className="hover:text-[#FF6B35] transition-colors font-medium"
            >
              Pricing
            </Link>
            <div className="relative">
              <Link
                href="/portfolio"
                className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium"
              >
                Portfolio
              </Link>
            </div>
            <Link
              href="/contact"
              className="hover:text-[#FF6B35] transition-colors font-medium"
            >
              Contact
            </Link>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="hover:text-[#FF6B35] transition-colors font-medium">
              Log In
            </button>
            <button className="bg-[#FF6B35] text-white px-6 py-2.5 rounded-full hover:bg-[#ff8556] transition-colors font-medium">
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-gray-700 hover:text-[#FF6B35] transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-10 border-t border-gray-200">
            <div className="flex flex-col justify-center items-start space-y-3 md:px-10">
              <div>
                <Link
                  href="/about"
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                >
                  About
                </Link>
              </div>

              <div onClick={toggleDropdown} className="group">
                <Link
                  href="/services"
                  className="flex items-center justify-between w-full gap-5 text-gray-700 font-medium py-2"
                >
                  Services
                  <FaChevronUp
                    className={`text-xs transition-transform ${
                      openDropdown ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {openDropdown && (
                  <div className="flex flex-col bg-white rounded-3xl p-3">
                    <Link
                      href="/services/web-design"
                      className="font-medium py-2"
                    >
                      Web Design
                    </Link>
                    <Link
                      href="/services/web-development"
                      className="font-medium py-2"
                    >
                      Web Development
                    </Link>
                    <Link
                      href="/services/digital-marketing"
                      className="font-medium py-2"
                    >
                      Digital Marketing
                    </Link>
                  </div>
                )}
              </div>

              <Link href="/pricing" className="text-gray-700 font-medium py-2">
                Pricing
              </Link>

              <div>
                <Link
                  href="/portfolio"
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                >
                  Portfolios
                </Link>
              </div>

              <Link href="/contact" className="text-gray-700 font-medium py-2">
                Contact
              </Link>

              <div className="flex flex-col gap-3 border-t border-gray-200">
                <button className="text-gray-700 font-medium py-2 text-left">
                  Log In
                </button>
                <button className="bg-[#FF6B35] text-white px-6 py-2.5 rounded-full hover:bg-[#ff8556] transition-colors font-medium">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
