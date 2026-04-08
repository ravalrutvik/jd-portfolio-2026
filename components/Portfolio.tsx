"use client";

import { useState } from "react";
import Image from "next/image";
import ImageModal from "./ImageModal";

const portfolioItems = [
  {
    id: 1,
    title: "Advanced Mathematics Workshop",
    type: "Workshop",
    image: "/mypic.jpeg",
    description: "Comprehensive workshop covering advanced calculus and algebra concepts for high school students.",
  },
  {
    id: 2,
    title: "Statistics Project Guide",
    type: "Class Project",
    image: "/mypic.jpeg",
    description: "Guided students through statistical analysis projects using real-world data sets.",
  },
  {
    id: 3,
    title: "Economics Lesson Plan Series",
    type: "Lesson Plan",
    image: "/mypic.jpeg",
    description: "Developed a series of interactive lesson plans covering micro and macro economics.",
  },
  {
    id: 4,
    title: "B.A. Curriculum Development",
    type: "Class Project",
    image: "/mypic.jpeg",
    description: "Created comprehensive curriculum materials for B.A. students covering multiple subjects.",
  },
  {
    id: 5,
    title: "Mathematics Competition Preparation",
    type: "Workshop",
    image: "/mypic.jpeg",
    description: "Prepared students for regional mathematics competitions with specialized training sessions.",
  },
  {
    id: 6,
    title: "Statistics Data Analysis Project",
    type: "Class Project",
    image: "/mypic.jpeg",
    description: "Student-led data analysis project with guidance on statistical methods and interpretation.",
  },
];

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<typeof portfolioItems[0] | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const filters = ["All", "Workshop", "Class Project", "Lesson Plan"];
  const filteredItems =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.type === filter);

  return (
    <>
      <section id="portfolio" className="py-20 bg-white">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-10 mb-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Portfolio
              </h2>
              <p className="text-xl text-gray-700">
                Showcasing teaching projects, workshops, and educational initiatives
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {filters.map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-6 py-2.5 rounded-lg font-semibold transition-all ${
                  filter === filterOption
                    ? "bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-50 border-2 border-primary/20 hover:border-primary/40"
                }`}
              >
                {filterOption}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:scale-105 cursor-pointer border-2 border-primary/10 hover:border-primary/30"
                onClick={() => setSelectedItem(item)}
              >
                <div className="relative aspect-video">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary to-primary-dark text-white rounded-full text-xs font-semibold shadow-lg">
                      {item.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold mb-2 text-primary">{item.title}</h3>
                  <p className="text-gray-700 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedItem && (
        <ImageModal
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          imageSrc={selectedItem.image}
          imageAlt={selectedItem.title}
          title={selectedItem.title}
          description={selectedItem.description}
        />
      )}
    </>
  );
}

