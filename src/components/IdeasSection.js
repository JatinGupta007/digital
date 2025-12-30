import Image from "next/image";
import { FaPuzzlePiece, FaUsers, FaCheck } from "react-icons/fa";

export default function IdeasSection(){
  return (
    <section className="py-16 px-6 md:px-8 lg:px-16 bg-white">
      <div className="mx-auto max-w-8xl">
        {/* Main Content Grid */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column */}
          <div className="w-xl">
            {/* Badge */}
            <div className="inline-block bg-white border border-gray-200 rounded-full px-6 py-3 mb-6">
              <span className="text-gray-800 font-medium">
                Empowering Your Digital Journey
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight w-sm md:w-lg">
              Transforming Ideas into Impactful Digital Experiences
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-lg mb-12 leading-relaxed w-sm md:w-lg">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>

            {/* Features List */}
            <div className="space-y-3 flex items-start flex-col">
              {/* Feature 1 */}
              <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full pr-10 md:pr-40">
                <div className="bg-[#FF6B35] rounded-full p-4 shrink-0">
                  <FaCheck className="text-white text-2xl" />
                </div>
                <span className="text-gray-900 font-semibold text-lg">
                  Tailored Strategies for Goals
                </span>
              </div>

              {/* Feature 2 */}
              <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full md:pr-30 pr-8">
                <div className="bg-purple-600 rounded-full p-4 flex-shrink-0">
                  <FaPuzzlePiece className="text-white text-2xl" />
                </div>
                <span className="text-gray-900 font-semibold text-lg">
                  Cross Functional Expertise
                </span>
              </div>

              {/* Feature 3 */}
              <div className="flex items-center gap-4 border p-1 border-gray-200 rounded-full md:pr-20 pr-6">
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
            <div className="flex flex-col md:flex-row gap-6 mb-6 relative justify-end ">
              {/* Circular Chart Card */}
              <Image
                src="/Made.png"
                alt="card"
                width={250}
                height={200}
                className="rounded-3xl w-full md:w-auto"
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
                <p className="text-2xl bg-white absolute opacity-60 p-3 rounded w-full">
                  Fast Integrations
                </p>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col md:flex-row gap-10">
              <div className="relative order-2 md:order-1">
                <Image
                  src="/Dashboard.png"
                  width={400}
                  height={200}
                  alt="dash"
                  className="md:ml-16"
                />
                <div className="mt-8 absolute bottom-0 w-full bg-gray-50 backdrop-blur-2xl p-3 rounded-3xl shadow-4xl opacity-80 shadow-white">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    Great Design
                  </h3>
                  <p className="text-gray-900 text-lg font-medium leading-relaxed">
                    Intuitive interfaces that drive engagement and elevate brand
                    identity.
                  </p>
                </div>
              </div>
              <Image
                src="/home2.png"
                alt="image"
                width={350}
                height={200}
                className="rounded-4xl relative order-1 md:order-2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}