import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { events } from "@/data/events";
import ArrowBack from "@/components/icons/ArrowBack";
import Building from "@/components/icons/Building";
import Calendar from "@/components/icons/Calendar";

export const metadata: Metadata = {
  title: "Events - JD SIR (Rajput) | Workshops, Seminars, and Educational Events",
  description: "View all workshops, seminars, and educational events conducted by JD SIR (Rajput). Mathematics, Statistics, Economics, and B.A. events.",
  openGraph: {
    title: "Events - JD SIR (Rajput)",
    description: "Workshops, seminars, and educational events conducted by JD SIR (Rajput).",
  },
};

export default function EventsPage() {
  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      {/* Back Button */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/#events"
          className="inline-flex items-center gap-2 text-gray-700 hover:text-primary transition-colors font-semibold group"
        >
          <ArrowBack className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-10 mb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              All Events
            </h1>
            <p className="text-xl text-gray-700">
              Workshops, seminars, and educational events
            </p>
          </div>
        </div>
      </div>

      {/* Events Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-primary/20 hover:border-primary/50"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.eventName}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm ${
                      event.type === "school"
                        ? "bg-gradient-to-r from-secondary to-secondary-dark text-white"
                        : "bg-gradient-to-r from-accent to-accent-light text-white"
                    }`}
                  >
                    {event.type === "school" ? "🏫 School" : "📖 Tuition"}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-display font-bold mb-3 text-primary group-hover:text-secondary transition-colors">
                  {event.eventName}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Building className="w-4 h-4" />
                  <span className="font-medium">{event.schoolName}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                  <Calendar className="w-4 h-4 text-primary" />
                  <time className="font-medium">
                    {new Date(event.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

