import FaqsSection from "@/components/FaqsSection";
import HeroSection from "@/components/HeroSection";
import { FaChevronRight, FaCheck, FaThumbsUp } from "react-icons/fa";

const PortfolioSectionData = {
  backgroundImage: "/page.png",
  opacity: 0.9,

  badge: {
    iconText: "🔥",
    text: "Selected Work!",
    highlight: " Transforming Your Ideas!",
  },

  heading: "Portfolio",
  description:
    "We craft visually appealing and user focused websites that elevate your brand and engage your audience.",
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

export default function WorkShowcase() {
  return (
    <main>
      <HeroSection data={PortfolioSectionData} />

      <section className="py-16 px-6 md:px-8 lg:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            <div className="flex gap-10">
              {/* Stat 1 - Projects Completed */}
              <div className="flex items-start gap-4">
                <div className="bg-[#FF6B35] rounded-full p-3   shrink-0">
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

              <button className="absolute -right-7 bg-purple-600 text-white px-8 py-3 rounded-3xl font-medium hover:bg-purple-700 transition-colors w-full sm:w-auto">
                Driving Results Through Design
              </button>
            </div>
          </div>
          {/* Header */}
          <div className="mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Our Work Speaks for Itself
            </h2>

            <p className="text-gray-600 text-lg max-w-4xl">
              From web design to marketing strategy, explore how we transform
              ideas into powerful digital solutions.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
            {/* Item 1 - Dashboard Preview */}
            <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 md:col-span-6 lg:col-span-3">
              <div className="mb-4">
                <span className="bg-yellow-200 text-gray-900 px-4 py-2 rounded-full text-sm font-medium">
                  Web Design
                </span>
              </div>
              <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop"
                  alt="Dashboard design"
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Item 2 - Salesku Dashboard */}
            <div className="lg:col-span-3 md:col-span-6 bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
                  alt="Salesku dashboard"
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </div>

            <div className="lg:col-span-6 md:col-span-12 flex flex-col gap-6">
              {/* Item 3 - Website Mockup */}
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&h=400&fit=crop"
                      alt="Website mockup"
                      className="w-full h-30 object-cover rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Item 4 - Mobile Dashboard */}
              <div className="lg:col-span-6 md:col-span-12 bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=600&fit=crop"
                    alt="Mobile dashboard"
                    className="h-30 object-cover rounded-2xl shadow-xl"
                  />
                </div>
              </div>
            </div>

            {/* Item 5 - Music Player */}
            <div className="md:col-span-4 bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden flex items-center justify-center min-h-[200px]">
                <img
                  src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=600&fit=crop"
                  alt="Music player app"
                  className="max-w-[200px] h-50 object-cover rounded-2xl shadow-xl"
                />
              </div>
            </div>

            <div className="md:col-span-4 bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-gray-100 rounded-2xl p-4 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&flip=h"
                  alt="Analytics dashboard"
                  className="w-full object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Item 6 - CTA Card */}
            <div className="md:col-span-4 bg-gradient-to-br from-[#FF6B35] to-[#ff8556] rounded-3xl p-8 shadow-xl flex flex-col justify-center items-center text-center text-white min-h-[200px] hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <h3 className="text-2xl lg:text-4xl font-bold mb-4 leading-tight">
                Ready For Your Work Create One
              </h3>
              <button className="bg-white text-[#FF6B35] lg:px-8 px-4 py-1 lg:py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center gap-3 group mt-4">
                See More
                <div className="bg-white rounded-full p-2 group-hover:bg-gray-100 transition-colors">
                  <FaChevronRight className="text-[#FF6B35] text-sm" />
                </div>
              </button>
            </div>
          </div>

        </div>
      </section>

      <FaqsSection faqs={faqs} />
    </main>
  );
}
