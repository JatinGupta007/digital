/* eslint-disable @next/next/no-img-element */
import CommunitySection from "@/components/CommunitySection";
import HeroSection from "@/components/HeroSection";
import ServiceSection from "@/components/ServiceSection";
import { FaFire } from "react-icons/fa";
import {
  FaPaintBrush,
  FaCode,
  FaMousePointer,
  FaBullhorn,
  FaChevronRight,
} from "react-icons/fa";


import { FaSmile} from "react-icons/fa";

// data/aboutSectionData.js
const aboutSectionData = {
  backgroundImage: "/page.png",
  opacity: 0.9,

  badge: {
    iconText: "🔥",
    text: "Just Launched!",
    highlight: "More to know about Us!",
  },

  heading: "About Us!",
  description:
    "We craft visually appealing and user focused websites that elevate your brand and engage your audience.",
};

const services = [
  {
    id: 1,
    icon: <FaPaintBrush className="text-3xl" />,
    title: "Brand Identity Design",
    description:
      "We build unique and cohesive brand identities from logo and color palette to visual systems  that reflect your values and connect with your audience effectively.",
    defaultOrange: true,
  },
  {
    id: 2,
    icon: <FaCode className="text-3xl" />,
    title: "Web & App Development",
    description:
      "Custom-coded websites and mobile apps that are fast, responsive, scalable, and easy to manage - built to support your business growth across all platforms.",
    defaultOrange: false,
  },
  {
    id: 3,
    icon: <FaMousePointer className="text-3xl" />,
    title: "UI/UX Design",
    description:
      "User-centered interface designs focused on functionality and aesthetics - enhancing user experience, engagement, and overall product usability on every device.",
    defaultOrange: false,
  },
  {
    id: 4,
    icon: <FaBullhorn className="text-3xl" />,
    title: "Digital Marketing",
    description:
      "From SEO to targeted social campaigns - we plan, create, and optimize your digital presence to boost visibility, attract leads, and drive real business results.",
    defaultOrange: false,
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Ravi Sherma",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    bgColor: "bg-blue-100",
  },
  {
    id: 2,
    name: "Sofia Amel",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    bgColor: "bg-gray-200",
  },
  {
    id: 3,
    name: "Wongfihu",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
    bgColor: "bg-gray-200",
  },
  {
    id: 4,
    name: "Samir Robie",
    image: "https://randomuser.me/api/portraits/men/43.jpg",
    bgColor: "bg-gray-200",
  },
  {
    id: 5,
    name: "Ariana Yasmine",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    bgColor: "bg-gray-200",
  },
  {
    id: 6,
    name: "Ravi Sherma",
    image: "https://randomuser.me/api/portraits/men/86.jpg",
    bgColor: "bg-blue-100",
  },
  {
    id: 7,
    name: "Juan Member",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    bgColor: "bg-gray-200",
  },
];

export default function About() {
  return (
    <main className="overflow-hidden">
      <HeroSection data={aboutSectionData} />

      <CommunitySection />

      {/* digital solutions Section */}
      <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Creative Digital Solutions Build for You
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
              From sleek UI design to smooth user experiences, we provide
              full-service digital solutions for startups and entreprises
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className={`group rounded-3xl lg:p-8 transition-all duration-300 hover:shadow-2xl hover:bg-[#FF6B35] hover:text-white`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 transition-colors duration-300 bg-[#FF6B35] text-white group-hover:bg-white/20`}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>

                {/* Description */}
                <p
                  className={`leading-relaxed mb-6 transition-colors duration-300 max-w-sm ${
                    service.defaultOrange
                      ? ""
                      : "text-gray-600 group-hover:text-white/90"
                  }`}
                >
                  {service.description}
                </p>

                {/* Read More Link */}
                <a
                  href="#"
                  className={`inline-flex items-center gap-2 font-semibold transition-colors duration-300 ${
                    service.defaultOrange
                      ? "text-white hover:text-white/80"
                      : "text-gray-900 group-hover:text-white"
                  }`}
                >
                  Read More
                  <FaChevronRight className="text-sm" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
              This is <span className="bg-yellow-200 px-2">Our</span> Team
            </h2>

            <button className="hidden md:inline-flex items-center gap-3 text-gray-900 font-medium text-lg group">
              <span>See More</span>
              <div className="bg-[#FF6B35] rounded-full p-4 group-hover:bg-[#ff8556] transition-colors">
                <FaChevronRight className="text-white text-sm" />
              </div>
            </button>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Intro Card */}
            <div className="bg-linear-to-br from-[#FF6B35] to-[#ff8556] rounded-3xl p-6 text-white flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300">
              <div>
                <div className="flex gap-6 items-center">
                  {/* Icon */}
                  <div className="bg-purple-600 rounded-full p-3 flex items-center justify-center mb-6">
                    <FaSmile className="text-white text-3xl" />
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl font-bold mb-6 leading-tight">
                    Meet Our Team
                  </h3>
                </div>

                {/* Description */}
                <p className="text-white/90 leading-relaxed mb-8">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                  leo.
                </p>
              </div>

              {/* CTA Button */}
              <button className="bg-white text-[#FF6B35] px-6 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors inline-flex items-center gap-2 w-fit">
                Get Ready
                <FaChevronRight className="text-sm" />
              </button>
            </div>

            {/* Team Member Cards */}
            {teamMembers.map((member) => (
              <div key={member.id} className="group cursor-pointer">
                <div
                  className={`${member.bgColor} rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2`}
                >
                  {/* Image Container */}
                  <div className="overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Name */}
                <h4 className="text-2xl font-bold text-gray-900 mt-4 text-center">
                  {member.name}
                </h4>
              </div>
            ))}
          </div>

          {/* Mobile See More Button */}
          <div className="flex justify-center mt-8 md:hidden">
            <button className="inline-flex items-center gap-3 text-gray-900 font-medium text-lg group">
              <span>See More</span>
              <div className="bg-[#FF6B35] rounded-full p-4 group-hover:bg-[#ff8556] transition-colors">
                <FaChevronRight className="text-white text-sm" />
              </div>
            </button>
          </div>
        </div>
      </section>

      <ServiceSection />
    </main>
  );
}
