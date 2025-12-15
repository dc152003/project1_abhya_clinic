import {
  Stethoscope,
  Syringe,
  Wind,
  Home,
  HeartPulse,
  Users,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Physician Consultations',
      description:
        'Comprehensive medical consultations for all your health concerns. Dr. Arun Kumar provides expert diagnosis and treatment for a wide range of medical conditions.',
      benefits: [
        'Thorough health assessments',
        'Personalized treatment plans',
        'Follow-up care and monitoring',
        'Preventive health guidance',
        'Chronic disease management',
      ],
    },
    {
      icon: HeartPulse,
      title: 'Pathology Services',
      description:
        'Complete range of pathology and diagnostic services available at our clinic. Quick and accurate test results to help in proper diagnosis and treatment planning.',
      benefits: [
        'Blood tests and analysis',
        'Urine and stool examinations',
        'Diabetes screening',
        'Thyroid function tests',
        'Complete health check-ups',
      ],
    },
    {
      icon: Syringe,
      title: 'Vaccination Services',
      description:
        'Stay protected with our comprehensive vaccination services. We offer vaccines for all age groups, from infants to adults, following the latest immunization guidelines.',
      benefits: [
        'Childhood immunizations',
        'Adult vaccinations',
        'Travel vaccines',
        'Flu shots and boosters',
        'COVID-19 vaccination',
      ],
    },
    {
      icon: Wind,
      title: 'Nebulizer Treatment',
      description:
        'Professional nebulization therapy for respiratory conditions. Effective treatment for asthma, bronchitis, COPD, and other breathing-related issues.',
      benefits: [
        'Asthma management',
        'Bronchitis treatment',
        'COPD care',
        'Respiratory infection relief',
        'Emergency breathing support',
      ],
    },
    {
      icon: Home,
      title: 'Home Visit Facility',
      description:
        'Quality medical care in the comfort of your home. Ideal for elderly patients, bedridden individuals, or those who cannot visit the clinic.',
      benefits: [
        'Doctor consultations at home',
        'Medical examinations',
        'Sample collection for tests',
        'Post-operative care',
        'Elderly patient care',
      ],
    },
    {
      icon: Users,
      title: 'Nursing Consultancy at Home',
      description:
        'Professional nursing care services at your doorstep. Our trained nurses provide skilled nursing care, wound dressing, injections, and health monitoring.',
      benefits: [
        'Wound care and dressing',
        'Injection administration',
        'IV therapy',
        'Catheterization',
        'Health monitoring and vitals',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-teal-50 max-w-3xl mx-auto leading-relaxed">
            Comprehensive healthcare solutions designed to meet all your medical needs
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="bg-gradient-to-br from-teal-100 to-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon size={40} className="text-teal-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <button
                    onClick={() => onNavigate('appointment')}
                    className="bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all inline-flex items-center gap-2"
                  >
                    Book This Service
                    <ArrowRight size={18} />
                  </button>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 rounded-2xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-6">
                      What We Offer
                    </h3>
                    <div className="space-y-4">
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle
                            size={24}
                            className="text-teal-600 flex-shrink-0 mt-0.5"
                          />
                          <span className="text-gray-700 leading-relaxed">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Don't See What You're Looking For?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We offer many more services and can address a wide variety of health concerns.
              Contact us to discuss your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('contact')}
                className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
              >
                Contact Us
              </button>
              <a
                href="tel:+919990218166"
                className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Service?</h2>
          <p className="text-xl mb-8 text-teal-50">
            Schedule an appointment and take the first step towards better health
          </p>
          <button
            onClick={() => onNavigate('appointment')}
            className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all inline-flex items-center gap-2"
          >
            Book Appointment Now
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
