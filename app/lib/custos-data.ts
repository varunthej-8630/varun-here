export interface CustosPipelineStep {
  step: string;
  name: string;
  role: string;
  detail: string;
  tech: string;
}

export const custosPipeline: CustosPipelineStep[] = [
  {
    step: "01",
    name: "CAMERA",
    role: "Video Stream Ingestion",
    detail: "RTSP & local CCTV feeds ingested without replacing existing camera hardware.",
    tech: "RTSP / OpenCV / WebCam",
  },
  {
    step: "02",
    name: "DETECTION",
    role: "YOLO Object Inference",
    detail: "Real-time edge inference extracting human, vehicle, and object bounding boxes with confidence filtering.",
    tech: "YOLO / OpenCV / Python",
  },
  {
    step: "03",
    name: "TRACKING",
    role: "Multi-Object Trajectory",
    detail: "Continuous spatial association across frames maintaining consistent track IDs and velocity vectors.",
    tech: "Multi-Object Tracking",
  },
  {
    step: "04",
    name: "BEHAVIOUR",
    role: "Spatial Pattern Analysis",
    detail: "Temporal trajectory and custom zone monitoring detecting loitering, restricted proximity, and erratic motion.",
    tech: "Motion Vector Analysis",
  },
  {
    step: "05",
    name: "RISK",
    role: "Behavioural Risk Scoring",
    detail: "Multi-factor engine scoring perimeter breach proximity, dwell time, and guard-mode threat urgency.",
    tech: "Risk Scoring Engine",
  },
  {
    step: "06",
    name: "ALERT",
    role: "Real-Time Alert Manager",
    detail: "Smart alert cooldown filtering with snapshot evidence dispatched to live dashboards and endpoints.",
    tech: "Alert Manager / Socket.IO",
  },
  {
    step: "07",
    name: "ACTION",
    role: "Live Web Dashboard & Logs",
    detail: "Canonical incident tracking, audit trail logging, and remote web access via Cloudflare Tunnel.",
    tech: "SQLite / Cloudflare Tunnel",
  },
];

export interface CustosStage {
  stage: string;
  title: string;
  focus: string;
  description: string;
  deliverables: string[];
}

export const custosEvolutionStages: CustosStage[] = [
  {
    stage: "Stage 1 · Completed",
    title: "Detection & Anomaly Detection Engine",
    focus: "YOLO detection, multi-object tracking, risk scoring & live web dashboard",
    description:
      "Built the Stage 1 Anomaly Detection Engine in Python: YOLO-based detection, multi-object tracking, behavioural risk scoring, custom zone monitoring, real-time alert manager, and a live web dashboard with remote access via Cloudflare Tunnel.",
    deliverables: [
      "YOLO detection & multi-object tracking",
      "Behavioural risk scoring & custom zone monitoring",
      "Real-time alert manager & Cloudflare Tunnel web dashboard",
    ],
  },
  {
    stage: "Stage 2 · Building",
    title: "Stabilized Tracking & Guard Mode",
    focus: "Smart alert cooldowns, visit/session tracking & canonical incident logging",
    description:
      "Currently building Stage 2 to stabilize continuous surveillance with smart alert cooldown filtering, accurate visit/session tracking, controlled Guard Mode threat scoring, tamper detection, and crash-resistant reliability.",
    deliverables: [
      "Smart alert cooldown filtering",
      "Guard Mode & visit/session tracking",
      "Canonical incident & tamper logging",
    ],
  },
  {
    stage: "Stage 3 · Roadmap",
    title: "Advanced AI & Predictive HAR",
    focus: "Skeletal pose estimation, ST-GCN & Markov predictive threat analytics",
    description:
      "Architected for C-DAC Bangalore ISC02 (shortlisted for idea presentation, Dec 2025): converting streams into 2D YOLOv8-Pose keypoints (purging raw pixels) fed into ST-GCN and a Discrete-Time Markov Engine for early predictive alerts.",
    deliverables: [
      "Privacy-first YOLOv8-Pose keypoint extraction",
      "ST-GCN + Markov predictive scoring (< 200 ms MQTT alerts)",
      "INT8 TensorRT / OpenVINO edge optimization (< 15W)",
    ],
  },
  {
    stage: "Stages 4 & 5 · Roadmap",
    title: "CUSTOS ElderCare & Core Hub (+ M.A.R.S.)",
    focus: "Domain-specific safety modules & unified ecosystem",
    description:
      "Extending the core vision platform into specialized safety applications: CUSTOS ElderCare (assistive fall and inactivity monitoring), M.A.R.S. (Missing Persons AI Recognition System), and the unified Core Hub (custos-hub.vercel.app).",
    deliverables: [
      "CUSTOS ElderCare landing & domain module",
      "CUSTOS M.A.R.S. recognition module",
      "Unified Core Hub (custos-hub.vercel.app)",
    ],
  },
];
