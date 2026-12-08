export interface ToolCategory {
  name: string;
  items: string[];
}

export const toolboxCategories: ToolCategory[] = [
  {
    name: "AI / COMPUTER VISION",
    items: [
      "YOLO",
      "OpenCV",
      "MediaPipe",
      "Anomaly Detection",
      "Object Tracking",
      "TensorFlow",
    ],
  },
  {
    name: "EMBEDDED / IoT",
    items: [
      "Arduino (Uno, Nano)",
      "ESP32",
      "ESP32-CAM",
      "ESP8266",
      "Raspberry Pi",
      "FPGA (Spartan-6)",
    ],
  },
  {
    name: "LANGUAGES",
    items: [
      "Python",
      "C",
      "Embedded C",
      "Verilog",
      "VHDL",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    name: "PROTOCOLS",
    items: ["UART", "I2C", "GSM", "Wi-Fi", "RTSP", "MQTT / WebSockets"],
  },
  {
    name: "EDA / SIMULATION",
    items: [
      "Vivado",
      "Xilinx ISE",
      "MATLAB",
      "Simulink",
      "ANSYS HFSS",
      "DipTrace",
    ],
  },
  {
    name: "WEB & DEPLOYMENT",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Firebase",
      "Vercel",
      "Cloudflare Tunnel",
    ],
  },
  {
    name: "TOOLS & ENVIRONMENT",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "PyCharm",
      "Arduino IDE",
      "Inno Setup",
      "LaTeX",
    ],
  },
  {
    name: "BUSINESS & PRODUCT",
    items: [
      "Client Scoping & Proposals",
      "B2B Outreach",
      "Startup Pitching",
      "Contract Team Delivery",
      "Technical Content",
    ],
  },
];
