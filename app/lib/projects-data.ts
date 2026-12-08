export interface LabProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: "AI / Vision" | "Embedded / IoT" | "HCI" | "Assistive Tech";
  tags: string[];
  summary: string;
  problem: string;
  whatIBuilt: string;
  howItWorks: string;
  techStack: string[];
  learnings: string;
  githubUrl?: string;
  demoUrl?: string;
  isFlagship?: boolean;
}

export const labProjects: LabProject[] = [
  {
    id: "custos-ad",
    slug: "custos-ad",
    title: "CUSTOS AD",
    subtitle: "Anomaly Detection Engine",
    year: "2025 – Present",
    category: "AI / Vision",
    tags: ["YOLO", "OpenCV", "Python", "Anomaly Detection"],
    summary:
      "Stage 1 anomaly detection engine for CUSTOS, bringing real-time detection, tracking, behavioural risk scoring, and zone alerts to existing CCTV feeds.",
    problem:
      "Conventional CCTV setups only record passive footage without actively flagging suspicious anomalies or spatial disruptions as they happen.",
    whatIBuilt:
      "An automated anomaly detection pipeline with custom zone monitoring, real-time alert manager, and a live web dashboard accessible remotely via Cloudflare Tunnel.",
    howItWorks:
      "Runs YOLO object inference and multi-object trajectory tracking over RTSP/local streams, computing behavioural risk scores against custom polygon boundaries before dispatching alerts.",
    techStack: ["Python", "OpenCV", "YOLO", "Cloudflare Tunnel", "SQLite"],
    learnings:
      "Balancing false-positive suppression with low-latency frame throughput and stabilizing real-time alerts under varying lighting.",
    githubUrl: "https://github.com/varunthej-8630/custos-AD",
    demoUrl: "https://custos-hub.vercel.app",
    isFlagship: true,
  },
  {
    id: "smart-security-surveillance",
    slug: "smart-security-surveillance",
    title: "Smart Security Surveillance System",
    subtitle: "Spartan-6 FPGA + ESP32-CAM Edge System",
    year: "Sep 2024 – Apr 2025",
    category: "Embedded / IoT",
    tags: ["FPGA", "Spartan-6", "ESP32-CAM", "Verilog", "IoT"],
    summary:
      "Hardware-accelerated edge surveillance combining Verilog motion-trigger logic on a Spartan-6 FPGA with ESP32-CAM live Wi-Fi streaming.",
    problem:
      "Edge cameras require low-power, deterministic hardware motion triggering and wireless video telemetry without overloading centralized compute.",
    whatIBuilt:
      "A hybrid hardware architecture pairing Spartan-6 FPGA Verilog logic for hardware-level capture triggers with ESP32-CAM live edge streaming and dashboard alerts.",
    howItWorks:
      "Verilog motion-trigger logic on the Spartan-6 FPGA interfaces over high-speed I/O lines to trigger the ESP32-CAM, which streams live edge video over Wi-Fi.",
    techStack: ["Verilog", "Xilinx ISE", "Spartan-6 FPGA", "ESP32-CAM", "Embedded C"],
    learnings:
      "Digital logic timing, hardware-to-microcontroller synchronization, and building a privacy-first edge security architecture (later advanced into the IEEE YESIST12 2026 Grand Finale entry).",
    githubUrl: "https://github.com/varunthej-8630/Smart-Surveillance-System",
  },
  {
    id: "airmouse",
    slug: "airmouse",
    title: "AirMouse",
    subtitle: "Gesture-Controlled Computer Interface",
    year: "2025",
    category: "HCI",
    tags: ["MediaPipe", "OpenCV", "Python", "Computer Vision"],
    summary:
      "Touchless human-computer interface using real-time hand tracking for cursor control and clicks, packaged as a Windows installer and standalone app.",
    problem:
      "Traditional input peripherals create physical friction in sterile, presentation, or touchless operating environments.",
    whatIBuilt:
      "A Python vision pipeline converting webcam hand landmarks into smooth mouse movements and click gestures, distributed as a standalone Windows desktop app via Inno Setup.",
    howItWorks:
      "Extracts 21 hand landmarks in real time via MediaPipe Hands and maps smoothed index-thumb heuristics to OS pointer events.",
    techStack: ["Python", "MediaPipe", "OpenCV", "Inno Setup"],
    learnings:
      "Jitter smoothing with exponential moving averages, ergonomic gesture thresholds, and packaging Python CV apps for non-technical end users.",
    githubUrl: "https://github.com/varunthej-8630/AirMouse",
  },
  {
    id: "fingerbeam",
    slug: "fingerbeam",
    title: "FingerBeam",
    subtitle: "Gesture Recognition for HCI",
    year: "2025",
    category: "HCI",
    tags: ["Computer Vision", "Python", "HCI", "OpenCV"],
    summary:
      "Precision finger-tracking and spatial pointing detection system enabling touch-free interface control and standalone desktop interaction.",
    problem:
      "Reliable single-finger directional pointing and gesture triggers are noisy on standard consumer webcams.",
    whatIBuilt:
      "A directional finger-tracking and gesture recognition model paired with AirMouse workflows for touchless computer control.",
    howItWorks:
      "Computes vector geometry between proximal and distal finger landmarks to track pointing direction and trigger discrete input actions.",
    techStack: ["Python", "OpenCV", "MediaPipe", "Geometry Pipeline"],
    learnings:
      "Spatial vector mathematics and minimizing frame-processing latency for responsive desktop control.",
    githubUrl: "https://github.com/varunthej-8630/FingerBeam",
  },
  {
    id: "shadow-jutsu",
    slug: "shadow-jutsu",
    title: "Shadow Jutsu",
    subtitle: "Browser-Based Hand Gesture ML App",
    year: "2025",
    category: "AI / Vision",
    tags: ["MediaPipe", "TensorFlow.js", "JavaScript", "Computer Vision"],
    summary:
      "Browser-based Naruto Shadow Clone Jutsu app using webcam hand-sign recognition and a custom-trained ML model.",
    problem:
      "Running custom multi-gesture classification directly in the browser without server round-trips requires lightweight client-side inference.",
    whatIBuilt:
      "An interactive web app combining MediaPipe hand landmarks with a custom TensorFlow.js classifier in pure JavaScript.",
    howItWorks:
      "Captures webcam hand landmarks in real time, runs inference locally via TensorFlow.js to classify hand signs, and triggers visual clone effects.",
    techStack: ["JavaScript", "MediaPipe", "TensorFlow.js", "WebCam API"],
    learnings:
      "Collecting custom gesture datasets, client-side ML inference performance, and interactive visual feedback loops.",
    githubUrl: "https://github.com/varunthej-8630/shadow-jutsu",
  },
  {
    id: "smart-helmet",
    slug: "smart-helmet",
    title: "Smart Helmet for Rider Safety",
    subtitle: "Alcohol Interlock & GPS/GSM SOS System",
    year: "Sep 2025",
    category: "Embedded / IoT",
    tags: ["Arduino", "GPS", "GSM", "Sensors", "Embedded C"],
    summary:
      "IoT-enabled smart helmet preventing drunk riding via alcohol detection and sending automatic SMS accident alerts with GPS location.",
    problem:
      "Two-wheeler accidents suffer from delayed emergency notifications and lack of preventative rider safety enforcement.",
    whatIBuilt:
      "An embedded helmet safety unit with breath alcohol sensing, helmet-wear detection, impact sensing, and automated GSM/GPS SOS alerts.",
    howItWorks:
      "Monitors alcohol sensors and impact accelerometers on Arduino; upon collision detection, transmits live GPS coordinates via GSM SMS to emergency contacts.",
    techStack: ["Embedded C", "Arduino", "ESP8266", "MQ-3 Sensor", "GSM / GPS"],
    learnings:
      "Calibrating analog gas/impact sensors, managing wearable power constraints, and building reliable emergency SMS dispatch.",
    githubUrl: "https://github.com/varunthej-8630/smarthelmet",
  },
  {
    id: "smart-wheelchair",
    slug: "smart-wheelchair",
    title: "Voice-Controlled Smart Wheelchair",
    subtitle: "Assistive Embedded Mobility",
    year: "2023",
    category: "Assistive Tech",
    tags: ["Arduino", "Voice Recognition", "Motor Drivers", "Ultrasonic"],
    summary:
      "Voice-driven assistive wheelchair with ultrasonic obstacle avoidance for individuals with severe motor impairments.",
    problem:
      "Individuals with severe motor disabilities cannot safely operate standard mechanical or joystick-controlled wheelchairs.",
    whatIBuilt:
      "A motorized wheelchair prototype translating spoken commands into directional movement with autonomous ultrasonic emergency braking.",
    howItWorks:
      "Matches voice commands (Forward, Back, Left, Right, Stop) on Arduino to drive dual motor controllers while ultrasonic sensors override motion near obstacles.",
    techStack: ["Arduino UNO", "Voice Recognition Module", "L298N Motor Driver", "Ultrasonic Sensors"],
    learnings:
      "Safety-critical override logic in assistive hardware and motor-driver current handling under load.",
    githubUrl: "https://github.com/varunthej-8630/Voice-Controlled-Smart-Wheelchair-",
  },
  {
    id: "smart-street-lighting",
    slug: "smart-street-lighting",
    title: "Smart Street Lighting System",
    subtitle: "PIR Adaptive Lighting & GSM Fault Alerts",
    year: "2023",
    category: "Embedded / IoT",
    tags: ["Arduino", "PIR Sensor", "GSM", "Embedded C"],
    summary:
      "PIR-based adaptive street lighting controller with dynamic dimming and automated GSM fault alerts.",
    problem:
      "Municipal street lights waste energy operating at full brightness all night and lack automated outage reporting.",
    whatIBuilt:
      "An adaptive embedded controller that dims idle lights, ramps intensity on detected motion, and dispatches GSM fault alerts.",
    howItWorks:
      "LDR sensors arm the system at dusk while PIR sensors trigger PWM dimming transitions and a GSM module reports lamp faults.",
    techStack: ["Arduino", "PIR Sensor", "LDR", "GSM", "Embedded C"],
    learnings:
      "Sensor debouncing, hardware PWM energy optimization, and remote fault telemetry over GSM.",
    githubUrl: "https://github.com/varunthej-8630",
  },
];
