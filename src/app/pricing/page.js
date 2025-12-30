import FaqsSection from "@/components/FaqsSection";
import HeroSection from "@/components/HeroSection";
import IdeasSection from "@/components/IdeasSection";

import { FaCheck, FaTimes, FaChevronRight } from "react-icons/fa";

const pricingSectionData = {
  backgroundImage: "/page.png",
  opacity: 0.9,

  badge: {
    iconText: "🔥",
    text: "Selected Work!",
    highlight: " Transforming Your Ideas!",
  },

  heading: "Pricing",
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

const pricingPlans = [
  {
    id: 1,
    name: "Starter Plan",
    price: 10,
    description:
      "Perfect for individuals or startups just getting started with basic needs.",
    features: [
      { name: "Branding", included: true },
      { name: "Social Media", included: true },
      { name: "Logo Design", included: true },
      { name: "Website Design", included: false },
      { name: "eCommerce", included: false },
    ],
  },
  {
    id: 2,
    name: "Premium Plan",
    price: 59,
    description:
      "Deal for growing businesses that need more flexibility and customization.",
    features: [
      { name: "Branding", included: true },
      { name: "Social Media", included: true },
      { name: "Logo Design", included: true },
      { name: "Website Design", included: true },
      { name: "eCommerce", included: false },
    ],
  },
  {
    id: 3,
    name: "Advance Plan",
    price: 89,
    description:
      "Best for enterprises that require advanced features, and scalability.",
    features: [
      { name: "Branding", included: true },
      { name: "Social Media", included: true },
      { name: "Logo Design", included: true },
      { name: "Website Design", included: true },
      { name: "eCommerce", included: true },
    ],
  },
];

export default function PricingSection() {
  
  return (
    <main className="overflow-hidden">
      <HeroSection data={pricingSectionData} />

      <IdeasSection />

      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6 shadow-sm">
              <span className="text-gray-800 font-medium">
                Our Community Is Here!
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Choose the Plan That Fits Your Needs
            </h2>

            <p className="text-gray-600 text-lg">
              Simple, scalable pricing for every stage of your business.
            </p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div
                key={plan.id}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Plan Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {plan.name}
                  </h3>

                  <div className="flex items-baseline mb-4">
                    <span className="text-6xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-xl text-gray-600 ml-2">
                      / per month
                    </span>
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    {plan.description}
                  </p>
                </div>

                {/* Order Button */}
                <button className="w-full bg-[#FF6B35] hover:bg-[#ff8556] text-white font-semibold py-4 rounded-full transition-colors mb-8 flex items-center justify-center gap-2 group">
                  Order Now
                  <FaChevronRight className="text-sm group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Divider */}
                <div className="border-t border-gray-200 mb-8"></div>

                {/* Features Section */}
                <div className="mb-4">
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    Order Now
                  </h4>
                  <p className="text-gray-600 mb-6">What's Included:</p>
                </div>

                {/* Features List */}
                <ul className="space-y-4">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      {feature.included ? (
                        <div className="bg-[#FF6B35] rounded-full p-1.5 flex-shrink-0">
                          <FaCheck className="text-white text-sm" />
                        </div>
                      ) : (
                        <div className="bg-gray-300 rounded-full p-1.5 flex-shrink-0">
                          <FaTimes className="text-gray-500 text-sm" />
                        </div>
                      )}
                      <span
                        className={
                          feature.included ? "text-gray-900" : "text-gray-400"
                        }
                      >
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqsSection faqs={faqs} />
    </main>
  );
}
