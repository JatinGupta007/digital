"use client"

import { useState } from "react";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-white">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Image src="/logo.png" alt="logo" width={130} height={100} />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-9 text-[#c36]">
            
            <Link
              href="/"
              className="font-medium hover:text-[#ff8556] transition-colors"
            >
              Home
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium">
                Pages
                <FaChevronDown className="text-xs" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium">
                Services
                <FaChevronDown className="text-xs" />
              </button>
            </div>
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#FF6B35] transition-colors font-medium">
                Portfolios
                <FaChevronDown className="text-xs" />
              </button>
            </div>
            <a
              href="#contact"
              className="hover:text-[#FF6B35] transition-colors font-medium"
            >
              Contact
            </a>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-4">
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
            className="md:hidden text-gray-700 hover:text-[#FF6B35] transition-colors"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-[#FF6B35] font-medium py-2">
                Home
              </a>

              <div>
                <button
                  onClick={() => toggleDropdown("pages")}
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                >
                  Pages
                  <FaChevronDown
                    className={`text-xs transition-transform ${
                      openDropdown === "pages" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <div>
                <button
                  onClick={() => toggleDropdown("services")}
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                >
                  Services
                  <FaChevronDown
                    className={`text-xs transition-transform ${
                      openDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <div>
                <button
                  onClick={() => toggleDropdown("portfolios")}
                  className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                >
                  Portfolios
                  <FaChevronDown
                    className={`text-xs transition-transform ${
                      openDropdown === "portfolios" ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              <a href="#contact" className="text-gray-700 font-medium py-2">
                Contact
              </a>

              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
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
