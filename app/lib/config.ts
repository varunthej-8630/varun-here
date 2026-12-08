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
  professionalTitle: "AI & Computer Vision Engineer · Founder · IoT & Embedded Systems Engineer",
  schemaJobTitle: "Founder, AI & Computer Vision Engineer, IoT & Embedded Systems Engineer",
  biography: [
    "Parimi Varun Thej, also known as Varun Thej or Varunthej, is an Indian Electronics & Communication Engineer (B.Tech, 2026), technology founder, and builder working across AI, computer vision, IoT, FPGA/embedded systems, and full-stack web products.",
    "He is the Founder of CUSTOS, an RTIH-incubated AI surveillance startup that upgrades existing CCTV without replacing hardware, and Homies Digital Solutions Pvt. Ltd., a tech agency that delivered 90+ working prototypes and 6+ commercial websites in 2026. He is also an IEEE YESIST12 2026 Grand Finalist representing India.",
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
    "Full-Stack Web Development",
    "Business Development",
    "Product Development",
  ],
  awards: [
    "Finalist, IEEE YESIST12 2026 Grand Finale (Innovation Challenge Track)",
    "Top Performer, Business Development Associate Internship — Innoknowvex (2026)",
    "3rd Prize, Engineers' Day Project Competition (Two Consecutive Years)",
  ],
} as const;

export const metaData = {
  baseUrl: PRIMARY_URL,
  title: "Parimi Varun Thej (Varunthej) | Founder, AI & Embedded Systems Engineer",
  name: personIdentity.fullName,
  role: personIdentity.professionalTitle,
  headline: "Building intelligent systems where AI meets the physical world.",
  bio: "Parimi Varun Thej (Varun Thej / Varunthej) is an Electronics & Communication Engineer, Founder of CUSTOS & Homies Digital Solutions Pvt. Ltd., and IEEE YESIST12 2026 Grand Finalist.",
  location: "India",
  email: "varunthejparimi.here@gmail.com",
  phone: "+91 93928 81913",
  ogImage: "/og",
  description:
    "Official portfolio of Parimi Varun Thej (Varunthej / Varun Thej) — AI & Computer Vision Engineer, Founder of CUSTOS (RTIH-incubated AI surveillance) and Homies Digital Solutions Pvt. Ltd. (90+ prototypes, 6+ commercial websites), and IEEE YESIST12 2026 Grand Finalist.",
  keywords: [
    "Parimi Varun Thej",
    "Varun Thej",
    "Varunthej",
    "Varun Thej Parimi",
    "Parimi Varunthej",
    "Parimi Varun",
    "Varun Parimi",
    "Founder",
    "AI & Computer Vision Engineer",
    "IoT & Embedded Systems Engineer",
    "CUSTOS",
    "CUSTOS AI",
    "Homies Digital Solutions PVT LTD",
    "Homies Digital Solutions Pvt. Ltd.",
    "IEEE YESIST12 2026",
    "Edge AI",
    "FPGA",
  ],
};

export const socialLinks = {
  github: "https://github.com/varunthej-8630",
  linkedin: "https://www.linkedin.com/in/parimi-v-342486372/",
  email: "mailto:varunthejparimi.here@gmail.com",
};

export const commercialWebsites = [
  {
    name: "RODHE",
    subtitle: "Handcrafted Luxury Sarees Brand & Storefront",
    url: "https://www.rodhe.in/",
    github: "https://github.com/varunthej-8630/rodhe",
  },
  {
    name: "Juno The Bakery & Kitchen",
    subtitle: "Café & Bakery Commercial Web Presence",
    url: "https://juno-the-bakery.vercel.app",
    github: "https://github.com/varunthej-8630/Juno-the-bakery",
  },
  {
    name: "Mobile World Zürich Seebach",
    subtitle: "Repair Services, Subscriptions & Shop Platform",
    url: "https://mobile-world-gamma.vercel.app",
    github: "https://github.com/varunthej-8630/Mobile-world",
  },
] as const;

export const ventures = {
  custos: {
    name: "CUSTOS",
    role: "Founder & Developer",
    status: "RTIH Incubated · Building Stage 2",
    tagline: "Security systems that don't just see — they understand.",
    description:
      "A 5-stage AI surveillance platform incubated under RTIH (Research & Technology Innovation Hub) that upgrades any existing CCTV setup without replacing hardware.",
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
    website: "https://custos-hub.vercel.app",
    github: "https://github.com/varunthej-8630/CUSTOS---2.8-v-",
  },
  homies: {
    name: "Homies Digital Solutions PVT LTD",
    legalName: "Homies Digital Solutions Pvt. Ltd.",
    role: "Founder & Technical Lead",
    status: "90+ Prototypes & 6+ Websites (2026)",
    tagline: "Turning ideas into market-ready products for students, founders, and businesses.",
    description:
      "A founder-led tech agency delivering custom AI, IoT, robotics builds, branding, and high-converting commercial websites — shipping 90+ working prototypes and 6+ commercial websites in 2026.",
    areas: ["AI & Robotics", "IoT Prototypes", "Commercial Websites", "Branding & Delivery"],
    timeline: "Jan 2025 – Present",
    href: "/homies",
    website: "https://www.homiesstudio.com",
    agencyPortal: "https://h-om-iesstudio.vercel.app",
    linkedin: "https://www.linkedin.com/company/homies-studio",
    email: "mailto:info@homiesstudio.com",
    emailAddress: "info@homiesstudio.com",
    github: "https://github.com/varunthej-8630/Homies-PRO-website",
  },
};
