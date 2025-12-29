"use client"

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function FaqsSection({faqs}) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-16 px-6 md:px-8 lg:px-16 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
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
  );
}
