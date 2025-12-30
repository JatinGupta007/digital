"use client";

import { useState } from "react";

import { FaFire, FaArrowRight, FaCog } from "react-icons/fa";
import { FaUser, FaCalendar } from "react-icons/fa";
import {
  FaCheck,
  FaThumbsUp,
  FaStar,
  FaChevronRight,
} from "react-icons/fa";

import Image from "next/image";
import CommunitySection from "@/components/CommunitySection";
import ServiceSection from "@/components/ServiceSection";
import FaqsSection from "@/components/FaqsSection";
import IdeasSection from "@/components/IdeasSection";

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

  const filters = [
    "All Projects",
    "Web Design",
    "Web Development",
    "Digital Marketing",
  ];

  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="lg:min-h-screen flex items-center justify-center bg-linear-to-b from-gray-50 to-white px-6 md:px-8 lg:px-16 py-16">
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
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold text-gray-900 mb-8 leading-tight">
            Innovation for Your
            <br />
            Business Growth
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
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

      {/* Services Section */}
      <section className="py-16 px-6 md:px-8 lg:px-10 bg-linear-to-b from-white to-gray-50">
        <div
          style={{ backgroundImage: "url('/bg.png')", backgroundSize: "cover" }}
          className="mx-auto md:px-16"
        >
          {/* Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-20">
            {/* Service 1 - Stand Out Web Design */}
            <div className="relative bg-[#f9f9f9] rounded-3xl md:p-8 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="absolute left-0 md:-left-16 flex items-start gap-4 mb-6 border rounded-full border-gray-300 p-1 bg-white pr-16">
                <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                  <FaCog className="text-white text-2xl" />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                    Stunning Web Design
                  </h3>
                  <p className="text-gray-600">Brand Builder</p>
                </div>
              </div>{" "}
              {/* Icon and Title */}
              {/* Preview Image */}
              <div className="rounded-3xl md:p-4 py-6 mb-6 overflow-hidden mt-18">
                <div className="bg-white rounded-xl relative h-70 md:h-64">
                  {/* Simulated website preview */}
                  <div className="absolute inset-0 rounded-lg shadow-md p-4">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-[#FF6B35] rounded-full"></div>
                        <span className="font-bold text-sm">Creatii</span>
                      </div>
                      <div className="hidden md:flex justify-around items-center gap-4 text-xs text-gray-600">
                        <p>Features</p>
                        <p>Testimonials</p>
                        <p>Resources</p>
                      </div>
                      <button className="text-xs bg-gray-100 px-3 py-1 rounded">
                        Register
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
            <div className="bg-[#f9f9f9] rounded-3xl md:p-8 p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              {/* Preview Image - Analytics Dashboard */}
              <div className="rounded-2xl relative h-86">
                <div className="relative w-full">
                  {/* Chart Area */}
                  <Image
                    src="/Chart.png"
                    width={700}
                    height={400}
                    alt="chart"
                  />

                  {/* CTA Button */}
                  <div className="absolute -bottom-16 -right-5 md:bottom-0 md:-right-20">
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

      <CommunitySection />

      <ServiceSection />

      {/* Stats and testimonials Section */}
      <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
        <div className="mx-auto">
          {/* Stats and CTA Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div className="flex gap-10">
              {/* Stat 1 - Projects Completed */}
              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B35] rounded-full p-3 shrink-0">
                  <FaCheck className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2">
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
                  <h3 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2">
                    95%
                  </h3>
                  <p className="text-gray-600 text-lg">Client Satisfactions</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gray-50 rounded-3xl p-6 relative hidden md:block">
              <p className="text-gray-900 text-3xl mb-4 leading-relaxed">
                We help you{" "}
                <span className="bg-blue-600 text-white px-2 py-1 font-semibold">
                  build marketing
                </span>{" "}
                and website product
              </p>

              <button className="absolute md:-right-7 bg-purple-600 text-white md:px-8 px-4 py-3 rounded-3xl font-medium hover:bg-purple-700 transition-colors w-full sm:w-auto">
                Driving Results Through Design
              </button>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 bg-[#f9f9f9] p-7 rounded-3xl">
            {/* Left Column - Heading */}
            <div className="lg:col-span-5">
              <div className="inline-block bg-white border border-gray-200 rounded-full md:px-6 px-4 py-2 mb-6">
                <span className="text-gray-700 font-medium">Testimonials</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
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

      {/* Portfolio Section */}
      <section className="py-16 px-6 md:px-8 lg:px-16  bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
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
          <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-8">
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

      <IdeasSection />

      <FaqsSection faqs={faqs} />

      {/* projects Section */}
      <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
        <div className="mx-auto">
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
                  <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-[#FF6B35] transition-colors">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm md:text-base">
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
