import { FaFire } from "react-icons/fa";

export default function HeroSection({ data }) {
  const { backgroundImage, badge, heading, description } = data;

  return (
    <section className="py-12 px-6 md:px-8 lg:px-16">
      <div className="mx-auto">
        <div
          className="relative rounded-3xl lg:rounded-[3rem] overflow-hidden p-10 md:p-20 lg:p-24"
          style={{
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.8,
          }}
        >
          {/* Content */}
          <div className="relative z-10 text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white rounded-2xl md:rounded-full px-6 md:px-8 py-3 mb-8 shadow-lg">
              <FaFire className="text-orange-500 text-lg" />
              <span className="text-gray-800 font-medium">
                {badge.text} <span className="text-white hidden md:inline">jjjjjjjj</span>
                <br className="block md:hidden" />
                {badge.highlight}
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-lg capitalize">
              {heading}
            </h1>

            {/* Description */}
            <p className="text-white  lg:text-xl leading-relaxed drop-shadow-md max-w-3xl mx-auto">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
