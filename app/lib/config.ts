export const PRIMARY_URL = "https://varun-here.vercel.app";

export const entityIds = {
  website: `${PRIMARY_URL}/#website`,
  person: `${PRIMARY_URL}/#person`,
  custos: `${PRIMARY_URL}/custos#software`,
  homies: `${PRIMARY_URL}/homies#organization`,
} as const;

export const personIdentity = {
  fullName: "Parimi Varun Thej",
  givenName: "Varun Thej",
  familyName: "Parimi",
  alternateNames: [
    "Varun Thej",
    "Varunthej",
    "Varun Thej Parimi",
    "Parimi Varunthej",
    "Parimi Varun",
    "Varun Parimi",
  ],
  professionalTitle: "Founder · Engineer · Builder",
  schemaJobTitle: "Founder, Engineer, Builder",
  biography: [
    "Parimi Varun Thej, also known as Varun Thej or Varunthej, is an Indian technology founder and independent builder working across artificial intelligence, computer vision, embedded systems, IoT and product development.",
    "He is the founder of CUSTOS, an AI-powered security intelligence initiative, and Homies Digital Solutions Pvt. Ltd., a technology company focused on digital product development and engineering solutions.",
  ],
  portraitPath: "/profile.png",
  portraitUrl: `${PRIMARY_URL}/profile.png`,
  nationality: "India",
  alumniOf: {
    name: "Vignan's Foundation for Science, Technology and Research",
    degree: "B.Tech in Electronics & Communication Engineering",
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Computer Vision",
    "Edge AI",
    "Embedded Systems",
    "Internet of Things (IoT)",
    "FPGA",
    "Verilog",
    "Human-Computer Interaction",
    "Security Intelligence",
    "Product Development",
  ],
} as const;

export const metaData = {
  baseUrl: PRIMARY_URL,
  title: "Parimi Varun Thej (Varunthej) | Founder, Engineer & Builder",
  name: personIdentity.fullName,
  role: personIdentity.professionalTitle,
  headline: "Building intelligent systems where AI meets the physical world.",
  bio: "Parimi Varun Thej (Varun Thej / Varunthej) is an Indian technology founder and builder working across AI, computer vision, embedded systems, IoT and product development.",
  location: "India",
  email: "varunthejparimi.here@gmail.com",
  phone: "+91 93928 81913",
  ogImage: "/og",
  description:
    "Official portfolio of Parimi Varun Thej, also known as Varunthej and Varun Thej. Explore his work in AI, computer vision, embedded systems, CUSTOS, and Homies Digital Solutions Pvt. Ltd.",
  keywords: [
    "Parimi Varun Thej",
    "Varun Thej",
    "Varunthej",
    "Varun Thej Parimi",
    "Parimi Varunthej",
    "Parimi Varun",
    "Varun Parimi",
    "Founder",
    "Engineer",
    "Builder",
    "CUSTOS",
    "CUSTOS AI",
    "Homies Digital Solutions PVT LTD",
    "Homies Digital Solutions Pvt. Ltd.",
    "Computer Vision",
    "Edge AI",
    "Embedded Systems",
    "IoT",
    "FPGA",
    "AI Surveillance",
  ],
};

export const socialLinks = {
  github: "https://github.com/varunthej-8630",
  linkedin: "https://www.linkedin.com/in/parimi-v-342486372/",
  email: "mailto:varunthejparimi.here@gmail.com",
};

export const ventures = {
  custos: {
    name: "CUSTOS",
    role: "Founder & Developer",
    status: "Active · Building",
    tagline: "Security systems that don't just see — they understand.",
    description:
      "An AI-powered surveillance and security intelligence system built to bring intelligence to existing camera infrastructure.",
    areas: [
      "Computer Vision",
      "Edge Intelligence",
      "Multi-Object Tracking",
      "Behavioral Risk Scoring",
      "Zone Monitoring",
      "Real-Time Alerts",
    ],
    timeline: "Jan 2025 – Present",
    href: "/custos",
    github: "https://github.com/varunthej-8630",
  },
  homies: {
    name: "Homies Digital Solutions PVT LTD",
    legalName: "Homies Digital Solutions Pvt. Ltd.",
    role: "Founder & Technical Lead",
    status: "Active · Building",
    tagline: "Building for others while building for myself.",
    description:
      "A founder-led technology company focused on digital product development, embedded prototypes, AI tools, and engineering solutions.",
    areas: ["AI Systems", "Embedded Prototypes", "Web Platforms", "Technical R&D"],
    timeline: "2025 – Present",
    href: "/homies",
    website: "https://www.homiesstudio.com",
    linkedin: "https://www.linkedin.com/company/homies-studio",
    email: "mailto:info@homiesstudio.com",
    emailAddress: "info@homiesstudio.com",
    github: "https://github.com/varunthej-8630",
  },
};
