export interface LabProject {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: number;
  category: "AI / Vision" | "Embedded / IoT" | "HCI" | "Assistive Tech";
  tags: string[];
  summary: string;
  problem: string;
  whatIBuilt: string;
  howItWorks: string;
  techStack: string[];
  learnings: string;
  githubUrl?: string;
  isFlagship?: boolean;
}

export const labProjects: LabProject[] = [
  {
    id: "custos-ad",
    slug: "custos-ad",
    title: "CUSTOS AD",
    subtitle: "Anomaly Detection Engine",
    year: 2025,
    category: "AI / Vision",
    tags: ["YOLO", "OpenCV", "Python", "Anomaly Detection"],
    summary:
      "A dedicated anomaly detection engine for surveillance feeds, detecting abnormal movements and high-risk patterns in real time.",
    problem:
      "Conventional CCTV setups only record passive footage without actively flagging suspicious anomalies or spatial disruptions as they happen.",
    whatIBuilt:
      "An automated anomaly detection pipeline that continuously scores visual trajectories and flags irregular spatial activities without manual oversight.",
    howItWorks:
      "Analyzes optical flow and bounding box trajectory variances against baseline spatial patterns, raising alert flags when deviations cross statistical thresholds.",
    techStack: ["Python", "OpenCV", "YOLO", "NumPy", "PyTorch"],
    learnings:
      "Balancing false-positive suppression with low-latency frame throughput under varying ambient lighting conditions.",
    githubUrl: "https://github.com/varunthej-8630",
    isFlagship: true,
  },
  {
    id: "smart-security-surveillance",
    slug: "smart-security-surveillance",
    title: "Smart Security Surveillance System",
    subtitle: "FPGA + ESP32-CAM Edge System",
    year: 2024,
    category: "Embedded / IoT",
    tags: ["FPGA", "Spartan-6", "ESP32-CAM", "Verilog", "IoT"],
    summary:
      "Hardware-accelerated edge surveillance combining FPGA real-time frame processing with ESP32-CAM Wi-Fi streaming.",
    problem:
      "Edge cameras require low power, high-speed digital logic, and wireless telemetry without overloading centralized compute.",
    whatIBuilt:
      "A hybrid hardware architecture integrating Spartan-6 FPGA for hardware-level control and ESP32-CAM for wireless visual transmission and perimeter alerts.",
    howItWorks:
      "The ESP32-CAM captures and streams frames over local Wi-Fi while Spartan-6 FPGA interfaces with peripheral sensors over high-speed I/O lines to trigger instantaneous capture upon motion detection.",
    techStack: ["Verilog", "Xilinx ISE", "Spartan-6 FPGA", "ESP32-CAM", "Embedded C"],
    learnings:
      "Deep understanding of digital logic timing, UART/SPI synchronization between microcontrollers and FPGAs, and camera buffer management.",
    githubUrl: "https://github.com/varunthej-8630",
  },
  {
    id: "airmouse",
    slug: "airmouse",
    title: "AirMouse",
    subtitle: "Gesture-Controlled Computer Interface",
    year: 2024,
    category: "HCI",
    tags: ["MediaPipe", "OpenCV", "Python", "Computer Vision"],
    summary:
      "Touchless human-computer interface using optical hand tracking to control desktop cursor, clicks, and gestures via a standard webcam.",
    problem:
      "Traditional input peripherals create physical friction in sterile, presentation, or touchless operating environments.",
    whatIBuilt:
      "A software pipeline that converts webcam hand landmarks into fluid, low-latency mouse movements and virtual click gestures.",
    howItWorks:
      "Uses MediaPipe Hands for 21-point landmark extraction in real time. Cursor coordinates are mapped using distance heuristics between index and thumb landmarks for click and drag actions.",
    techStack: ["Python", "MediaPipe", "OpenCV", "PyAutoGUI", "NumPy"],
    learnings:
      "Smoothening landmark jitter using exponential moving averages and designing ergonomic gesture thresholds to avoid user fatigue.",
    githubUrl: "https://github.com/varunthej-8630",
  },
  {
    id: "fingerbeam",
    slug: "fingerbeam",
    title: "FingerBeam",
    subtitle: "Gesture Recognition for HCI",
    year: 2024,
    category: "HCI",
    tags: ["Computer Vision", "Python", "HCI", "OpenCV"],
    summary:
      "Precision finger-pointing detection system enabling spatial interactions and touch-free interface navigation.",
    problem:
      "Precise single-finger ray-casting and beam pointing is computationally demanding on consumer-grade webcams.",
    whatIBuilt:
      "A directional gesture recognition model that detects finger angles, point-of-regard, and trigger gestures for interactive screen control.",
    howItWorks:
      "Computes vector angles between proximal and distal phalanges to calculate beam trajectory and trigger virtual key events upon specific finger configurations.",
    techStack: ["Python", "OpenCV", "MediaPipe", "Math/Geometry Pipeline"],
    learnings:
      "Spatial vector mathematics and optimizing frame rate processing to achieve sub-30ms interaction latency.",
    githubUrl: "https://github.com/varunthej-8630",
  },
  {
    id: "smart-helmet",
    slug: "smart-helmet",
    title: "Smart Helmet",
    subtitle: "Rider Safety System",
    year: 2023,
    category: "Embedded / IoT",
    tags: ["Arduino", "ESP8266", "Sensors", "GSM/GPS", "Embedded C"],
    summary:
      "IoT-enabled smart helmet providing alcohol detection, ignition interlock, accident impact sensing, and automated SOS alerts.",
    problem:
      "Two-wheeler road accidents suffer from delayed emergency response and preventative safety enforcement.",
    whatIBuilt:
      "An intelligent embedded helmet unit paired with a bike ignition receiver, preventing ignition if the helmet is not worn or alcohol is detected, and dispatching GPS coordinates via GSM upon collision.",
    howItWorks:
      "MQ-3 gas sensor monitors breath alcohol; capacitive touch verifies helmet wearing. An MPU6050 accelerometer detects sudden deceleration/impact and triggers an SIM800L GSM/GPS module to transmit emergency SMS with Google Maps coordinates.",
    techStack: ["Embedded C", "Arduino", "ESP8266", "MQ-3 Sensor", "MPU-6050", "SIM800L"],
    learnings:
      "Integrating disparate analog sensors, handling power constraints in wearable devices, and building reliable RF wireless links between helmet and bike.",
    githubUrl: "https://github.com/varunthej-8630",
  },
  {
    id: "smart-wheelchair",
    slug: "smart-wheelchair",
    title: "Voice-Controlled Smart Wheelchair",
    subtitle: "Assistive Embedded Mobility",
    year: 2023,
    category: "Assistive Tech",
    tags: ["Arduino", "Voice Recognition", "Motor Drivers", "Ultrasonic"],
    summary:
      "Assistive mobility device controlled by spoken voice commands with ultrasonic obstacle avoidance for individuals with motor disabilities.",
    problem:
      "Individuals with severe physical motor impairments cannot operate standard mechanical or joystick-controlled wheelchairs.",
    whatIBuilt:
      "A motorized wheelchair platform that translates spoken commands into directional motor actions with autonomous emergency braking.",
    howItWorks:
      "A voice recognition module matches acoustic patterns to directional commands (Forward, Back, Left, Right, Stop), driving dual H-bridge motor controllers while ultrasonic sensors continuously poll for obstacle proximity to override collision hazards.",
    techStack: ["Arduino UNO", "Voice Recognition Module V3", "L298N Motor Driver", "Ultrasonic Sensors"],
    learnings:
      "Safety-critical override architecture in assistive tech and motor driver current handling under loaded conditions.",
    githubUrl: "https://github.com/varunthej-8630",
  },
  {
    id: "smart-street-lighting",
    slug: "smart-street-lighting",
    title: "Smart Street Lighting System",
    subtitle: "PIR & LDR Adaptive Energy System",
    year: 2023,
    category: "Embedded / IoT",
    tags: ["Microcontroller", "PIR Sensor", "LDR", "Embedded C"],
    summary:
      "Energy-conserving street illumination system utilizing ambient light sensing and motion detection for dynamic dimming.",
    problem:
      "Municipal street lights waste substantial electrical energy by operating at full intensity throughout the night regardless of traffic.",
    whatIBuilt:
      "An adaptive lighting controller that stays dimmed during idle hours and ramps to 100% illumination when pedestrians or vehicles approach.",
    howItWorks:
      "LDR sensor detects day/night transitions to arm the system. Passive Infrared (PIR) motion sensors trigger PWM duty cycle adjustments on LED clusters from 20% standby to 100% active state.",
    techStack: ["Microcontroller", "PIR Motion Sensor", "LDR Photocell", "PWM Dimmer", "Embedded C"],
    learnings:
      "Analog sensor calibration, debounce timing, and energy optimization via hardware PWM control.",
    githubUrl: "https://github.com/varunthej-8630",
  },
];
