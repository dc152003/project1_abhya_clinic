import { Phone, Mail, MapPin, Clock, Navigation } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+91 99902 18166',
      action: 'tel:+919990218166',
      actionText: 'Call Now',
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'tiwariarun0901@gmail.com',
      action: 'mailto:tiwariarun0901@gmail.com',
      actionText: 'Send Email',
    },
    {
      icon: MapPin,
      title: 'Address',
      details: 'G-53, Nyay Khand-1, Indirapuram, near Abhay Khand Police Chowki, Ghaziabad, Uttar Pradesh 201020',
      action: 'https://maps.app.goo.gl/XvQV8gph8ijpzzwp8',
      actionText: 'Get Directions',
    },
    {
      icon: Clock,
      title: 'Hours',
      details: 'Open Daily: 8:00 AM - 10:00 PM',
      action: null,
      actionText: null,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-teal-50 max-w-3xl mx-auto leading-relaxed">
            We're here to help. Reach out to us for appointments, inquiries, or any
            health-related questions.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Get In Touch</h2>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-white w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                        <item.icon size={24} className="text-teal-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-700 mb-3 leading-relaxed">{item.details}</p>
                        {item.action && item.actionText && (
                          <a
                            href={item.action}
                            target={item.title === 'Address' ? '_blank' : undefined}
                            rel={item.title === 'Address' ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
                          >
                            {item.actionText}
                            {item.title === 'Address' && <Navigation size={16} />}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-gray-50 p-6 rounded-2xl">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => onNavigate('appointment')}
                    className="flex-1 bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all text-center"
                  >
                    Book Appointment
                  </button>
                  <a
                    href="tel:+919990218166"
                    className="flex-1 bg-white border-2 border-teal-600 text-teal-600 px-6 py-3 rounded-lg font-semibold hover:bg-teal-50 transition-all text-center"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Find Us</h2>
              <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-[500px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.2842155449387!2d77.36766731508138!3d28.644458382420436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfaf4ec8c2c15%3A0x7d6f7b3a0eaf8a2e!2sAbhya%20Clinic!5e0!3m2!1sen!2sin!4v1639123456789!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Abhya Clinic Location"
                ></iframe>
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://maps.app.goo.gl/XvQV8gph8ijpzzwp8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
                >
                  <Navigation size={18} />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">
                Do I need to book an appointment in advance?
              </h3>
              <p className="text-gray-600">
                While walk-ins are welcome, we recommend booking an appointment to ensure
                minimal waiting time and guaranteed availability.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">
                Do you provide emergency services?
              </h3>
              <p className="text-gray-600">
                For medical emergencies, please call us immediately at +91 99902 18166. We
                provide urgent consultations and can arrange home visits if needed.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">
                What should I bring for my first visit?
              </h3>
              <p className="text-gray-600">
                Please bring any previous medical records, current medications, test
                reports, and a valid ID proof.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">
                Do you accept insurance?
              </h3>
              <p className="text-gray-600">
                Please contact us directly to discuss insurance coverage and payment
                options for your specific case.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-gray-900 mb-2">
                What areas do you cover for home visits?
              </h3>
              <p className="text-gray-600">
                We primarily serve Indirapuram, Ghaziabad, and surrounding areas. Please
                call us to confirm if your location is covered.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-xl mb-8 text-teal-50">
            Don't hesitate to reach out. We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919990218166"
              className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              Call Us Now
            </a>
            <a
              href="mailto:tiwariarun0901@gmail.com"
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-all"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
