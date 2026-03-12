import { CheckCircle, BookOpen, Globe, Users, Award, Zap, Heart, FileText } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: BookOpen,
      title: "Basic to IELTS",
      description: "Foundation English course leading to IELTS preparation.",
    },
    {
      icon: Globe,
      title: "IELTS",
      description: "Comprehensive IELTS training with mock tests and expert guidance.",
    },
    {
      icon: Users,
      title: "Spoken English",
      description: "Improve your spoken English with interactive classes.",
    },
    {
      icon: Award,
      title: "Smart Kids English",
      description: "Specialized English program for young learners.",
    },
    {
      icon: FileText,
      title: "MOI, SOP, Assistance",
      description: "Professional help with Motivation Letter and Statement of Purpose.",
    },
    {
      icon: Globe,
      title: "Japanese Language",
      description: "JLPT, N5, N4, and JFT A2 courses with certified instructors.",
    },
    {
      icon: Zap,
      title: "SSW, VISA, TITP",
      description: "Specialized visa and work permit assistance programs.",
    },
    {
      icon: Heart,
      title: "International Job Visa",
      description: "Guidance for securing international job opportunities.",
    },
    {
      icon: Award,
      title: "Scholarship Opportunities",
      description: "Access to exclusive scholarship programs worldwide.",
    },
    {
      icon: Users,
      title: "Admission Processing",
      description: "Complete university admission support and guidance.",
    },
    {
      icon: Globe,
      title: "Visa Guidance & Support",
      description: "Expert visa application and documentation assistance.",
    },
    {
      icon: Heart,
      title: "Bank Support",
      description: "Financial documentation and bank support services.",
    },
  ];

  return (
    <div className="bg-off-white">
      {/* Hero Section */}
      <section className="py-8 sm:py-10 md:py-12 bg-gradient-to-br from-light-golden to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 sm:mb-6">
              Our <span className="text-golden">Services</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray leading-relaxed">
              Comprehensive solutions for every step of your international education journey
            </p>
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br from-golden to-dark-golden rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">{service.title}</h3>
                  <p className="text-sm sm:text-base text-gray">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-8 sm:py-10 md:py-12 bg-light-golden">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-16 text-center">
            Service <span className="text-golden">Categories</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
            {/* Language Training */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4 sm:mb-6">Language Training</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">IELTS Preparation & Mock Tests</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Japanese Language (N5 to Advanced)</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Spoken English Programs</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Kids English Courses</span>
                </li>
              </ul>
            </div>

            {/* Admission & Visa */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4 sm:mb-6">Admission & Visa</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">University Admission Processing</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Visa Guidance & Documentation</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Bank Support & Financial Documents</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Scholarship Opportunities</span>
                </li>
              </ul>
            </div>

            {/* Document Preparation */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4 sm:mb-6">Document Preparation</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Motivation Letter (MOI)</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Statement of Purpose (SOP)</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Application Assistance</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Profile Review & Feedback</span>
                </li>
              </ul>
            </div>

            {/* Work & Career */}
            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden">
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4 sm:mb-6">Work & Career</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">International Job Visa Assistance</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">SSW & TITP Programs</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Career Counseling</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle size={24} className="text-golden flex-shrink-0" />
                  <span className="text-sm sm:text-base text-gray">Job Placement Support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-golden to-dark-golden text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
            Choose the service that fits your needs and begin your journey with us today.
          </p>
          <a
            href="https://forms.gle/c32cDmiLdKGFvjxE6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-bold rounded-lg hover:bg-opacity-90 transition-all text-sm sm:text-base"
          >
            Register Now
          </a>
        </div>
      </section>
    </div>
  );
}
