import Image from "next/image";
import Check from "@/components/icons/Check";

const skills = [
  "Mathematics Teaching",
  "Statistics & Data Analysis",
  "Economics Education",
  "B.A. Curriculum",
  "Student Assessment",
  "Lesson Planning",
  "Individual Tutoring",
  "Group Teaching",
];

const badges = [
  { label: "5 Year Experience", icon: "⭐", color: "bg-gradient-to-r from-primary to-primary-dark" },
  { label: "School Teacher", icon: "🏫", color: "bg-gradient-to-r from-secondary to-secondary-dark" },
  { label: "Tution Teacher", icon: "🏫", color: "bg-gradient-to-r from-secondary to-secondary-dark" },
  { label: "Private Tuition", icon: "📖", color: "bg-gradient-to-r from-accent to-accent-light" },
];

const philosophyPoints = [
  "Create personalized learning experiences that cater to individual strengths and challenges",
  "Foster critical thinking and problem-solving skills through practical examples",
  "Build confidence through positive reinforcement and constructive feedback",
  "Maintain open communication with students and parents to ensure continuous progress",
  "Stay updated with the latest educational trends and curriculum changes",
];

export default function About() {
  return (
    <section id="about" className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-10 mb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About JD SIR
            </h2>
            <p className="text-xl text-gray-700">
              Dedicated educator with a passion for teaching and student success
            </p>
          </div>
        </div>
      </div>

      {/* Biography Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image Section */}
              <div className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-8 lg:p-12 flex items-center justify-center">
                <div className="relative w-full max-w-md aspect-square">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl transform rotate-6"></div>
                  <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                    <Image
                      src="/mypic.jpeg"
                      alt="Jaydeep Dangodara"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <h3 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Jaydeep Dangodara
                  </h3>
                  <p className="text-xl text-gray-600 font-semibold">JD SIR <span className="text-accent">(Rajput)</span></p>
                </div>
                
                <div className="space-y-4 mb-6">
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    With over <span className="font-semibold text-primary">5 years</span> of dedicated teaching experience, I have been committed to helping students 
                    excel in Mathematics, Statistics and B.A. subjects. My journey as an educator spans 
                    both formal school settings and private tuition classes, allowing me to adapt my teaching methods 
                    to diverse learning environments.
                  </p>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    I believe in creating an <span className="font-semibold text-secondary">inclusive and supportive</span> learning atmosphere where every student can 
                    thrive. My approach combines traditional teaching methods with modern pedagogical techniques to 
                    ensure comprehensive understanding and long-term retention of concepts.
                  </p>
                  <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                    As JD SIR (Rajput), I take pride in my heritage and bring the same <span className="font-semibold text-accent">dedication and discipline</span>{" "}
                    to my teaching practice. My goal is not just to teach subjects, but to inspire a love for 
                    learning and critical thinking in all my students.
                  </p>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-3 mt-6">
                  {badges.map((badge) => (
                    <span
                      key={badge.label}
                      className={`${badge.color} text-white px-4 py-2 rounded-full font-semibold shadow-lg text-sm flex items-center gap-2`}
                    >
                      <span>{badge.icon}</span>
                      {badge.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Teaching Philosophy */}
      <div className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Teaching Philosophy
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                My teaching philosophy is centered on the belief that every student has unique learning needs and potential.
              </p>
            </div>
            
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-gray-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {philosophyPoints.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start p-4 rounded-xl bg-white hover:bg-gray-50 transition-all border-2 border-gray-300 hover:border-foreground"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground flex items-center justify-center mr-4 mt-1">
                      <Check className="w-4 h-4 text-background" />
                    </div>
                    <p className="text-gray-700 leading-relaxed font-medium">{point}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills & Expertise */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Skills & Expertise
              </h3>
              <p className="text-lg text-gray-600">
                Comprehensive expertise across multiple subjects and teaching methodologies
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="group relative bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-300 hover:border-primary overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <p className="font-semibold text-gray-800 text-sm md:text-base text-center">{skill}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

