import { Award, Heart, Users, Target, CheckCircle, GraduationCap } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description:
        'We treat every patient with empathy, respect, and dignity, ensuring comfort throughout their healthcare journey.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description:
        'Committed to delivering the highest standards of medical care through continuous learning and improvement.',
    },
    {
      icon: Users,
      title: 'Patient-Centric',
      description:
        'Your health and wellbeing are at the center of everything we do. We listen, understand, and care.',
    },
    {
      icon: Target,
      title: 'Holistic Approach',
      description:
        'Combining traditional BAMS wisdom with modern medical practices for comprehensive healthcare solutions.',
    },
  ];

  const highlights = [
    'BAMS Certified General Physician',
    'Years of Medical Experience',
    'Comprehensive Healthcare Services',
    'Home Visit Facility',
    'Extended Operating Hours',
    'Patient-Focused Treatment',
  ];

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-teal-600 to-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Abhya Clinic</h1>
          <p className="text-xl text-teal-50 max-w-3xl mx-auto leading-relaxed">
            Dedicated to providing exceptional healthcare services with compassion,
            expertise, and a commitment to your wellbeing
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our Story & Mission
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Abhya Clinic was founded with a simple yet powerful vision: to make quality
                  healthcare accessible, affordable, and compassionate for everyone in our
                  community. Located in the heart of Indirapuram, Ghaziabad, we serve as a
                  trusted healthcare partner for families across the region.
                </p>
                <p>
                  Under the expert guidance of Dr. Arun Kumar, BAMS, our clinic combines the
                  ancient wisdom of Ayurvedic medicine with modern medical practices to
                  provide holistic and effective healthcare solutions. We believe that true
                  healing comes from treating not just the symptoms, but understanding and
                  addressing the root causes of health concerns.
                </p>
                <p>
                  Our mission is simple: to be your trusted healthcare partner, providing
                  comprehensive medical services with dedication, integrity, and a genuine
                  commitment to your health and happiness. We're not just treating patients;
                  we're caring for families and building a healthier community.
                </p>
              </div>
              <button
                onClick={() => onNavigate('appointment')}
                className="mt-8 bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-all"
              >
                Book an Appointment
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us</h3>
                <div className="space-y-3">
                  {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle size={24} className="text-teal-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Doctor
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experienced, caring, and committed to your health
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-5 gap-8">
                <div className="md:col-span-2 bg-gradient-to-br from-teal-600 to-blue-600 p-8 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-40 h-40 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                      <GraduationCap size={80} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Dr. Arun Kumar</h3>
                    <p className="text-teal-100">BAMS</p>
                  </div>
                </div>

                <div className="md:col-span-3 p-8">
                  <div className="mb-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-3">
                      General Physician
                    </h4>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      Dr. Arun Kumar is a highly qualified BAMS (Bachelor of Ayurvedic
                      Medicine and Surgery) practitioner with extensive experience in
                      general medicine and holistic healthcare. His approach combines
                      traditional Ayurvedic principles with modern medical knowledge to
                      provide comprehensive and effective treatment.
                    </p>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-bold text-gray-900 mb-4">Specializations</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-gray-700">General Medicine & Consultations</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-gray-700">Preventive Healthcare</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-gray-700">Holistic Treatment Approach</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-gray-700">Chronic Disease Management</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600 italic">
                      "My goal is to provide personalized, compassionate care to every
                      patient, treating them not just as cases, but as individuals with
                      unique health needs and concerns."
                    </p>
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
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl text-center hover:shadow-lg transition-shadow"
              >
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  <value.icon size={32} className="text-teal-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Quality Healthcare?</h2>
          <p className="text-xl mb-8 text-teal-50">
            Schedule your consultation with Dr. Arun Kumar today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('appointment')}
              className="bg-white text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              Book Appointment
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-600 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
