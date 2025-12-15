import { Phone, Mail, MapPin, Clock } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNavClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg mr-3">
                A
              </div>
              <div>
                <h3 className="text-white text-xl font-bold">Abhya Clinic</h3>
                <p className="text-xs text-gray-400">Your Health, Our Priority</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Providing quality healthcare services with compassion and expertise.
              Your trusted partner in health and wellness.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('services')}
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('appointment')}
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  Book Appointment
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <a
                  href="tel:+919990218166"
                  className="text-sm hover:text-teal-400 transition-colors"
                >
                  +91 99902 18166
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <a
                  href="mailto:tiwariarun0901@gmail.com"
                  className="text-sm hover:text-teal-400 transition-colors break-all"
                >
                  tiwariarun0901@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-400 mt-1 flex-shrink-0" />
                <span className="text-sm">
                  G-53, Nyay Khand-1, Indirapuram, Ghaziabad, UP 201020
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Clinic Hours</h4>
            <div className="flex items-start gap-3">
              <Clock size={18} className="text-teal-400 mt-1 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium text-white mb-1">Open Daily</p>
                <p>8:00 AM - 10:00 PM</p>
                <p className="text-teal-400 mt-2">All Days of the Week</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Abhya Clinic. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Dr. Arun Kumar, BAMS - General Physician
          </p>
        </div>
      </div>
    </footer>
  );
}
