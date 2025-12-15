import {
  Stethoscope,
  Syringe,
  Wind,
  Home,
  HeartPulse,
  Clock,
  Shield,
  Users,
  ArrowRight,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Physician',
      description: 'Expert medical consultations and treatment',
    },
    {
      icon: HeartPulse,
      title: 'Pathology',
      description: 'Complete diagnostic and pathology services',
    },
    {
      icon: Syringe,
      title: 'Vaccination',
      description: 'Safe and timely vaccination services',
    },
    {
      icon: Wind,
      title: 'Nebulizer Treatment',
      description: 'Respiratory care and nebulization therapy',
    },
    {
      icon: Home,
      title: 'Home Visits',
      description: 'Medical care in the comfort of your home',
    },
    {
      icon: Users,
      title: 'Nursing Care',
      description: 'Professional nursing consultancy at home',
    },
  ];

  const features = [
    {
      icon: Clock,
      title: 'Extended Hours',
      description: 'Open daily from 8 AM to 10 PM',
    },
    {
      icon: Shield,
      title: 'Quality Care',
      description: 'Experienced BAMS certified physician',
    },
    {
      icon: HeartPulse,
      title: 'Patient First',
      description: 'Compassionate and personalized treatment',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-teal-50 via-blue-50 to-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                Welcome to Abhya Clinic
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Your Health,
                <br />
                <span className="text-teal-600">Our Priority</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Experience comprehensive healthcare services with Dr. Arun Kumar, BAMS.
                From general consultations to specialized treatments, we're here for you
                every day of the week.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('appointment')}
                  className="bg-teal-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Book Appointment
                  <ArrowRight size={20} />
                </button>
                <a
                  href="tel:+919990218166"
                  className="bg-white text-teal-600 border-2 border-teal-600 px-8 py-4 rounded-lg font-semibold hover:bg-teal-50 transition-all flex items-center justify-center gap-2"
                >
                  Call Now
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 font-medium">Open Now</span>
                </div>
                <div className="text-gray-600">8:00 AM - 10:00 PM Daily</div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-500 rounded-3xl transform rotate-6"></div>
                <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
                  <div className="bg-gradient-to-br from-teal-100 to-blue-100 p-8 rounded-2xl">
                    <Stethoscope size={80} className="text-teal-600 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      Dr. Arun Kumar
                    </h3>
                    <p className="text-gray-700 font-medium mb-4">BAMS, General Physician</p>
                    <div className="bg-white p-4 rounded-xl">
                      <p className="text-sm text-gray-600 leading-relaxed">
                        Providing compassionate and expert medical care to the community with
                        years of experience in holistic healthcare.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive healthcare services tailored to your needs
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 rounded-2xl hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => onNavigate('services')}
              >
                <div className="bg-white w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                  <service.icon size={32} className="text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="text-teal-600 font-semibold hover:text-teal-700 flex items-center gap-2 mx-auto"
            >
              View All Services
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Abhya Clinic?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Excellence in healthcare with a personal touch
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-br from-teal-100 to-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon size={36} className="text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Take Care of Your Health?
          </h2>
          <p className="text-xl mb-8 text-teal-50">
            Book your appointment today and experience quality healthcare
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('appointment')}
              className="bg-white text-teal-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              Book Appointment
              <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-all flex items-center justify-center gap-2"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
