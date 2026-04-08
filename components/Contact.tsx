import Phone from "@/components/icons/Phone";
import Email from "@/components/icons/Email";
import WhatsApp from "@/components/icons/WhatsApp";

const whatsappMessage = encodeURIComponent("Hello JD SIR (Rajput),\n\nI am interested in classes. Please provide more details.\n\nThank you!");

export default function Contact() {

  return (
    <section id="contact" className="bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-secondary/3 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 py-12 mb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Contact Me
            </h2>
            <p className="text-lg md:text-xl text-gray-700">
              Get in touch for classes, inquiries, or consultations
            </p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              {/* Phone Card */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-gray-200 hover:border-primary/30 hover:shadow-2xl transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 text-gray-800">Phone</h4>
                    <a 
                      href="tel:+918155099574" 
                      className="text-primary hover:text-primary-dark font-semibold text-base block mb-3 transition-colors"
                    >
                      +91 8155099574
                    </a>
                    <a
                      href="tel:+918155099574"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-2xl p-4 shadow-xl border-2 border-gray-200 hover:border-secondary/30 hover:shadow-2xl transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-secondary to-secondary-dark rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Email className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 text-gray-800">Email</h4>
                    <a 
                      href="mailto:jaydeepdangodara28@gmail.com" 
                      className="text-primary hover:text-primary-dark font-semibold text-base block mb-3 transition-colors break-all"
                    >
                      jaydeepdangodara28@gmail.com
                    </a>
                    <a
                      href="mailto:jaydeepdangodara28@gmail.com"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-secondary to-primary text-white rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                    >
                      <Email className="w-4 h-4 mr-2" />
                      Send Email
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-gray-200 hover:border-green-500/30 hover:shadow-2xl transition-all group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <WhatsApp className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2 text-gray-800">WhatsApp</h4>
                    <p className="text-gray-600 text-sm mb-3">Quick message via WhatsApp</p>
                    <a
                      href={`https://wa.me/918155099574?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition-all"
                    >
                      <WhatsApp className="w-4 h-4 mr-2" />
                      Message Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-gray-300">
                <div className="mb-8">
                  <h3 className="text-3xl md:text-4xl font-display font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Send a Message
                  </h3>
                  <p className="text-gray-600">
                    Fill out the form below and I'll get back to you as soon as possible.
                  </p>
                </div>
                
                <form className="space-y-6" action="https://formspree.io/f/xgvezwgg"
                    method="POST">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold mb-2 text-gray-800">
                        Full Name <span className="text-primary">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-primary focus:bg-white transition-all font-medium text-gray-800 placeholder-gray-400"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold mb-2 text-gray-800">
                        Phone Number <span className="text-primary">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-primary focus:bg-white transition-all font-medium text-gray-800 placeholder-gray-400"
                        placeholder="+91 1234567890"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-bold mb-2 text-gray-800">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-primary focus:bg-white transition-all font-medium text-gray-800 placeholder-gray-400"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold mb-2 text-gray-800">
                      Message <span className="text-primary">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      className="w-full px-4 py-3.5 rounded-xl border-2 border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-primary focus:bg-white transition-all resize-none font-medium text-gray-800 placeholder-gray-400"
                      placeholder="Tell me about your inquiry or what you'd like to know..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

