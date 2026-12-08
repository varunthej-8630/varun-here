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
    title: "Business Development Associate (Intern) — Innoknowvex",
    subtitle: "EdTech · Client Relations & Target Execution",
    type: "experience",
    period: "18 May – 31 Aug 2026",
    role: "Business Development Associate (Intern)",
    organization: "Innoknowvex",
    description:
      "Top performer of the internship and achieved the assigned target (Certificate of Internship awarded). Handled client communication and relationship management, and supported technical training and student-development initiatives.",
    tags: ["Business Development", "Client Communication", "EdTech", "Top Performer"],
  },
  {
    year: "2026",
    title: "Outreach Strategist & Content Creator — HorizonTrax",
    subtitle: "AI EdTech Startup (Powered by Raphus Solutions)",
    type: "experience",
    period: "Jan 2026 – Mar 2026",
    role: "Outreach Strategist & Content Creator",
    organization: "HorizonTrax",
    description:
      "Led B2B outreach that secured college collaborations with 2 institutions to bring AI learning content to students. As Subject Matter Expert, created Instagram and YouTube reels (@learnai.horizontrax) on prompt engineering and practical AI tools.",
    tags: ["B2B Outreach", "Prompt Engineering", "AI Education", "Content"],
  },
  {
    year: "2025–26",
    title: "R&D Engineer (Intern) — Raphus Solutions",
    subtitle: "Hyderabad, Telangana",
    type: "experience",
    period: "Nov 2025 – Jul 2026",
    role: "R&D Engineer (Intern)",
    organization: "Raphus Solutions",
    description:
      "Worked on early R&D for an AI-powered Student Companion Bot, exploring how conversational AI and IoT can support student learning. Prototyped embedded hardware–software interfaces and contributed to technical planning.",
    tags: ["IoT", "Conversational AI", "Embedded Hardware", "R&D"],
  },
  {
    year: "2025–26",
    title: "Founder & Developer — CUSTOS (AI Surveillance Startup)",
    subtitle: "Incubated under RTIH (Research & Technology Innovation Hub)",
    type: "venture",
    period: "Jan 2025 – Present",
    role: "Founder & Developer",
    organization: "CUSTOS",
    description:
      "Conceived and built a 5-stage AI surveillance platform upgrading existing CCTV without replacing hardware. Completed Stage 1 (YOLO detection, tracking, risk scoring, custom zones, live dashboard via Cloudflare Tunnel) and building Stage 2; pitched at SAP and MSME programs and met NEC Corporation at T-Hub, Hyderabad.",
    tags: ["CUSTOS", "Computer Vision", "Edge AI", "RTIH"],
  },
  {
    year: "2025–26",
    title: "Founder & Technical Lead — Homies Digital Solutions PVT LTD",
    subtitle: "Tech Agency: AI, IoT, Robotics & Full-Stack Products",
    type: "venture",
    period: "Jan 2025 – Present",
    role: "Founder & Technical Lead",
    organization: "Homies Digital Solutions Pvt. Ltd.",
    description:
      "Run a tech agency turning ideas into market-ready products for students, founders, and businesses. Delivered 90+ working prototypes and 6+ commercial websites in 2026, leading scoping, proposals, client communication, and delivery with per-project contract contributors.",
    tags: ["Homies Digital Solutions", "90+ Prototypes", "Commercial Web", "Agency Ops"],
  },
  {
    year: "2024–25",
    title: "IEEE YESIST12, C-DAC ISC02, FPGA & Vision HCI",
    subtitle: "Smart Security Surveillance, AirMouse, FingerBeam & Smart Helmet",
    type: "milestone",
    period: "Sep 2024 – 2025",
    description:
      "Built Spartan-6 FPGA + ESP32-CAM security system (Sep 2024 – Apr 2025), shortlisted for C-DAC Bangalore ISC02 idea presentation (Co-PI) and selected among 2,000+ entries for IEEE YESIST12 2026 Grand Finale. Packaged AirMouse & FingerBeam as Windows apps and built GPS/GSM Smart Helmet.",
    tags: ["IEEE YESIST12", "C-DAC ISC02", "FPGA", "Verilog", "MediaPipe"],
  },
  {
    year: "2023",
    title: "Foundational Hardware & Embedded Systems",
    subtitle: "Starting with sensors, microcontrollers, and circuits",
    type: "foundation",
    period: "2023",
    description:
      "Started building physical embedded systems: Voice-Controlled Smart Wheelchair with ultrasonic obstacle avoidance and PIR-based Smart Street Lighting with GSM fault alerts.",
    tags: ["Arduino", "Embedded C", "Sensors", "GSM", "Hardware"],
  },
];

