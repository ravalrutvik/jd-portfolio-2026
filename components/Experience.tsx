const experiences = [
  {
    type: "School Teaching",
    institution: "Daxinamurti vidhyalaya",
    role: "Statistics Teacher",
    startYear: "2024",
    endYear: "Present",
    description: "Teaching  Statistics to high school students, developing curriculum, and conducting assessments.",
    achievements: [
      "Improved student pass rates by 25%",
      "Used interactive teaching methods to increase engagement",
      "Organized statistics competitions"
    ]
  },
  {
    type: "School Teaching",
    institution: "Shree Krishna Vidhyalaya",
    role: "Statistics Teacher",
    startYear: "2024",
    endYear: "Present",
    description: "Teaching Statistics with a focus on concept clarity, student engagement, and practical problem-solving techniques.",
    achievements: [
      "Increased student engagement through practical examples",
      "Provided personalized support to improve student performance",
      "Organized statistics-based classroom activities"
    ]
  },
  {
    type: "Private Tuition",
    institution: "Om Akshar education",
    role: "B.A. Tutor",
    startYear: "2021",
    endYear: "Present",
    description: "Providing personalized tutoring in Economics and other B.A. subjects, focusing on concept clarity, exam preparation, and academic improvement.",
    achievements: [
      "Conducted regular assessments to track student progress",
      "Achieved high student satisfaction through personalized teaching",
      "Guided students with effective exam preparation strategies"
    ]
  },
  {
    type: "Private Tuition",
    institution: "Brilliant Tuition",
    role: "B.A. Tutor",
    startYear: "2022",
    endYear: "Present",
    description: "Providing one-on-one and small group tutoring in Mathematics and Statistics, focusing on concept clarity and problem-solving skills.",
    achievements: [
      "Designed customized lesson plans based on individual student needs",
      "Monitored student progress through regular assessments and feedback",
      "Maintained flexible scheduling to accommodate student availability"
    ]
  },
  {
    type: "Home Batch",
    institution: "Personal Home Batch",
    role: "Mathematics & Statistics & B.A.",
    startYear: "2023",
    endYear: "Present",
    description: "Conducting home-based batch classes for B.A. students in Mathematics and Statistics, focusing on concept clarity, regular practice, and exam preparation.",
    achievements: [
      "Improved student performance through consistent practice and guidance",
      "Created structured study plans for batch learning",
      "Maintained high student engagement in small group sessions"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="bg-white">
      {/* Hero Section */}
      <div className="bg-linear-to-r from-primary/10 via-secondary/10 to-accent/10 py-10 mb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              Teaching Experience
            </h2>
            <p className="text-xl text-gray-700">
              5 years of dedicated teaching across schools and private tuition
            </p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] md:w-1 bg-linear-to-b from-primary via-secondary to-accent transform -translate-x-1/2 md:-translate-x-1/2"></div>

            {/* Timeline items */}
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start gap-6 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-5 md:left-1/2 w-4 h-4 md:w-6 md:h-6 bg-linear-to-r from-primary to-secondary rounded-full transform -translate-x-1/2 md:-translate-x-1/2 z-10 border-[3px] border-white shadow-xl"></div>

                  {/* Content card */}
                  <div
                    className={`w-full md:w-5/12 pl-8 md:pl-0 ${index % 2 === 0
                      ? "md:mr-auto md:pr-6"
                      : "md:ml-auto md:pl-4"
                      }`}
                  >
                    <div className="bg-white rounded-2xl shadow-lg p-4 hover:shadow-xl transition-shadow border border-gray-200">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-linear-to-r from-primary to-primary-dark text-white rounded-full text-sm font-semibold">
                          {exp.type}
                        </span>
                        <span className="text-sm text-gray-500">
                          {exp.startYear} - {exp.endYear}
                        </span>
                      </div>
                      <h3 className="text-2xl font-display font-bold mb-2 text-primary">
                        {exp.institution}
                      </h3>
                      <p className="text-lg text-secondary font-semibold mb-3">
                        {exp.role}
                      </p>
                      <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="py-16 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-display font-bold mb-8 text-center text-primary">Experience Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 text-center shadow-lg border-2 border-primary">
                <div className="text-5xl font-display font-bold text-primary mb-2">5+</div>
                <div className="text-gray-800 font-bold">Years Experience</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg border-2 border-secondary">
                <div className="text-5xl font-display font-bold text-secondary mb-2">500+</div>
                <div className="text-gray-800 font-bold">Students Taught</div>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-lg border-2 border-accent">
                <div className="text-5xl font-display font-bold text-accent mb-2">3</div>
                <div className="text-gray-700 font-semibold">Subjects</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

