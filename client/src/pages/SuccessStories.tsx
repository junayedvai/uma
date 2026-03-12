import { Award, Globe, Users } from "lucide-react";

export default function SuccessStories() {
  const stories = [
    {
      name: "Apurbo Bhattacharjee",
      university: "Learn Key Institute",
      country: "Malta",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      quote: "Study Hub BD helped me achieve my dream of studying abroad. Their guidance was invaluable!",
    },
    {
      name: "Lotifur Rahman",
      university: "Learn Key Institute",
      country: "Malta",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      quote: "The IELTS training was comprehensive and the visa support was seamless. Highly recommended!",
    },
    {
      name: "Md. Farhad Hossain",
      university: "Masha University",
      country: "Malaysia",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      quote: "From admission to visa, Study Hub BD handled everything professionally. I'm grateful!",
    },
    {
      name: "Nazmul Hossen",
      university: "Cheboksary Medical University",
      country: "Russia",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      quote: "The team's expertise in medical university admissions was exceptional. Thank you!",
    },
    {
      name: "Foridul Islam",
      university: "Cheboksary Medical University",
      country: "Russia",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      quote: "Best decision to choose Study Hub BD. They made my journey smooth and stress-free.",
    },
    {
      name: "Musfiqur Khan Siam",
      university: "Cheboksary Medical University",
      country: "Russia",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      quote: "Excellent support throughout the entire process. Highly professional team!",
    },
  ];

  const stats = [
    { icon: Users, number: "500+", label: "Students Placed" },
    { icon: Globe, number: "10+", label: "Countries" },
    { icon: Award, number: "50+", label: "Universities" },
  ];

  return (
    <div className="bg-off-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-light-golden to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Success <span className="text-golden">Stories</span>
            </h1>
            <p className="text-xl text-gray leading-relaxed">
              Meet the students who achieved their dreams with Study Hub BD's expert guidance and support
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-golden to-dark-golden rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={40} className="text-black" />
                  </div>
                  <p className="text-4xl font-bold text-golden mb-2">{stat.number}</p>
                  <p className="text-gray text-lg">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-light-golden">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Our <span className="text-golden">Success Stories</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border-2 border-golden"
              >
                {/* Image */}
                <div className="h-64 bg-gradient-to-br from-golden to-dark-golden flex items-center justify-center overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-black mb-2">{story.name}</h3>
                  <div className="mb-4">
                    <p className="text-sm text-gray mb-1">
                      <span className="font-semibold">University:</span> {story.university}
                    </p>
                    <p className="text-sm text-golden font-semibold">
                      <span className="text-gray">Country:</span> {story.country}
                    </p>
                  </div>
                  <div className="border-t-2 border-light-golden pt-4">
                    <p className="text-gray italic">"{story.quote}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            What Our Students <span className="text-golden">Say</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-light-golden rounded-xl p-8 border-l-4 border-golden">
              <p className="text-gray mb-4 italic">
                "Study Hub BD transformed my study abroad journey. The team's professionalism and dedication were outstanding. I couldn't have done it without them!"
              </p>
              <p className="font-bold text-black">- Student from Tangail</p>
            </div>

            <div className="bg-light-golden rounded-xl p-8 border-l-4 border-golden">
              <p className="text-gray mb-4 italic">
                "The IELTS training was exactly what I needed. The mock tests helped me understand the exam format perfectly. Highly recommended!"
              </p>
              <p className="font-bold text-black">- IELTS Student</p>
            </div>

            <div className="bg-light-golden rounded-xl p-8 border-l-4 border-golden">
              <p className="text-gray mb-4 italic">
                "Japanese language classes were engaging and effective. The teachers made learning fun and practical. I'm now working in Japan!"
              </p>
              <p className="font-bold text-black">- Japanese Language Student</p>
            </div>

            <div className="bg-light-golden rounded-xl p-8 border-l-4 border-golden">
              <p className="text-gray mb-4 italic">
                "From visa documentation to bank support, every step was handled with care and expertise. Study Hub BD is the best!"
              </p>
              <p className="font-bold text-black">- Visa Applicant</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-golden to-dark-golden text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Be Part of Our Success Stories
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of students who have achieved their dreams. Your success story starts here!
          </p>
          <a
            href="https://forms.gle/c32cDmiLdKGFvjxE6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-black text-golden font-bold rounded-lg hover:bg-opacity-90 transition-all"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </div>
  );
}
