import Phone from "@/components/icons/Phone";
import WhatsApp from "@/components/icons/WhatsApp";
import Instagram from "@/components/icons/Instagram";
import EmailIcon from "@/components/icons/EmailIcon";

const whatsappMessage = encodeURIComponent("Hello JD SIR (Rajput),\n\nI am interested in Home Batch classes for Mathematics/Statistics/Economics/B.A. Please provide more details about:\n- Class schedule\n- Fees structure\n- Teaching methodology\n\nThank you!");

const socialLinks = [
  { 
    name: "WhatsApp", 
    href: `https://wa.me/918155099574?text=${whatsappMessage}`, 
    Icon: WhatsApp
  },
  { 
    name: "Instagram", 
    href: "https://instagram.com/jd_rajput28?utm_medium=copy_link",
    Icon: Instagram
  },
  { 
    name: "Email", 
    href: "mailto:jaydeepdangodara28@gmail.com", 
    Icon: EmailIcon
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t-2 border-gray-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="flex flex-col gap-6">
          {/* Home Batch Enquiry & Social Links */}
          <div className="flex flex-row items-center justify-between gap-4">
            <a
              href="tel:+918155099574"
              className="inline-flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all text-sm md:text-base whitespace-nowrap"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Home Batch Enquiry</span>
              <span className="sm:hidden">Enquiry</span>
            </a>
            
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 md:w-8 md:h-8 rounded-lg bg-gray-200 border border-gray-300 hover:bg-gradient-to-r hover:from-primary hover:to-secondary text-gray-700 hover:text-white transition-all flex items-center justify-center shadow-sm"
                  aria-label={social.name}
                >
                  <social.Icon className="w-4 h-4 md:w-4 md:h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright & Credit */}
          <div className="flex flex-row items-center justify-between gap-3 text-xs sm:text-sm border-t-2 border-gray-300 pt-5">
            <p className="text-center sm:text-left text-gray-900 font-semibold">
              &copy; {currentYear} JD SIR (Rajput) - Excellence in Education & Teaching
            </p>
            <p className="text-center sm:text-right text-gray-900">
              Built by{" "}
              <a
                href="https://rutvik-raval.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hover:opacity-90 transition-opacity"
              >
                Raval Rutvik
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

