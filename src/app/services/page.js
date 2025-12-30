import HeroSection from "@/components/HeroSection";
import ServiceSection from "@/components/ServiceSection";
import {
  FaDesktop,
  FaChevronRight,
  FaBullhorn,
  FaCog,
  FaPencilAlt,
  FaSearch,
} from "react-icons/fa";
import { FaCircleDot } from "react-icons/fa6";

const servicesSectionData = {
  backgroundImage: "/page.png",
  opacity: 0.9,

  badge: {
    iconText: "🔥",
    text: "Selected Work!",
    highlight: " Transforming Your Ideas!",
  },

  heading: "Digital Services!",
  description:
    "We craft visually appealing and user focused websites that elevate your brand and engage your audience.",
};

const solutions = [
  {
    id: 1,
    icon: <FaDesktop className="text-2xl" />,
    title: "Responsive Web",
    description:
      "We build responsive websites that adapt beautifully to all screen sizes, ensuring seamless user experience across devices and improved engagement.",
    defaultOrange: false,
  },
  {
    id: 2,
    icon: <FaCircleDot className="text-2xl" />,
    title: "Landing Page Design",
    description:
      "We design high-converting landing pages with compelling copy, persuasive visuals, and strategic CTAs that drive clicks and deliver measurable results.",
    defaultOrange: false,
  },
  {
    id: 3,
    icon: <FaSearch className="text-2xl" />,
    title: "SEO",
    description:
      "We optimize your website's structure, speed, and content to improve search engine rankings, attract quality traffic, and boost your visibility online.",
    defaultOrange: false,
  },
  {
    id: 4,
    icon: <FaBullhorn className="text-2xl" />,
    title: "Social Media & Advertising",
    description:
      "We create impactful campaigns on platforms like Instagram, TikTok, and LinkedIn to help brands grow, connect, and engage with their target audience.",
    defaultOrange: false,
  },
  {
    id: 5,
    icon: <FaCog className="text-2xl" />,
    title: "CMS Based Website",
    description:
      "We implement scalable CMS solutions like WordPress or Webflow, giving you full control over your content while ensuring performance and flexibility.",
    defaultOrange: true,
  },
  {
    id: 6,
    icon: <FaPencilAlt className="text-2xl" />,
    title: "Content Strategy",
    description:
      "We craft content strategies that align with your goals—using storytelling, SEO, and analytics to create meaningful and consistent brand messaging.",
    defaultOrange: false,
  },
];

const teamAvatars = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/women/65.jpg",
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/men/54.jpg",
];

export default function Services() {
  return (
    <main>
      <HeroSection data={servicesSectionData} />

      <ServiceSection />

      <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
        <div className="mx-auto">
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

          {/* Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {solutions.map((solution) => (
              <div
                key={solution.id}
                className={`group rounded-3xl lg:p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1bg-gray-50 text-gray-900 hover:bg-[#FF6B35] hover:text-white`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-6 transition-colors duration-300 
                      bg-[#FF6B35] text-white group-hover:bg-white group-hover:text-[#FF6B35]
                  `}
                >
                  {solution.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>

                {/* Description */}
                <p
                  className={`leading-relaxed mb-6 transition-colors duration-300 
                      text-gray-600 group-hover:text-white/90
                  `}
                >
                  {solution.description}
                </p>

                {/* Read More Link */}
                <a
                  href="#"
                  className={`inline-flex items-center gap-2 font-semibold transition-colors duration-300 
                      text-gray-900 group-hover:text-white
                  `}
                >
                  Read More
                  <FaChevronRight className="text-sm" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-8 lg:px-16">
        <div className="mx-auto">
          <div className="relative flex flex-col lg:flex-row gap-6 items-stretch">
            {/* Stats Card - Left */}
            <div className="lg:w-1/3 bg-linear-to-br from-[#FF6B35] to-[#ff8556] rounded-[2.5rem] p-7 text-white flex flex-col justify-between min-h-[300px] shadow-xl">
              {/* Stats Number */}
              <div className="mb-8">
                <h3 className="text-6xl sm:text-7xl font-bold mb-4">920+</h3>
                <p className="text-xl text-white/90">
                  Over 100+ our royal customer
                </p>
              </div>

              {/* Avatar Group */}
              <div className="flex items-center gap-2">
                <div className="flex -space-x-3">
                  {teamAvatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="w-18 h-18 rounded-full border-4 border-white overflow-hidden shadow-lg"
                    >
                      <img
                        src={avatar}
                        alt={`Team member ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>

                {/* Plus Button */}
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white flex items-center justify-center text-white text-3xl font-light shadow-lg">
                  +
                </div>
              </div>
            </div>

            {/* Image Section - Right */}
            <div className="lg:w-2/3 relative rounded-[2.5rem] shadow-xl h-[350px]">
              {/* Badge */}
              <div className="absolute -top-8 -right-8 bg-white text-black rounded-full p-1 pr-8 flex items-center gap-3 shadow-lg z-10">
                <div className="bg-purple-600 rounded-full p-4">
                  <FaSearch className="text-white text-xl" />
                </div>
                <span className="text-lg">Seamless Collaboration</span>
              </div>

              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=600&fit=crop"
                alt="Person using mobile device with laptop"
                className="rounded-3xl h-87.5 object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
