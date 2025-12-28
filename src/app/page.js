"use client";

import { useState } from "react";

/* eslint-disable @next/next/no-img-element */
import { FaFire, FaArrowRight, FaCog } from "react-icons/fa";
import { FaPuzzlePiece, FaUsers } from "react-icons/fa";
import { FaPlus, FaMinus } from "react-icons/fa";
import { FaUser, FaCalendar } from "react-icons/fa";
import {
  FaCheck,
  FaThumbsUp,
  FaStar,
  FaChevronRight,
  FaMousePointer,
} from "react-icons/fa";

import {
  FaFacebook,
  FaGoogle,
  FaTiktok,
  FaTelegram,
  FaTwitch,
  FaSpotify,
  FaTimes,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";
import { FaSitemap, FaPlug, FaPaintBrush } from "react-icons/fa";
import Image from "next/image";

const testimonials = [
  {
    id: 1,
    name: "Diego",
    designation: "Designation",
    text: "Amazing service results!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Alex",
    designation: "Designation",
    text: "Reliable and responsive team.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/43.jpg",
  },
  {
    id: 3,
    name: "Farah",
    designation: "Designation",
    text: "Doubled our conversion rate.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    faded: true,
  },
  {
    id: 4,
    name: "Ferguso",
    designation: "Designation",
    text: "Amazing service results!",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
];

const projects = [
  {
    id: 1,
    title: "GlowUp Social Media",
    description:
      "Planned and executed a comprehensive digital marketing strategy for GlowUp.",
    category: "Digital Marketing",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop",
    tag: "Digital Marketing",
    tagColor: "yellow",
  },
  {
    id: 2,
    title: "Creafi Studio Website",
    description:
      "Redesigned the Nova Studio website with a modern and responsive layout",
    category: "Web Design",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    tag: "Web Design",
    tagColor: "yellow",
  },
  {
    id: 3,
    title: "Salesku Dashboard",
    description:
      "Combined a full visual redesign of PixelCraft's website with targeted SEO",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tag: "Web Development",
    tagColor: "yellow",
  },
  {
    id: 4,
    title: "InstaBloom Campaign",
    description:
      "Launched a vibrant Instagram campaign for Verde Café targeting millennials",
    category: "Digital Marketing",
    image:
      "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop",
    tag: "Digital Marketing",
    tagColor: "yellow",
  },
];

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

const blogs = [
  {
    id: 1,
    category: "Web Design",
    categoryColor: "yellow",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop",
    title: "Brand Storytelling Through Web Design: The Art of Visual",
    excerpt:
      "Web design is not just about layout—it's about storytelling. Learn how to...",
    author: "kitpro",
    date: "May 16, 2025",
  },
  {
    id: 2,
    category: "Web Design",
    categoryColor: "yellow",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
    title: "Web Design Trends 2025: What You Should Prepare For",
    excerpt:
      "The world of web design is constantly evolving. From micro animations to...",
    author: "kitpro",
    date: "May 16, 2025",
  },
  {
    id: 3,
    category: "Digital Marketing",
    categoryColor: "yellow",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=500&fit=crop",
    title: "Digital Revolution: Building a Strong Brand Through Design",
    excerpt:
      "Fill Imagination! Discover Fresh Ideas! Details Email kitpro@gmail.com Phone +62 812-3456-7890 Share...",
    author: "kitpro",
    date: "May 16, 2025",
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const filters = [
    "All Projects",
    "Web Design",
    "Web Development",
    "Digital Marketing",
  ];

  return (
    <main>
      <section className="min-h-screen flex items-center justify-center bg-linear-to-b from-gray-50 to-white px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-6 py-3 mb-12 shadow-sm">
            <FaFire className="text-[#FF6B35] text-xl" />
            <span className="text-gray-800 font-medium">New!</span>
            <span className="text-gray-600">
              Outstanding Digital Experience
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight">
            Innovation for Your
            <br />
            Business Growth
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            We craft visually appealing and user focused websites that
            <br className="hidden sm:block" />
            elevate your brand and engage your audience.
          </p>

          {/* CTA Button */}
          <button className="inline-flex items-center gap-3 bg-[#FF6B35] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-[#ff8556] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Start Your Project
            <FaArrowRight className="text-sm" />
          </button>
        </div>
      </section>

      <section className="py-20 px-4 bg-linear-to-b from-white to-gray-50">
        <div
          style={{ backgroundImage: "url('/bg.png')", backgroundSize: "cover" }}
          className="mx-auto px-30"
        >
          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-20">
            {/* Service 1 - Stand Out Web Design */}
            <div className="relative bg-[#f9f9f9] rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Icon and Title */}
              <div className="absolute -left-16 flex items-start gap-4 mb-6 border rounded-full border-gray-300 p-1 bg-white pr-16">
                <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                  <FaCog className="text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Stunning Web Design
                  </h3>
                  <p className="text-gray-600">Brand Builder</p>
                </div>
              </div>

              {/* Preview Image */}
              <div className="rounded-3xl p-6 mb-6 overflow-hidden mt-18">
                <div className="bg-white rounded-xl relative h-64">
                  {/* Simulated website preview */}
                  <div className="absolute inset-0 rounded-lg shadow-md p-4">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#FF6B35] rounded-full"></div>
                        <span className="font-bold text-sm">Creatii</span>
                      </div>
                      <div className="flex gap-4 text-xs text-gray-600">
                        <span>Features</span>
                        <span>Solutions</span>
                        <span>Testimonials</span>
                        <span>Resources</span>
                      </div>
                      <button className="text-xs bg-gray-100 px-3 py-1 rounded">
                        Register Now
                      </button>
                    </div>
                    <div className="text-center mt-8">
                      <h2 className="text-2xl font-bold mb-2">
                        Manage, Track,
                        <br />
                        and Grow with Ease
                      </h2>
                      <p className="text-xs text-gray-600 mb-4">
                        Unlock powerful tools designed to simplify your
                        financial journey
                      </p>
                      <div className="flex gap-2 justify-center items-center">
                        <button className="bg-[#FF6B35] text-white text-xs px-4 py-2 rounded-lg">
                          Get It Action
                        </button>
                        <button className="text-xs">Learn More</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <h4 className="text-2xl font-bold text-gray-900 mb-4">
                Stand Out Web Design
              </h4>
              <p className="text-gray-600 leading-relaxed">
                We craft visually appealing and user focused websites that
                elevate your brand and engage your audience.
              </p>
            </div>

            {/* Service 2 - Smart Data & Strategy */}
            <div className="bg-[#f9f9f9] rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Preview Image - Analytics Dashboard */}
              <div className="rounded-2xl relative h-96">
                <div className="relative w-full">
                  {/* Chart Area */}
                  <Image
                    src="/chart.png"
                    width={700}
                    height={400}
                    alt="chart"
                  />

                  {/* CTA Button */}
                  <div className="absolute bottom-4 -right-20">
                    <button className="bg-purple-600 text-white text px-6 py-2 rounded-xl shadow-lg flex items-center gap-2 hover:bg-purple-700 transition-colors">
                      <span>Sync data with strategies</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Description */}
              <h4 className="text-2xl font-bold text-gray-900 mb-4">
                Smart Data & Strategy
              </h4>
              <p className="text-gray-600 leading-relaxed">
                We leverage data and analytics to build strategies that drive
                user engagement and business results.
              </p>
            </div>
          </div>
        </div>
        {/* Logo Section */}
        <div className="mt-20">
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16 opacity-30 grayscale">
            {/* Logo placeholders */}
            {[1, 2, 3, 4, 5].map((index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-gray-400 font-bold text-2xl"
              >
                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                <span>logoipsum</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-8 lg:gap-12 items-center">
            {/* Left Column - Main Content */}
            <div className="">
              {/* Badge */}
              <div className="inline-block bg-gray-100 rounded-full px-6 py-2 mb-6">
                <span className="text-gray-700 font-medium">
                  Our Community Is Here!
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Creative Digital Solutions Build
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                From sleek UI design to smooth user experiences, we provide
                full-service digital solutions for startups and entreprise
              </p>

              {/* CTA Button */}
              <button className="inline-flex items-center gap-5 text-gray-900 font-medium text-lg group">
                <span>Join With Us</span>
                <div className="bg-[#FF6B35] rounded-full p-4 group-hover:bg-[#ff8556] transition-colors">
                  <FaChevronRight className="text-white text-sm" />
                </div>
              </button>
            </div>

            <div className="flex gap-6">
              {/* Middle Column - Features */}
              <div className="space-y-3 rounded-3xl bg-[#f9f9f9] p-4">
                {/* Feature 1 */}
                <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow w-70">
                  <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                    <FaSitemap className="text-white text-xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Efficient Workflow
                  </span>
                </div>

                {/* Feature 2 */}
                <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow ml-10 w-70">
                  <div className="bg-[#4F46E5] rounded-full p-4 shrink-0">
                    <FaPlug className="text-white text-xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Smart Integrations
                  </span>
                </div>

                {/* Feature 3 */}
                <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow w-70">
                  <div className="bg-[#9333EA] rounded-full p-4 shrink-0">
                    <FaPaintBrush className="text-white text-xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Design Excellence
                  </span>
                </div>

                {/* Info Box */}
                <div className="mt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Digital Solutions, Real Impact
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We help you bring ideas to life with speed, precision, and
                    creativity.
                  </p>
                </div>
              </div>

              {/* Right Column - Image Card */}
              <div>
                <div className="relative">
                  {/* Main Card */}
                  <div className="bg-black rounded-3xl overflow-hidden shadow-2xl">
                    {/* Top Badge */}
                    <div className="absolute top-6 left-6 bg-white rounded-full px-6 py-2 shadow-lg z-10">
                      <span className="text-gray-900 font-medium">
                        Digitalize your ideas!
                      </span>
                    </div>

                    {/* Image */}
                    <div className="relative">
                      <Image
                        src="/home2.png"
                        alt="Person working on laptop"
                        className="w-180 h-90"
                        width={160}
                        height={200}
                      />
                    </div>

                    {/* Bottom Badge */}
                    <div className="absolute bottom-6 right-6 bg-white rounded-2xl px-6 py-3 shadow-lg">
                      <span className="text-gray-900 font-medium">
                        Our Community Is Here!
                      </span>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#FF6B35] rounded-full opacity-20 blur-2xl"></div>
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Design, Develop, and Grow
            </h2>

            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer a complete suite of services to build and grow your
              digital presence.
            </p>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 - Web Design */}
            <div className="bg-gray-50 shadow rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Illustration */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6 h-64 relative overflow-hidden">
                {/* Browser window mockup */}
                <div className="bg-white rounded-lg p-3 h-full">
                  {/* Browser dots */}
                  <div className="flex gap-1.5 mb-3">
                    <div className="w-2.5 h-2.5 bg-[#FF6B35] rounded-full"></div>
                    <div className="w-2.5 h-2.5 bg-gray-300 rounded-full"></div>
                    <div className="w-2.5 h-2.5 bg-gray-300 rounded-full"></div>
                  </div>

                  {/* Content lines */}
                  <div className="space-y-2 mb-4">
                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  </div>

                  {/* Orange button */}
                  <div className="mb-4">
                    <div className="h-6 bg-[#FF6B35] rounded w-20"></div>
                  </div>

                  {/* Content area */}
                  <div className="bg-gray-100 rounded-lg h-24"></div>

                  {/* Bottom section with dots and lines */}
                  <div className="absolute bottom-6 right-6 space-y-2">
                    <div className="flex gap-1 justify-end">
                      <div className="w-2 h-2 bg-[#FF6B35] rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 bg-gray-200 rounded w-20"></div>
                      <div className="h-1.5 bg-gray-200 rounded w-16"></div>
                    </div>
                    <div className="h-5 bg-[#FF6B35] rounded w-16"></div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Web Design
              </h3>

              {/* Description */}
              <p className="text-gray-600 font-medium leading-relaxed">
                Modern and responsive layouts that blend aesthetics and
                usability.
              </p>
            </div>

            {/* Card 2 - Web Development */}
            <div className="bg-gray-50 rounded-3xl p-8 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Illustration */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6 h-64 relative overflow-hidden">
                {/* Document mockup */}
                <div className="bg-white rounded-lg shadow-md p-4 h-full">
                  {/* Header with dot */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-8 h-8 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center">
                      <div className="w-3 h-3 bg-[#FF6B35] rounded-full"></div>
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                    </div>
                  </div>

                  {/* Content sections */}
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                      <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                    </div>

                    <div className="space-y-2">
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                      <div className="h-2 bg-gray-200 rounded w-11/12"></div>
                      <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    </div>
                  </div>

                  {/* Sidebar elements */}
                  <div className="absolute top-6 right-6 space-y-2">
                    <div className="w-12 h-3 bg-gray-200 rounded"></div>
                    <div className="w-12 h-3 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Web Development
              </h3>

              {/* Description */}
              <p className="text-gray-600 font-medium leading-relaxed">
                Custom, scalable, and performance-driven websites for every
                need.
              </p>
            </div>

            {/* Card 3 - Digital Marketing */}
            <div className="bg-gray-50 rounded-3xl p-8 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Illustration */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6 h-64 relative overflow-hidden">
                {/* Social media mockup */}
                <div className="bg-white rounded-lg shadow-md p-4 h-full relative">
                  {/* Social icons floating around */}
                  <div className="absolute top-4 left-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <FaFacebook className="text-white text-sm" />
                    </div>
                  </div>

                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center shadow">
                      <FaGoogle className="text-sm" />
                    </div>
                  </div>

                  <div className="absolute top-16 right-8">
                    <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center">
                      <FaTiktok className="text-white text-xs" />
                    </div>
                  </div>

                  <div className="absolute top-24 left-6">
                    <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center">
                      <FaSpotify className="text-white text-xs" />
                    </div>
                  </div>

                  <div className="absolute bottom-16 left-4">
                    <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center">
                      <FaXTwitter className="text-white text-xs" />
                    </div>
                  </div>

                  <div className="absolute top-20 right-4">
                    <div className="w-7 h-7 bg-blue-400 rounded-full flex items-center justify-center">
                      <FaTelegram className="text-white text-xs" />
                    </div>
                  </div>

                  <div className="absolute bottom-12 right-6">
                    <div className="w-7 h-7 bg-purple-500 rounded-full flex items-center justify-center">
                      <FaTwitch className="text-white text-xs" />
                    </div>
                  </div>

                  {/* Center content card */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg p-3 w-32 border border-gray-100">
                    <div className="flex gap-1 mb-2">
                      <div className="w-2 h-2 bg-[#FF6B35] rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 bg-gray-200 rounded"></div>
                      <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    <div className="bg-gray-100 rounded h-12 mt-2"></div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Digital Marketing
              </h3>

              {/* Description */}
              <p className="text-gray-600 font-medium leading-relaxed">
                Campaigns that reach the right audience and deliver measurable
                results.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Stats and CTA Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div className="flex gap-10">
              {/* Stat 1 - Projects Completed */}
              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B35] rounded-full p-3   shrink-0">
                  <FaCheck className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-2">
                    120+
                  </h3>
                  <p className="text-gray-600 text-lg">Project Completed</p>
                </div>
              </div>

              {/* Stat 2 - Client Satisfaction */}
              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B35] rounded-full p-3 flex-shrink-0">
                  <FaThumbsUp className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-2">
                    95%
                  </h3>
                  <p className="text-gray-600 text-lg">Client Satisfactions</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gray-50 rounded-3xl p-6 relative">
              <p className="text-gray-900 text-3xl mb-4 leading-relaxed">
                We help you{" "}
                <span className="bg-blue-600 text-white px-2 py-1 font-semibold">
                  build marketing
                </span>{" "}
                and website product
              </p>

              <button className="absolute -right-7 bg-purple-600 text-white px-8 py-3 rounded-3xl font-medium hover:bg-purple-700 transition-colors w-full sm:w-auto">
                Driving Results Through Design
              </button>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 bg-[#f9f9f9] p-7 rounded-3xl">
            {/* Left Column - Heading */}
            <div className="lg:col-span-5">
              <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-2 mb-6">
                <span className="text-gray-700 font-medium">Testimonials</span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
                What our client say{" "}
                <span className="bg-yellow-200 px-2">Working with us</span>
              </h2>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                See how we've helped businesses like yours reach new heights.
              </p>

              <button className="inline-flex items-center gap-3 text-gray-900 font-medium text-lg group">
                <span>See More</span>
                <div className="bg-[#FF6B35] rounded-full p-4 group-hover:bg-[#ff8556] transition-colors">
                  <FaChevronRight className="text-white text-sm" />
                </div>
              </button>
            </div>

            {/* Right Column - Testimonial Cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className={`bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 ${
                      testimonial.faded ? "opacity-40" : ""
                    }`}
                  >
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, index) => (
                        <FaStar
                          key={index}
                          className={`${
                            index < testimonial.rating
                              ? "text-[#FF6B35]"
                              : "text-gray-300"
                          } text-lg`}
                        />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {testimonial.text}
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-gray-900">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-500 text-sm">
                          {testimonial.designation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-[#FF6B35] text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`group relative ${
                  index === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Project Card */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  {/* Image Container */}
                  <div className="relative h-80 overflow-hidden bg-gradient-to-br from-orange-50 to-pink-50">
                    {/* Category Tag */}
                    <div className="absolute top-6 left-6 bg-yellow-200 text-gray-900 px-4 py-2 rounded-full font-medium text-sm z-10">
                      {project.tag}
                    </div>

                    {/* Project Preview Image */}
                    <div className="absolute inset-0 flex items-center justify-center p-8">
                      {project.id === 1 && (
                        <div className="flex gap-4">
                          {/* Mobile mockup 1 */}
                          <div className="bg-white rounded-2xl shadow-2xl p-4 w-48 transform -rotate-6">
                            <div className="bg-gradient-to-br from-orange-400 to-pink-400 rounded-lg h-64 flex items-center justify-center text-white font-bold">
                              <div className="text-center">
                                <div className="text-6xl mb-2">📱</div>
                                <p>You can customize</p>
                              </div>
                            </div>
                          </div>
                          {/* Mobile mockup 2 */}
                          <div className="bg-white rounded-2xl shadow-2xl p-3 w-44 transform rotate-6">
                            <div className="bg-white rounded-lg overflow-hidden">
                              <div className="bg-gray-100 p-2 flex gap-2">
                                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                                <div className="w-8 h-8 bg-pink-300 rounded-full"></div>
                                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                              </div>
                              <div className="p-3 space-y-2">
                                <div className="h-3 bg-gray-200 rounded"></div>
                                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.id === 2 && (
                        <div className="bg-white rounded-2xl shadow-2xl border-8 border-gray-800 w-full max-w-md">
                          <div className="bg-gradient-to-br from-orange-400 to-pink-400 p-8 text-center text-white">
                            <h3 className="text-xl font-bold mb-2">
                              Make Smarter
                            </h3>
                            <h3 className="text-xl font-bold mb-4">
                              Financial Moves Now
                            </h3>
                            <button className="bg-white text-orange-500 px-4 py-1 rounded-full text-sm">
                              New Account
                            </button>
                          </div>
                          <div className="p-4 space-y-2">
                            <div className="h-2 bg-gray-100 rounded"></div>
                            <div className="h-2 bg-gray-100 rounded"></div>
                            <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                          </div>
                        </div>
                      )}

                      {project.id === 3 && (
                        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-4">
                          <div className="flex gap-3">
                            <div className="flex-1 bg-gradient-to-br from-pink-100 to-orange-100 rounded-lg p-4">
                              <div className="space-y-2">
                                <div className="h-2 bg-orange-300 rounded w-1/2"></div>
                                <div className="text-2xl font-bold">$5,353</div>
                                <div className="h-1 bg-gray-200 rounded"></div>
                              </div>
                            </div>
                            <div className="flex-1 grid grid-cols-2 gap-2">
                              <div className="bg-orange-400 rounded aspect-square"></div>
                              <div className="bg-gray-200 rounded aspect-square"></div>
                              <div className="bg-orange-300 rounded aspect-square"></div>
                              <div className="bg-orange-200 rounded aspect-square"></div>
                            </div>
                          </div>
                          <div className="mt-4 space-y-2">
                            <div className="flex items-center justify-between">
                              <div className="flex gap-2">
                                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                                <div className="h-2 bg-gray-200 rounded w-20"></div>
                              </div>
                              <div className="h-2 bg-gray-200 rounded w-10"></div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex gap-2">
                                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                <div className="h-2 bg-gray-200 rounded w-20"></div>
                              </div>
                              <div className="h-2 bg-gray-200 rounded w-10"></div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.id === 4 && (
                        <div className="relative">
                          <div className="bg-gray-900 rounded-3xl shadow-2xl w-64 overflow-hidden border-8 border-gray-800">
                            <div className="bg-black text-white p-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm">Entropy</span>
                                <div className="flex gap-2">
                                  <button>⏮</button>
                                  <button className="text-2xl">⏸</button>
                                  <button>⏭</button>
                                </div>
                              </div>
                            </div>
                            <div className="bg-gray-200 h-48 flex items-center justify-center text-6xl">
                              🌉
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* See More Button - Only shows for large project (Salesku) */}
          <div className="mt-8 flex justify-start">
            <button className="inline-flex items-center gap-3 bg-white text-gray-900 px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 group border border-gray-200">
              <span>See More</span>
              <FaChevronRight className="text-[#FF6B35] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Main Content Grid */}
          <div className="flex gap-12 lg:gap-20">
            {/* Left Column */}
            <div className="w-xl">
              {/* Badge */}
              <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6">
                <span className="text-gray-800 font-medium">
                  Empowering Your Digital Journey
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Transforming Ideas into Impactful Digital Experiences
              </h2>

              {/* Description */}
              <p className="text-gray-600 text-lg mb-12 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>

              {/* Features List */}
              <div className="space-y-3 flex items-start flex-col">
                {/* Feature 1 */}
                <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full pr-40">
                  <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                    <FaCheck className="text-white text-2xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Tailored Strategies for Goals
                  </span>
                </div>

                {/* Feature 2 */}
                <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full pr-30">
                  <div className="bg-purple-600 rounded-full p-4 flex-shrink-0">
                    <FaPuzzlePiece className="text-white text-2xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Cross Functional Expertise
                  </span>
                </div>

                {/* Feature 3 */}
                <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full pr-20">
                  <div className="bg-blue-600 rounded-full p-4 flex-shrink-0">
                    <FaUsers className="text-white text-2xl" />
                  </div>
                  <span className="text-gray-900 font-semibold text-lg">
                    Seamless Collaboration
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Visual Elements */}
            <div>
              {/* Top Row - Two Cards */}
              <div className="flex gap-6 mb-6 relative justify-end ">
                {/* Circular Chart Card */}
                <Image
                  src="/Made.png"
                  alt="card"
                  width={250}
                  height={200}
                  className="rounded-3xl"
                />

                {/* Analytics Card */}
                <div className="flex flex-col justify-end bg-gray-50 rounded-3xl relative">
                  <Image
                    src="/Dashboard.png"
                    width={300}
                    height={200}
                    alt="dash"
                    className="ml-6 rounded-r-2xl"
                  />
                  <p className="text-2xl bg-white absolute opacity-60 p-3 rounded w-full">Fast Integrations</p>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex gap-10">
                <div className="relative">
                  <Image
                    src="/Dashboard.png"
                    width={400}
                    height={200}
                    alt="dash"
                    className="ml-16"
                  />
                  <div className="mt-8 absolute bottom-0 w-full bg-gray-50 backdrop-blur-2xl p-3 rounded-3xl shadow-4xl opacity-80 shadow-white">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      Great Design
                    </h3>
                    <p className="text-gray-900 text-lg font-medium leading-relaxed">
                      Intuitive interfaces that drive engagement and elevate
                      brand identity.
                    </p>
                  </div>
                </div>
                <Image
                  src="/home2.png"
                  alt="image"
                  width={350}
                  height={200}
                  className="rounded-4xl relative"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        {/* Floating Avatar Images */}
        <div className="absolute top-20 left-32 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg hidden lg:block">
          <img
            src="https://randomuser.me/api/portraits/women/65.jpg"
            alt="Team member"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-32 right-32 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg hidden lg:block">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="Team member"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-64 left-64 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg hidden lg:block">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Team member"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute top-56 right-48 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg hidden lg:block">
          <img
            src="https://randomuser.me/api/portraits/men/86.jpg"
            alt="Team member"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute bottom-40 right-64 w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg hidden lg:block">
          <img
            src="https://randomuser.me/api/portraits/men/54.jpg"
            alt="Team member"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating Question Bubbles */}
        <div className="absolute top-28 left-48 hidden lg:block">
          <div className="relative">
            <div className="bg-purple-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg">
              How long does a project take?
            </div>
            <div className="absolute -bottom-2 left-8 w-4 h-4 bg-purple-600 transform rotate-45"></div>
          </div>
        </div>

        <div className="absolute bottom-52 right-40 hidden lg:block">
          <div className="relative">
            <div className="bg-purple-600 text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg">
              Can you customize the design?
            </div>
            <div className="absolute -top-2 right-8 w-4 h-4 bg-purple-600 transform rotate-45"></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Empowering Your Digital Journey
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - First FAQ (Expanded) */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(0)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 0
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[0].question}
                  </span>
                  {openIndex === 0 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 0 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[0].answer}
                    </p>
                  </div>
                )}
              </div>

              {/* Second FAQ */}
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(1)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 1
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[1].question}
                  </span>
                  {openIndex === 1 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 1 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[1].answer}
                    </p>
                  </div>
                )}
              </div>

              {/* Third FAQ */}
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(2)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 2
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[2].question}
                  </span>
                  {openIndex === 2 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 2 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[2].answer}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Duplicate FAQs */}
            <div className="space-y-4">
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(3)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 3
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[0].question}
                  </span>
                  {openIndex === 3 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 3 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[0].answer}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(4)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 4
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[1].question}
                  </span>
                  {openIndex === 4 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 4 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[1].answer}
                    </p>
                  </div>
                )}
              </div>

              <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
                <button
                  onClick={() => toggleFAQ(5)}
                  className={`w-full flex items-center justify-between p-6 text-left transition-colors ${
                    openIndex === 5
                      ? "bg-[#FF6B35] text-white"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-semibold text-lg pr-4">
                    {faqs[2].question}
                  </span>
                  {openIndex === 5 ? (
                    <FaMinus className="text-xl flex-shrink-0" />
                  ) : (
                    <FaPlus className="text-[#FF6B35] text-xl flex-shrink-0" />
                  )}
                </button>

                {openIndex === 5 && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-600 leading-relaxed">
                      {faqs[2].answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              From Our Creative Corner
            </h2>

            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Get inspired by our recent projects, tips, and stories.
            </p>
          </div>

          {/* Blog Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Category Badge */}
                  <div className="absolute top-6 left-6 bg-yellow-200 text-gray-900 px-4 py-2 rounded-full font-medium text-sm">
                    {blog.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-2 bg-[#FF6B35] text-white px-4 py-2 rounded-full text-sm">
                      <FaUser className="text-xs" />
                      <span className="font-medium">{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#FF6B35] text-white px-4 py-2 rounded-full text-sm">
                      <FaCalendar className="text-xs" />
                      <span className="font-medium">{blog.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-[#FF6B35] transition-colors">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {blog.excerpt}
                  </p>

                  {/* Learn More Link */}
                  <a
                    href="#"
                    className="inline-block text-[#FF6B35] font-semibold hover:text-[#ff8556] transition-colors"
                  >
                    Learn more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
