// import Check from "@/components/icons/Check";

const education = [
  {
    degree: "Bachelor's Degree",
    field: "B.Ed (Bachelor of Education)",
    institution: "Gujarat University",
    year: "2024 - 2026",
    description: "Completed Bachelor of Education (B.Ed) degree with a focus on teaching methodologies, educational psychology, classroom management, and curriculum development."
  },
  {
    degree: "Bachelor's Degree",
    field: "B.Com (Bachelor of Commerce)",
    institution: "VNSGU University",
    year: "2021 - 2024",
    description: "Completed Bachelor of Commerce (B.Com) degree with a focus on accounting, finance, business management, and economics."
  },
  {
    degree: "Higher Secondary",
    field: "12th Grade",
    institution: "Gujarat Board",
    year: "2020-2021",
    description: "Completed higher secondary education with a strong foundation in Accountancy, Statistics, Economics and Organization of Commerce."
  }

];

export default function Education() {
  return (
    <section id="education" className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-6 md:py-10 mb-6 md:mb-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-2 md:mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent px-2">
              Education & Qualifications
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 px-2">
              Academic journey and educational achievements
            </p>
          </div>
        </div>
      </div>

      {/* Academic Journey Visualization */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto pb-12 md:pb-20">
          <div className="bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-12 shadow-2xl border-2 border-gray-300">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-display font-bold mb-6 md:mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent px-2">
              Academic Journey
            </h3>

            {/* Progress Steps */}
            <div className="relative">
              {/* Connection Line - Hidden on mobile, visible on tablet+ */}
              <div className="absolute left-4 sm:left-6 md:left-8 top-0 bottom-0 w-0.5 sm:w-1 bg-gradient-to-b from-primary via-secondary to-accent hidden sm:block"></div>

              <div className="space-y-6 sm:space-y-8">
                {education.map((edu, index) => (
                  <div key={index} className="relative flex items-start gap-3 sm:gap-4 md:gap-6">
                    {/* Step Number Circle */}
                    <div className="relative z-10 flex-shrink-0 w-8 h-8 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg border-2 sm:border-3 md:border-4 border-white">
                      <span className="text-lg sm:text-xl md:text-2xl font-bold text-white">{index + 1}</span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1 pt-0 sm:pt-1 md:pt-2 min-w-0">
                      <div className="bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 shadow-lg border-2 border-gray-300 hover:border-primary/30 hover:shadow-xl transition-all">
                        {/* Badge and Year - Stack on mobile, row on larger screens */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-2 mb-2 sm:mb-2">
                          <span className="px-2.5 sm:px-3 py-1 bg-gradient-to-r from-primary to-primary-dark text-white rounded-full text-xs sm:text-sm font-semibold w-fit">
                            {edu.degree}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-500">
                            {edu.year}
                          </span>
                        </div>
                        <h4 className="text-lg sm:text-xl md:text-2xl font-display font-bold mb-1 sm:mb-2 text-primary break-words">{edu.institution}</h4>
                        <p className="text-sm sm:text-base md:text-lg text-secondary font-semibold mb-2 sm:mb-3 break-words">{edu.field}</p>
                        <p className="text-sm sm:text-base text-gray-700 mb-3 sm:mb-4 leading-relaxed break-words">{edu.description}</p>

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

