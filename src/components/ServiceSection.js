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

export default function ServiceSection() {
  return (
    <section className="py-16 px-6 md:px-8 lg:px-16 bg-linear-to-b from-gray-50 to-white">
      <div className="mx-auto">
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
            We offer a complete suite of services to build and grow your digital
            presence.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 - Web Design */}
          <div className="bg-gray-50 shadow rounded-3xl p-4 md:p-7 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            {/* Illustration */}
            <div className="bg-gray-50 rounded-2xl  md:p-4 mb-6 h-64 relative overflow-hidden">
              {/* Browser window mockup */}
              <div className="bg-white rounded-lg p-3 h-full shadow-md">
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
              Modern and responsive layouts that blend aesthetics and usability.
            </p>
          </div>

          {/* Card 2 - Web Development */}
          <div className="bg-gray-50 rounded-3xl p-4 md:p-7 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            {/* Illustration */}
            <div className="bg-gray-50 rounded-2xl md:p-4 mb-6 h-64 relative overflow-hidden">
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
              Custom, scalable, and performance-driven websites for every need.
            </p>
          </div>

          {/* Card 3 - Digital Marketing */}
          <div className="bg-gray-50 rounded-3xl p-4 md:p-7 shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            {/* Illustration */}
            <div className="bg-gray-50 rounded-2xl md:p-4 mb-6 h-64 relative overflow-hidden">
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
  );
}
