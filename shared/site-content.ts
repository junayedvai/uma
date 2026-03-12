export type NavItem = {
  label: string;
  href: string;
};

export type Story = {
  name: string;
  university: string;
  country: string;
  image: string;
  quote?: string;
};

export type SiteContent = {
  global: {
    siteName: string;
    tagline: string;
    registerUrl: string;
    logoUrl: string;
  };
  header: {
    navItems: NavItem[];
    ctaText: string;
  };
  footer: {
    companyDescription: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      linkedin: string;
      youtube: string;
    };
    contact: {
      address: string;
      phones: string[];
      email: string;
    };
    copyright: string;
    policyLinks: {
      privacy: string;
      terms: string;
    };
  };
  home: {
    hero: {
      badge: string;
      title: string;
      highlighted: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      rightTitle: string;
      rightSubtitle: string;
    };
    stats: Array<{ value: string; label: string }>;
    services: Array<{ title: string; description: string; link: string }>;
    destinations: Array<{ name: string; flag: string; desc: string }>;
    stories: Story[];
    cta: {
      title: string;
      description: string;
      buttonText: string;
    };
  };
  about: {
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
  };
  services: {
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
    cards: Array<{ title: string; description: string }>;
  };
  ielts: {
    heroBadge: string;
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
  };
  japanese: {
    heroBadge: string;
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
  };
  destinations: {
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
    countries: Array<{
      name: string;
      flag: string;
      shortDescription: string;
      fullDescription: string;
      highlights: string[];
    }>;
  };
  successStories: {
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
    stories: Story[];
  };
  contact: {
    heroTitle: string;
    heroHighlight: string;
    heroDescription: string;
    address: string;
    phones: string[];
    email: string;
    website: string;
    mapEmbedUrl: string;
    mapDirectionsUrl: string;
  };
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  global: {
    siteName: "Study Hub BD",
    tagline: "Your Dream, Our Mission",
    registerUrl: "https://forms.gle/c32cDmiLdKGFvjxE6",
    logoUrl: "/images/logo.png",
  },
  header: {
    navItems: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "IELTS", href: "/ielts" },
      { label: "Japanese", href: "/japanese" },
      { label: "Destinations", href: "/destinations" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Contact", href: "/contact" },
    ],
    ctaText: "Register Now",
  },
  footer: {
    companyDescription: "Your trusted partner for international education and language learning.",
    socialLinks: {
      facebook: "#",
      instagram: "#",
      linkedin: "#",
      youtube: "#",
    },
    contact: {
      address: "GIIT Building, Mymensingh Road, Kumudini College Gate, Tangail",
      phones: ["01623-935872", "01613-160021"],
      email: "studyhubbd2023@gmail.com",
    },
    copyright: "© 2024 Study Hub BD. All rights reserved.",
    policyLinks: {
      privacy: "#",
      terms: "#",
    },
  },
  home: {
    hero: {
      badge: "Welcome to Study Hub BD",
      title: "Your Gateway to",
      highlighted: "Global Education",
      description:
        "Unlock your potential with expert guidance in IELTS training, Japanese language learning, and international university admissions. We've helped hundreds of students achieve their dreams.",
      primaryCta: "Get Started",
      secondaryCta: "Learn More",
      rightTitle: "Study Abroad",
      rightSubtitle: "Made Simple & Accessible",
    },
    stats: [
      { value: "500+", label: "Students Placed" },
      { value: "50+", label: "Universities" },
      { value: "10+", label: "Countries" },
    ],
    services: [
      { title: "IELTS Training", description: "Comprehensive IELTS preparation with expert instructors and mock tests.", link: "/ielts" },
      { title: "Japanese Language", description: "Master Japanese from N5 to advanced levels with certified teachers.", link: "/japanese" },
      { title: "Admission Processing", description: "Expert guidance through the entire university admission process.", link: "/services" },
      { title: "Visa Guidance", description: "Complete visa support and documentation assistance.", link: "/services" },
      { title: "Scholarship Opportunities", description: "Access to exclusive scholarship programs worldwide.", link: "/services" },
      { title: "Bank Support", description: "Financial assistance and bank documentation support.", link: "/services" },
    ],
    destinations: [
      { name: "Australia", flag: "🇦🇺", desc: "World-class universities" },
      { name: "Canada", flag: "🇨🇦", desc: "Affordable & welcoming" },
      { name: "Italy", flag: "🇮🇹", desc: "Rich culture & history" },
      { name: "Malta", flag: "🇲🇹", desc: "Mediterranean gateway" },
      { name: "South Korea", flag: "🇰🇷", desc: "Tech innovation hub" },
    ],
    stories: [
      {
        name: "Apurbo Bhattacharjee",
        university: "Learn Key Institute",
        country: "Malta",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      },
      {
        name: "Lotifur Rahman",
        university: "Learn Key Institute",
        country: "Malta",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      },
      {
        name: "Md. Farhad Hossain",
        university: "Masha University",
        country: "Malaysia",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      },
      {
        name: "Nazmul Hossen",
        university: "Cheboksary Medical University",
        country: "Russia",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      },
    ],
    cta: {
      title: "Ready to Start Your Journey?",
      description: "Join hundreds of successful students who have transformed their futures with Study Hub BD",
      buttonText: "Register Now",
    },
  },
  about: {
    heroTitle: "About",
    heroHighlight: "Study Hub BD",
    heroDescription:
      "We are a dedicated education consultancy committed to transforming dreams into reality through expert guidance, comprehensive support, and unwavering commitment to student success.",
  },
  services: {
    heroTitle: "Our",
    heroHighlight: "Services",
    heroDescription: "Comprehensive solutions for every step of your international education journey",
    cards: [
      { title: "Basic to IELTS", description: "Foundation English course leading to IELTS preparation." },
      { title: "IELTS", description: "Comprehensive IELTS training with mock tests and expert guidance." },
      { title: "Spoken English", description: "Improve your spoken English with interactive classes." },
      { title: "Smart Kids English", description: "Specialized English program for young learners." },
      { title: "MOI, SOP, Assistance", description: "Professional help with Motivation Letter and Statement of Purpose." },
      { title: "Japanese Language", description: "JLPT, N5, N4, and JFT A2 courses with certified instructors." },
      { title: "SSW, VISA, TITP", description: "Specialized visa and work permit assistance programs." },
      { title: "International Job Visa", description: "Guidance for securing international job opportunities." },
      { title: "Scholarship Opportunities", description: "Access to exclusive scholarship programs worldwide." },
      { title: "Admission Processing", description: "Complete university admission support and guidance." },
      { title: "Visa Guidance & Support", description: "Expert visa application and documentation assistance." },
      { title: "Bank Support", description: "Financial documentation and bank support services." },
    ],
  },
  ielts: {
    heroBadge: "Language Training",
    heroTitle: "Master",
    heroHighlight: "IELTS",
    heroDescription:
      "Comprehensive IELTS preparation designed to help you achieve your target score and unlock global opportunities.",
  },
  japanese: {
    heroBadge: "Language Training",
    heroTitle: "Learn",
    heroHighlight: "Japanese",
    heroDescription:
      "Master Japanese from N5 to advanced levels with our certified instructors and comprehensive curriculum.",
  },
  destinations: {
    heroTitle: "Study",
    heroHighlight: "Destinations",
    heroDescription: "Explore 10 countries where Study Hub BD helps students achieve their dreams",
    countries: [
      {
        name: "Australia",
        flag: "🇦🇺",
        shortDescription: "World-class universities with excellent career opportunities",
        fullDescription:
          "Australia offers a vibrant study environment with top-ranked universities, diverse culture, and excellent post-study work opportunities. Known for innovative education and high quality of life.",
        highlights: ["Quality Education", "Post-Study Work Visa", "Diverse Culture"],
      },
      {
        name: "Canada",
        flag: "🇨🇦",
        shortDescription: "Affordable education with strong immigration pathways",
        fullDescription:
          "Canada is a top destination for international students with affordable tuition, excellent universities, and clear pathways to permanent residency. Safe, multicultural, and welcoming.",
        highlights: ["Affordable Tuition", "PR Pathways", "Safe & Welcoming"],
      },
      {
        name: "Italy",
        flag: "🇮🇹",
        shortDescription: "Rich culture and history with affordable education",
        fullDescription:
          "Italy combines world-class education with rich cultural heritage. Experience Renaissance art, history, and cuisine while studying at prestigious universities.",
        highlights: ["Cultural Heritage", "Affordable Programs", "Historic Cities"],
      },
      {
        name: "Malta",
        flag: "🇲🇹",
        shortDescription: "Gateway to Europe with quality education",
        fullDescription:
          "Malta offers quality education in a strategic Mediterranean location. Perfect for students seeking European education with a welcoming international community.",
        highlights: ["European Gateway", "Quality Education", "Island Life"],
      },
      {
        name: "South Korea",
        flag: "🇰🇷",
        shortDescription: "Advanced technology and innovative education system",
        fullDescription:
          "South Korea is a hub for technology and innovation with cutting-edge universities. Experience modern education in a dynamic and fast-paced environment.",
        highlights: ["Tech Innovation", "Modern Education", "Vibrant Culture"],
      },
      {
        name: "UK",
        flag: "🇬🇧",
        shortDescription: "Prestigious universities with global recognition",
        fullDescription:
          "The UK is home to world-renowned universities with centuries of academic excellence. Gain a qualification recognized globally and experience British culture.",
        highlights: ["World-Class Universities", "Global Recognition", "Rich Heritage"],
      },
      {
        name: "Japan",
        flag: "🇯🇵",
        shortDescription: "Cutting-edge technology and unique culture",
        fullDescription:
          "Japan offers a unique blend of traditional culture and modern technology. Study at innovative universities while experiencing one of Asia's most advanced societies.",
        highlights: ["Technology Hub", "Unique Culture", "High Quality of Life"],
      },
      {
        name: "Cyprus",
        flag: "🇨🇾",
        shortDescription: "Mediterranean beauty with quality education",
        fullDescription:
          "Cyprus combines Mediterranean charm with quality education. Enjoy beautiful weather, beaches, and excellent universities in a peaceful setting.",
        highlights: ["Mediterranean Beauty", "Quality Education", "Affordable Living"],
      },
      {
        name: "Russia",
        flag: "🇷🇺",
        shortDescription: "Affordable education with strong academic programs",
        fullDescription:
          "Russia offers affordable education with strong programs in medicine, engineering, and sciences. Experience rich culture and history in major cities.",
        highlights: ["Affordable Education", "Strong Programs", "Cultural Experience"],
      },
      {
        name: "Denmark",
        flag: "🇩🇰",
        shortDescription: "Scandinavian excellence with innovative education",
        fullDescription:
          "Denmark offers innovative education in a progressive society. Known for quality of life, sustainability focus, and excellent universities.",
        highlights: ["Quality of Life", "Innovation Focus", "Sustainability"],
      },
    ],
  },
  successStories: {
    heroTitle: "Success",
    heroHighlight: "Stories",
    heroDescription: "Meet the students who achieved their dreams with Study Hub BD's expert guidance and support",
    stories: [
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
    ],
  },
  contact: {
    heroTitle: "Get in",
    heroHighlight: "Touch",
    heroDescription: "Have questions? We're here to help! Contact us today and start your journey with Study Hub BD.",
    address: "GIIT Building, Mymensingh Road, Kumudini College Gate, Tangail",
    phones: ["01623-935872", "01613-160021"],
    email: "studyhubbd2023@gmail.com",
    website: "https://studyhubbd.com",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3631.8404123456!2d89.9!3d24.4!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDI0JzAwLjAiTiA4OcKwNTQnMDAuMCJF!5e0!3m2!1sen!2sbd!4v1234567890",
    mapDirectionsUrl: "https://maps.google.com/?q=GIIT+Building+Tangail",
  },
};