export interface AchievementItem {
  title: string;
  category: string;
  detail: string;
}

export const achievements: AchievementItem[] = [
  {
    title: "Finalist — IEEE YESIST12 2026 Grand Finale (Indonesia)",
    category: "International Recognition",
    detail:
      "Innovation Challenge Track (UN SDG 11, Team 'Homies' / IC26P03311): selected among 2,000+ global submissions after KL University prelims (Apr 2026) to represent Vignan University & India at BSI Convention Centre, Jakarta (2–3 Oct 2026, Hybrid).",
  },
  {
    title: "C-DAC Bangalore ISC02 Shortlisted Proposal (Co-PI)",
    category: "Technical R&D",
    detail:
      "Shortlisted for idea presentation (Dec 2025) with PI Dr. N V R Vikram G for 'Edge-AI Powered Human Activity Recognition (HAR) & Predictive Analytics System for Advanced Smart City Security' (YOLOv8-Pose + ST-GCN + Markov Engine).",
  },
  {
    title: "Startup Founder under RTIH & T-Hub Pitches",
    category: "Ventures",
    detail:
      "CUSTOS incubated under RTIH (Research & Technology Innovation Hub); pitched at SAP and MSME programs and met NEC Corporation at T-Hub, Hyderabad.",
  },
  {
    title: "90+ Prototypes & 6+ Commercial Websites (2026)",
    category: "Homies Digital Solutions",
    detail:
      "Led client scoping, proposals, and delivery with contract contributors across AI, IoT, robotics builds, and full-stack commercial websites.",
  },
  {
    title: "Top Performer — BDA Internship (Innoknowvex)",
    category: "Industry Recognition",
    detail:
      "Achieved assigned sales & client-relations target (May–Aug 2026); awarded Certificate of Internship as top performer.",
  },
  {
    title: "3rd Prize — Engineers' Day Project Competition (2×)",
    category: "Awards",
    detail:
      "Awarded consecutively for two years for embedded hardware and IoT engineering innovations at university exhibitions.",
  },
  {
    title: "Technical Expos, Demos & Industrial Visit",
    category: "Leadership",
    detail:
      "Organised university technical expos, embedded-systems live demonstrations, and an industrial visit for peers.",
  },
  {
    title: "NPTEL Java · PET English (B1) · Carnatic Music",
    category: "Certifications & Arts",
    detail:
      "NPTEL Certification in Programming in Java; Council of Europe Level B1 PET English; state-level Carnatic music awards (Rotary Club).",
  },
];

export const educationInfo = {
  degree: "B.Tech, Electronics & Communication Engineering",
  institution: "Vignan's Foundation for Science, Technology & Research, Guntur",
  period: "2022 – 2026",
  location: "Guntur, Andhra Pradesh, India",
  cgpa: "7.44",
  intermediate: {
    degree: "Intermediate (MPC)",
    institution: "Narayana Junior College",
    period: "2020 – 2022",
  },
  coursework: [
    "Digital Signal Processing",
    "Microprocessors & Microcontrollers",
    "VLSI Design & Verilog",
    "Computer Networks & IoT",
    "Embedded Systems",
    "Control Systems",
  ],
};
