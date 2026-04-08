import Image from "next/image";
import ArrowRightSimple from "@/components/icons/ArrowRightSimple";

const blogPosts = [
  {
    id: 1,
    title: "10 Effective Study Tips for Mathematics",
    excerpt: "Discover proven strategies to improve your mathematics performance and build confidence in problem-solving.",
    date: "2024-01-15",
    category: "Study Tips",
    image: "/mypic.jpeg",
    url: "https://www.google.com/search?q=10+Effective+Study+Tips+for+Mathematics",
  },
  {
    id: 2,
    title: "Understanding Statistics: A Beginner's Guide",
    excerpt: "Learn the fundamentals of statistics and how to approach statistical problems with confidence.",
    date: "2024-01-10",
    category: "Class Notes",
    image: "/mypic.jpeg",
    url: "https://www.google.com/search?q=Understanding+Statistics+Beginners+Guide",
  },
  {
    id: 3,
    title: "Exam Preparation Strategies That Work",
    excerpt: "Comprehensive guide to preparing for exams with effective time management and revision techniques.",
    date: "2024-01-05",
    category: "Exam Strategies",
    image: "/mypic.jpeg",
    url: "https://www.google.com/search?q=Exam+Preparation+Strategies",
  },
  {
    id: 4,
    title: "Economics Concepts Made Simple",
    excerpt: "Breaking down complex economics concepts into easy-to-understand explanations for students.",
    date: "2023-12-20",
    category: "Class Notes",
    image: "/mypic.jpeg",
    url: "https://www.google.com/search?q=Economics+Concepts+Made+Simple",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-10 mb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Blog
            </h2>
            <p className="text-xl text-gray-700">
              Study tips, class notes, and exam strategies to help you succeed
            </p>
          </div>
        </div>
      </div>

      {/* Blog Posts Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:scale-105 border-2 border-gray-300 hover:border-primary"
            >
              <a href={post.url} target="_blank" rel="noopener noreferrer">
                <div className="relative aspect-video">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-primary to-primary-dark text-white rounded-full text-xs font-semibold shadow-lg">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <time className="text-sm text-gray-500">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h3 className="text-xl font-display font-bold mt-2 mb-3 text-primary hover:text-primary-dark transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-700 text-sm line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="text-primary font-semibold text-sm flex items-center gap-2">
                    Read more
                    <ArrowRightSimple className="w-4 h-4" />
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
