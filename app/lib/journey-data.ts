export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  type: "venture" | "experience" | "milestone" | "foundation";
  description: string;
  tags?: string[];
  role?: string;
  period?: string;
  organization?: string;
}

export const journeyTimeline: TimelineItem[] = [
  {
    year: "2026",
    title: "CUSTOS Evolution & R&D Engineering",
    subtitle: "Scaling technical intelligence & edge systems",
    type: "venture",
    period: "2026 – Present",
    role: "Founder & Developer",
    organization: "CUSTOS",
    description:
      "Continuing multi-stage development of CUSTOS (AI surveillance & digital perimeter intelligence), integrating advanced tracking heuristics, zone monitoring, and edge-friendly inference models.",
    tags: ["AI", "Computer Vision", "Edge Systems", "CUSTOS"],
  },
  {
    year: "2026",
    title: "R&D IoT Engineer",
    subtitle: "Raphus Solutions",
    type: "experience",
    period: "Jan 2026 – May 2026",
    role: "R&D IoT Engineer",
    organization: "Raphus Solutions",
    description:
      "Engineered AI-powered Student Companion Bot, architecting conversational AI interfaces with embedded hardware controllers and establishing technical planning workflows.",
    tags: ["IoT", "Conversational AI", "Embedded Hardware", "R&D"],
  },
  {
    year: "2026",
    title: "Outreach Strategist & Content Creator",
    subtitle: "HorizonTrax",
    type: "experience",
    period: "Jan 2026 – Mar 2026",
    role: "Outreach Strategist & Content Creator",
    organization: "HorizonTrax",
    description:
      "Formulated outreach strategies for AI-first EdTech, authoring technical prompt engineering content and explaining AI fundamentals with clarity.",
    tags: ["Prompt Engineering", "AI Education", "Outreach"],
  },
  {
    year: "2025",
    title: "Founding CUSTOS & Homies Digital Solutions PVT LTD",
    subtitle: "From individual experiments to founder ventures",
    type: "venture",
    period: "Jan 2025 – Present",
    role: "Founder",
    organization: "CUSTOS & Homies Digital Solutions PVT LTD",
    description:
      "Launched CUSTOS as an AI-powered surveillance intelligence system and founded Homies Digital Solutions PVT LTD to partner with students and early teams turning technical ideas into working products.",
    tags: ["CUSTOS", "Homies Digital Solutions PVT LTD", "Computer Vision", "Prototyping"],
  },
  {
    year: "2024",
    title: "FPGA, ESP32-CAM & Computer Vision",
    subtitle: "Bridging digital logic, wireless video, and optical tracking",
    type: "milestone",
    period: "2024",
    description:
      "Deepened hardware and vision exploration: built FPGA Spartan-6 security system, optical AirMouse with MediaPipe, and FingerBeam spatial gesture recognition.",
    tags: ["FPGA", "Verilog", "ESP32-CAM", "MediaPipe", "OpenCV"],
  },
  {
    year: "2023",
    title: "Foundational Hardware & Embedded Systems",
    subtitle: "Starting with sensors, microcontrollers, and circuits",
    type: "foundation",
    period: "2023",
    description:
      "Started by building physical embedded projects: Smart Helmet rider safety system, Voice-Controlled Smart Wheelchair, and PIR-based Smart Street Lighting.",
    tags: ["Arduino", "Embedded C", "Sensors", "GSM/GPS", "Hardware"],
  },
];

export interface AchievementItem {
  title: string;
  category: string;
  detail: string;
}

export const achievements: AchievementItem[] = [
  {
    title: "Founder of CUSTOS",
    category: "Ventures",
    detail: "AI-powered surveillance intelligence system bringing proactive understanding to existing camera infrastructure.",
  },
  {
    title: "Founder of Homies Digital Solutions PVT LTD",
    category: "Ventures",
    detail: "Founder-led tech studio building prototypes, embedded hardware, and AI tools with early builders.",
  },
  {
    title: "IEEE YESIST12 Stage",
    category: "Recognition",
    detail: "International stage journey showcasing embedded & AI technical innovation.",
  },
  {
    title: "RTIH & C-DAC Initiatives",
    category: "Technical R&D",
    detail: "Participation and proposals in regional innovation ecosystems and high-performance computing technical programs.",
  },
  {
    title: "3rd Prize — Engineering Day Project Competition",
    category: "Awards",
    detail: "Awarded consecutively twice for embedded hardware and engineering innovations.",
  },
  {
    title: "Technical Expos & Live Demonstrations",
    category: "Leadership",
    detail: "Organized technical expos, mentoring peers and conducting live demonstrations of embedded IoT systems.",
  },
  {
    title: "PET English Certification",
    category: "Communication",
    detail: "Council of Europe Level B1 English certification.",
  },
  {
    title: "Carnatic Music Performance Awards",
    category: "Personal Discipline",
    detail: "Classical Carnatic vocal performance accolades reflecting deep discipline and dedication.",
  },
];

export const educationInfo = {
  degree: "B.Tech in Electronics & Communication Engineering",
  institution: "Vignan's Foundation for Science, Technology and Research",
  period: "2022 – 2026",
  location: "India",
  cgpa: "7.3",
  coursework: [
    "Digital Signal Processing",
    "Microprocessors & Microcontrollers",
    "VLSI Design & Verilog",
    "Computer Networks & IoT",
    "Embedded Systems",
    "Control Systems",
  ],
};
