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
      "TensorFlow",
      "Anomaly Detection",
      "Object Tracking",
    ],
  },
  {
    name: "EMBEDDED / IoT",
    items: [
      "Arduino",
      "ESP32",
      "ESP8266",
      "Raspberry Pi",
      "FPGA / Spartan-6",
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
    items: ["UART", "I2C", "SPI", "GSM", "Wi-Fi", "HTTP / WebSockets"],
  },
  {
    name: "EDA / SIMULATION",
    items: [
      "ANSYS HFSS",
      "MATLAB",
      "Simulink",
      "Vivado",
      "Xilinx ISE",
      "DipTrace",
    ],
  },
  {
    name: "WEB & DEPLOYMENT",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Vercel",
      "Firebase",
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
];
