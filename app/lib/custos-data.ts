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
    detail: "RTSP & local camera feeds captured at steady frame rates with buffer synchronization.",
    tech: "RTSP / OpenCV / WebCam",
  },
  {
    step: "02",
    name: "DETECTION",
    role: "YOLO Object Inference",
    detail: "Real-time edge inference extracting human, vehicle, and object bounding boxes with confidence filtering.",
    tech: "YOLOv8 / OpenCV",
  },
  {
    step: "03",
    name: "TRACKING",
    role: "Multi-Object Trajectory",
    detail: "Continuous spatial association across frames maintaining consistent track IDs and velocity vectors.",
    tech: "DeepSORT / ByteTrack Heuristics",
  },
  {
    step: "04",
    name: "BEHAVIOUR",
    role: "Spatial Pattern Analysis",
    detail: "Temporal trajectory analysis detecting loitering, sudden direction shifts, speed anomalies, and crowd clustering.",
    tech: "Motion Vector Analysis",
  },
  {
    step: "05",
    name: "RISK",
    role: "Dynamic Risk Scoring",
    detail: "Multi-factor heuristic engine scoring perimeter breach proximity, dwell time, and behavior urgency (0–100).",
    tech: "Heuristic Scoring Engine",
  },
  {
    step: "06",
    name: "ALERT",
    role: "Real-Time Event Dispatch",
    detail: "Sub-second event generation with snapshot evidence dispatching to monitoring dashboards and endpoints.",
    tech: "WebSockets / Async Dispatch",
  },
  {
    step: "07",
    name: "ACTION",
    role: "Operator Response & Logging",
    detail: "Automated event archiving, audit trail recording, and security personnel verification.",
    tech: "SQLite / Event Log / Dashboard",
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
    stage: "Stage 1",
    title: "Foundational Vision & Detection Engine",
    focus: "Single-camera YOLO inference & baseline tracking",
    description:
      "Engineered core object detection pipeline on edge hardware. Implemented bounding box filtering, spatial centroids, and basic movement tracking.",
    deliverables: [
      "YOLO-based human & object detection",
      "Centroid tracking algorithm",
      "Threshold-based loitering triggers",
    ],
  },
  {
    stage: "Stage 2",
    title: "Zone Monitoring & Dynamic Risk Engine",
    focus: "Polygon geofencing & composite threat calculation",
    description:
      "Introduced user-definable polygon zones (restricted, perimeter, neutral) with dwell-time counters and risk calculation based on trajectory vectors.",
    deliverables: [
      "Interactive polygon zone drawing",
      "Dwell time & proximity risk scoring",
      "Automated snapshot capture upon breach",
    ],
  },
  {
    stage: "Stage 2.7",
    title: "Digital Perimeter & Multi-Camera Sync",
    focus: "Perimeter boundary intelligence & multi-stream handling",
    description:
      "Enhanced camera multi-threading, optimized frame buffer queues to eliminate frame drops, and introduced multi-zone perimeter breach escalation.",
    deliverables: [
      "Multi-threaded RTSP video capture",
      "Digital Perimeter Phases 1–3 enhancements",
      "Sub-second alert trigger latency",
    ],
  },
  {
    stage: "Explorations",
    title: "Domain Adaptations: ElderCare & M.A.R.S.",
    focus: "Assistive fall monitoring & mobile edge surveillance",
    description:
      "Applied the CUSTOS vision engine to specialized domains: ElderCare (pose-based fall and inactivity detection) and M.A.R.S. (mobile autonomous reconnaissance system).",
    deliverables: [
      "CUSTOS ElderCare fall-detection prototype",
      "CUSTOS M.A.R.S. mobile edge sensor integration",
      "Domain-specific heuristic tuning",
    ],
  },
];
