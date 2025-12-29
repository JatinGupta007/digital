import Image from "next/image";
import {
  FaSitemap,
  FaPlug,
  FaPaintBrush,
  FaChevronRight,
} from "react-icons/fa";

export default function CommunitySection() {
  return (
    <section className="py-16 px-6 md:px-8 lg:px-16 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-5">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:col-span-7">
            {/* Middle Column - Features */}
            <div className="space-y-3 rounded-3xl bg-[#f9f9f9] p-4">
              {/* Feature 1 */}
              <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow w-70">
                <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                  <FaSitemap className="text-white text-lg" />
                </div>
                <span className="text-gray-900 font-semibold text-lg">
                  Efficient Workflow
                </span>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow ml-10 w-70">
                <div className="bg-[#4F46E5] rounded-full p-4 shrink-0">
                  <FaPlug className="text-white text-lg" />
                </div>
                <span className="text-gray-900 font-semibold text-lg">
                  Smart Integrations
                </span>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-4 bg-white border border-gray-200 rounded-full p-1 hover:shadow-md transition-shadow w-70">
                <div className="bg-[#9333EA] rounded-full p-4 shrink-0">
                  <FaPaintBrush className="text-white text-lg" />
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
                      className="w-200 h-90"
                      width={200}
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
  );
}
