import { CheckCircle, Clock, Users, Award, BookOpen, Zap } from "lucide-react";
import { useSiteContent } from "@/contexts/SiteContentContext";

export default function Japanese() {
  const { content } = useSiteContent();

  return (
    <div className="bg-off-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-light-golden via-off-white to-white relative overflow-hidden py-12 md:py-0">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 right-20 w-72 h-72 bg-golden rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-dark-golden rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-4 sm:mb-6">
              <span className="text-golden font-bold text-xs sm:text-sm bg-light-golden px-3 sm:px-4 py-2 rounded-full">{content.japanese.heroBadge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 sm:mb-6 leading-tight">
              {content.japanese.heroTitle} <span className="text-golden">{content.japanese.heroHighlight}</span> Like Never Before
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray leading-relaxed mb-6 sm:mb-8">
              {content.japanese.heroDescription}
            </p>
            <a
              href={content.global.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-golden to-dark-golden text-white font-bold rounded-lg hover:shadow-xl transition-all transform hover:scale-105 text-sm sm:text-base"
            >
              Enroll Now
            </a>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-12 text-center">
            Course <span className="text-golden">Overview</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12">
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 text-center border-2 border-golden">
              <Clock size={32} className="text-golden mx-auto mb-4" />
              <p className="text-sm sm:text-base text-gray font-semibold">One month, 16 classes</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 text-center border-2 border-golden">
              <BookOpen size={32} className="text-golden mx-auto mb-4" />
              <p className="text-sm sm:text-base text-gray font-semibold">4 classes per week</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 text-center border-2 border-golden">
              <Users size={32} className="text-golden mx-auto mb-4" />
              <p className="text-sm sm:text-base text-gray font-semibold">Small batch sizes</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 text-center border-2 border-golden">
              <Award size={32} className="text-golden mx-auto mb-4" />
              <p className="text-sm sm:text-base text-gray font-semibold">Teacher's support</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-golden to-dark-golden text-black rounded-xl p-6 sm:p-8 text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">One Month Intensive Program</h3>
            <p className="text-sm sm:text-base md:text-lg mb-6">
              Our comprehensive Japanese curriculum is designed to build your skills progressively from basics to fluency.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-bold">16</p>
                <p className="text-xs sm:text-sm">Classes</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold">4</p>
                <p className="text-xs sm:text-sm">Per Week</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold">∞</p>
                <p className="text-xs sm:text-sm">Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Levels */}
      <section className="py-8 sm:py-10 md:py-12 bg-light-golden">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-12 text-center">
            Course <span className="text-golden">Levels</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-black">N5</h3>
                <span className="text-xs sm:text-sm text-golden font-semibold bg-light-golden px-3 py-1 rounded-full">4 weeks</span>
              </div>
              <p className="text-sm sm:text-base text-gray">Beginner level - Basic Japanese for everyday conversations</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-black">N4</h3>
                <span className="text-xs sm:text-sm text-golden font-semibold bg-light-golden px-3 py-1 rounded-full">4 weeks</span>
              </div>
              <p className="text-sm sm:text-base text-gray">Elementary level - Intermediate Japanese communication</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-black">JFT A2</h3>
                <span className="text-xs sm:text-sm text-golden font-semibold bg-light-golden px-3 py-1 rounded-full">4 weeks</span>
              </div>
              <p className="text-sm sm:text-base text-gray">Pre-intermediate level - Practical Japanese for work and travel</p>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-golden hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg sm:text-xl font-bold text-black">Advanced</h3>
                <span className="text-xs sm:text-sm text-golden font-semibold bg-light-golden px-3 py-1 rounded-full">6 weeks</span>
              </div>
              <p className="text-sm sm:text-base text-gray">Business and professional Japanese communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-8 sm:py-10 md:py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-12 text-center">
            What You'll <span className="text-golden">Learn</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Hiragana & Katakana</h3>
              <p className="text-sm sm:text-base text-gray">Master Japanese writing systems</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Kanji</h3>
              <p className="text-sm sm:text-base text-gray">Learn essential kanji characters</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Grammar</h3>
              <p className="text-sm sm:text-base text-gray">Comprehensive grammar structures and patterns</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Conversation</h3>
              <p className="text-sm sm:text-base text-gray">Real-world dialogue and speaking practice</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Listening</h3>
              <p className="text-sm sm:text-base text-gray">Comprehension of native speakers</p>
            </div>
            <div className="bg-light-golden rounded-xl p-6 sm:p-8 border-2 border-golden hover:border-dark-golden transition-colors">
              <h3 className="text-base sm:text-lg font-bold text-black mb-2 sm:mb-3">Cultural Context</h3>
              <p className="text-sm sm:text-base text-gray">Understanding Japanese culture and etiquette</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-8 sm:py-10 md:py-12 bg-light-golden">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-8 sm:mb-12 text-center">
            Why Choose Our <span className="text-golden">Japanese Program</span>?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Native Instructors</h3>
                <p className="text-sm sm:text-base text-gray">Learn from certified native Japanese speakers.</p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Structured Curriculum</h3>
                <p className="text-sm sm:text-base text-gray">Follow JLPT standards and international guidelines.</p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Interactive Classes</h3>
                <p className="text-sm sm:text-base text-gray">Engaging lessons with real-world applications.</p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Cultural Immersion</h3>
                <p className="text-sm sm:text-base text-gray">Learn language in cultural context.</p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Certificate Programs</h3>
                <p className="text-sm sm:text-base text-gray">Recognized certifications upon completion.</p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <CheckCircle size={28} className="text-golden flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black mb-1">Career Support</h3>
                <p className="text-sm sm:text-base text-gray">Guidance for Japanese job opportunities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-golden to-dark-golden text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
            Start Your Japanese Learning Journey Today
          </h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
            Join our next batch and become fluent in Japanese with expert guidance.
          </p>
          <a
            href={content.global.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-bold rounded-lg hover:bg-opacity-90 transition-all text-sm sm:text-base"
          >
            Enroll Now
          </a>
        </div>
      </section>
    </div>
  );
}
