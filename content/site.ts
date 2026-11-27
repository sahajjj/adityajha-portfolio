export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  shortBio: string;
  aboutCopy: string;
  currentStatus: {
    degree: string;
    university: string;
    years: string;
    roles: string[];
  };
  contact: {
    whatsapp: {
      number: string;
      display: string;
      prefilledMessage: string;
      getLink: () => string;
    };
    email: {
      address: string;
      subject: string;
      getLink: () => string;
    };
    instagram: {
      handle: string;
      url: string;
    };
    linkedin?: string; // Optional: render ONLY when provided
  };
  resume: {
    path: string;
    filename: string;
  };
  services: string[];
}

export const siteConfig: SiteConfig = {
  name: "Aditya Jha",
  role: "Fashion & Content Creator",
  tagline: "Creating stories, one frame at a time.",
  shortBio:
    "Creative, results-driven social media content creator with 2–3 years of Instagram content creation, brand promotions and social commerce.",
  aboutCopy:
    "Creative and results-driven Social Media Content Creator with hands-on experience in Instagram content creation, brand promotions and social commerce. Created multiple Reels generating 1M+ views and collaborated with brands including Suganda, Minofit and Culture7. Experienced in building an Instagram-based thrift business, product promotion and audience engagement. Passionate about digital marketing, creative storytelling, social media trends and building engaging online communities.",
  currentStatus: {
    degree: "B.Tech in Computer Science & Engineering (AI & Machine Learning)",
    university: "VIT Bhopal University",
    years: "2023 – 2027",
    roles: ["Student", "Content Creator", "Founder"],
  },
  contact: {
    whatsapp: {
      number: "918368344030",
      display: "+91 8368344030",
      prefilledMessage:
        "Hey Aditya! I came across your portfolio and would love to discuss a potential collaboration.",
      getLink: () =>
        `https://wa.me/918368344030?text=${encodeURIComponent(
          "Hey Aditya! I came across your portfolio and would love to discuss a potential collaboration."
        )}`,
    },
    email: {
      address: "adityamcs01@gmail.com",
      subject: "Collaboration enquiry",
      getLink: () =>
        `mailto:adityamcs01@gmail.com?subject=${encodeURIComponent(
          "Collaboration enquiry"
        )}`,
    },
    instagram: {
      handle: "@9adtya",
      url: "https://instagram.com/9adtya",
    },
    // LinkedIn is not yet provided by the client. Leaving undefined ensures button is hidden as per brief §0.
    linkedin: undefined,
  },
  resume: {
    path: "/resume/Aditya-Jha-Resume.pdf",
    filename: "Aditya-Jha-Resume.pdf",
  },
  services: [
    "Instagram Reels & short-form video",
    "Brand promotional content",
    "Social commerce / product promotion",
    "Content strategy & captions",
  ],
};