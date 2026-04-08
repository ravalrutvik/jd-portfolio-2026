import Link from "next/link";
import Image from "next/image";
import BadgeCheck from "@/components/icons/BadgeCheck";
import ArrowRight from "@/components/icons/ArrowRight";
import Calendar from "@/components/icons/Calendar";

const subjects = ["Mathematics", "Statistics", "B.A."];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden bg-white">
      {/* Clean, Subtle Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft gradient orbs - very subtle */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/3 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Centered Content Layout */}
          <div className="flex flex-col items-center">
            {/* Image Section - Clean Design */}
            <div className="relative mb-10 animate-scale-in">
              <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 mx-auto">
                {/* Simple circular image with clean border */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gray-200 shadow-2xl">
                  <Image
                    src="/mypic.jpeg"
                    alt="Jaydeep Dangodara - JD SIR (Rajput)"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 224px, (max-width: 1024px) 288px, 320px"
                  />
                </div>
              </div>

              {/* Clean Experience Badge - User Friendly */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 z-20">
                <div className="bg-gradient-to-r from-primary to-secondary text-white px-2 py-2 rounded-full shadow-lg border-1 border-white">
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-5 h-5 flex-shrink-0" />
                    <span className="text-sm md:text-base font-semibold whitespace-nowrap">5 Years of Teaching Experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content - Clean and Readable */}
            <div className="text-center max-w-3xl animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 leading-tight text-gray-900">
                Jaydeep Dangodara
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-semibold mb-8 text-gray-700">
                JD SIR <span className="text-primary">(Rajput)</span>
              </h2>
              
              {/* Description - Clean Card */}
              <div className="bg-gray-50 rounded-2xl p-6 md:p-8 mb-10 shadow-sm border border-gray-200 mx-auto">
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  Dedicated teacher specializing in Mathematics, Statistics and B.A. subjects. 
                  Offering both school teaching and private tuition classes with personalized attention.
                </p>
              </div>

              {/* Subjects List - Clean Design */}
              <div className="mb-10">
                <p className="text-base font-semibold text-gray-600 mb-4 uppercase tracking-wide">Subjects Taught</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-5 py-2.5 bg-white rounded-lg shadow-md hover:shadow-lg transition-all text-sm font-semibold border border-gray-200 hover:border-primary text-gray-800 hover:text-primary"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Buttons - Clean and Professional */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="px-8 py-3.5 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-center flex items-center justify-center gap-2"
                >
                  Contact Me
                  <ArrowRight className="w-5 h-5" />
                </a>
                {/* <a
                  href="#events"
                  className="px-8 py-3.5 bg-white border-2 border-primary text-primary rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-center hover:bg-primary hover:text-white flex items-center justify-center gap-2"
                >
                  View Events
                  <Calendar className="w-5 h-5" />
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
