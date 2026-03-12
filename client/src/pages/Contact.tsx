import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { useSiteContent } from "@/contexts/SiteContentContext";

export default function Contact() {
  const { content } = useSiteContent();

  return (
    <div className="bg-off-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-light-golden to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
              {content.contact.heroTitle} <span className="text-golden">{content.contact.heroHighlight}</span>
            </h1>
            <p className="text-xl text-gray leading-relaxed">
              {content.contact.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Address */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-golden to-dark-golden rounded-lg flex items-center justify-center mx-auto mb-4">
                <MapPin size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Address</h3>
              <p className="text-gray text-sm">
                {content.contact.address}
              </p>
            </div>

            {/* Phone 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-golden to-dark-golden rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Phone</h3>
              <p className="text-gray text-sm">
                {content.contact.phones[0]}<br />
                {content.contact.phones[1]}
              </p>
            </div>

            {/* Email */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-golden to-dark-golden rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Email</h3>
              <p className="text-gray text-sm">
                <a href={`mailto:${content.contact.email}`} className="hover:text-golden transition-colors">
                  {content.contact.email}
                </a>
              </p>
            </div>

            {/* Website */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-golden to-dark-golden rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-black" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Website</h3>
              <p className="text-gray text-sm">
                <a href={content.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-golden transition-colors">
                  {content.contact.website.replace(/^https?:\/\//, "")}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-light-golden">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
              Send us a <span className="text-golden">Message</span>
            </h2>

            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-golden">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden focus:ring-2 focus:ring-golden focus:ring-opacity-20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden focus:ring-2 focus:ring-golden focus:ring-opacity-20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+880..."
                      className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden focus:ring-2 focus:ring-golden focus:ring-opacity-20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-black mb-2">Subject</label>
                    <select className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden focus:ring-2 focus:ring-golden focus:ring-opacity-20 transition-all">
                      <option>Select a subject</option>
                      <option>IELTS Inquiry</option>
                      <option>Japanese Language</option>
                      <option>Admission Support</option>
                      <option>Visa Assistance</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-black mb-2">Message</label>
                  <textarea
                    placeholder="Your message..."
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-light-golden rounded-lg focus:outline-none focus:border-golden focus:ring-2 focus:ring-golden focus:ring-opacity-20 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-golden to-dark-golden text-black font-bold rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
                >
                  Send Message
                </button>
              </form>

              <p className="text-center text-gray text-sm mt-6">
                Or register directly through our <a href={content.global.registerUrl} target="_blank" rel="noopener noreferrer" className="text-golden hover:underline font-semibold">online form</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Visit Our <span className="text-golden">Office</span>
          </h2>

          <div className="rounded-xl overflow-hidden shadow-lg h-96 border-4 border-golden">
            <iframe
              src={content.contact.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray mb-4">
              Located at {content.contact.address}
            </p>
            <a
              href={content.contact.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-gradient-to-r from-golden to-dark-golden text-black font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-golden to-dark-golden text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact us today or register online to begin your transformation with Study Hub BD.
          </p>
          <a
            href={content.global.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-black text-golden font-bold rounded-lg hover:bg-opacity-90 transition-all"
          >
            Register Now
          </a>
        </div>
      </section>
    </div>
  );
}
