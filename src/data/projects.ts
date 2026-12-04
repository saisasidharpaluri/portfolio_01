export type ProjectCategory = "AI & ML" | "Systems" | "Data" | "Security";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  date: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  results: { value: string; label: string }[];
  stack: string[];
  github: string;
  demo?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "triton-rt-engine",
    title: "Triton Real-Time Engine",
    tagline: "High-throughput AI inference serving",
    category: "Systems",
    date: "August 2026",
    featured: true,
    summary:
      "A model-serving framework that runs quantized INT8/FP16 models through TensorRT, with dynamic batching, pinned CUDA memory, and REST/gRPC gateways.",
    highlights: [
      "Executes quantized deep-learning models directly through TensorRT and ONNX IR instead of high-level wrappers, cutting latency from 80 ms to 25 ms (3.2×).",
      "Fault-tolerant, thread-safe dynamic-batching request queues in C++ and Python asyncio raise GPU compute utilization by 55% and scale a single node past 1,200 requests/s.",
      "Page-locked CUDA memory pools (cudaMallocHost) and OS-level IPC reduce page-fault overhead during host-to-device tensor transfers.",
      "gRPC and REST servers built on Protobufs make it easy to deploy models to different client environments.",
      "Benchmarks compare latency, throughput, GPU memory use, and output similarity across precision modes.",
    ],
    results: [
      { value: "3.2×", label: "lower latency (80 → 25 ms)" },
      { value: "1,200+", label: "requests/s on one node" },
      { value: "+55%", label: "GPU compute utilization" },
    ],
    stack: ["C++", "Python", "PyTorch", "ONNX", "TensorRT", "CUDA", "Triton Inference Server", "FastAPI", "gRPC", "Protobufs", "Docker"],
    github: "https://github.com/saisasidharpaluri/triton-rt-engine",
  },
  {
    slug: "vision-rag-engine",
    title: "Multimodal Vision RAG Engine",
    tagline: "Search and question answering over documents and images",
    category: "AI & ML",
    date: "July 2026",
    featured: true,
    summary:
      "An end-to-end pipeline that searches multi-page PDFs and images, then streams grounded answers from a vision-language model.",
    highlights: [
      "Combines LLaVA / Qwen-VL vision-language models with CLIP embeddings for visual question answering and multi-page PDF parsing.",
      "Hybrid retrieval pairs Qdrant dense vectors with BM25 keyword search, fused with Reciprocal Rank Fusion (k=60), cutting retrieval latency by 42% to 38.4 ms.",
      "Sub-5 ms LRU/Redis query-vector caching and FastAPI WebSocket streaming keep time-to-first-token under 200 ms.",
      "A Celery + Redis + PyMuPDF task queue processes multi-page documents concurrently, reducing ingestion time by 38%.",
      "A React and Tailwind CSS dashboard shows retrieval and generation timing for each query.",
    ],
    results: [
      { value: "38.4 ms", label: "retrieval latency (−42%)" },
      { value: "<200 ms", label: "time to first token" },
      { value: "−38%", label: "document ingestion time" },
    ],
    stack: ["Python", "PyTorch", "CLIP", "BM25", "Qdrant", "FastAPI", "vLLM", "Celery", "Redis", "PyMuPDF", "React", "Tailwind CSS"],
    github: "https://github.com/saisasidharpaluri/vision-rag-engine",
  },
  {
    slug: "sentinel-pay",
    title: "Sentinel Pay",
    tagline: "A deterministic safety layer for AI-agent payments",
    category: "AI & ML",
    date: "September 2026",
    featured: true,
    summary:
      "A control plane that sits between an AI agent's payment request and settlement, using deterministic policy checks instead of trusting the model.",
    highlights: [
      "Turns natural-language payment requests into structured intents with the Vercel AI SDK. Model parsing is kept separate from payment execution.",
      "Deterministic guardrails check amount, recipient, rolling spend, request velocity, and adversarial instructions before anything settles.",
      "Each request is routed to simulated settlement, human review, or a block. A deterministic fallback parser keeps the flow working if the model is unavailable.",
      "Decision traces show the extracted intent and every policy check behind an outcome, so each decision is auditable.",
      "Designed around explicit interfaces, data contracts, and fallback plans for edge-case failures. Claude Code and GitHub Copilot were used to speed up implementation.",
    ],
    results: [
      { value: "5", label: "deterministic guardrail checks" },
      { value: "3", label: "outcomes: settle, review, block" },
      { value: "Traced", label: "every decision is auditable" },
    ],
    stack: ["TypeScript", "Next.js", "Vercel AI SDK", "Vercel AI Gateway", "AI Agents"],
    github: "https://github.com/saisasidharpaluri/sentinal-pay",
    demo: "https://sentinal-pay-taupe.vercel.app",
    note: "Settlement is simulated. No real funds move.",
  },
  {
    slug: "georisk-spark",
    title: "GeoRisk-Spark",
    tagline: "Big-data pipeline for risk-aware maritime routing",
    category: "Data",
    date: "October 2026",
    featured: true,
    summary:
      "A four-person big-data project that turns synthetic vessel telemetry and marine hazard alerts into risk-aware route comparisons.",
    highlights: [
      "A parallelized PySpark pipeline replays vessel events and matches them to hazard alerts using H3 spatial indexing.",
      "Structured analytical outputs and logs are written to Parquet for fast downstream queries.",
      "Produces risk and density metrics, delay estimates, and route comparisons, shown in a Streamlit dashboard.",
      "Risk-density metrics and route comparisons can be exported to Power BI, Tableau, and Excel for stakeholder analysis.",
    ],
    results: [
      { value: "4", label: "person team project" },
      { value: "H3", label: "spatial indexing for hazard matching" },
      { value: "Parquet", label: "columnar analytics output" },
    ],
    stack: ["Python", "PySpark", "SQL", "H3", "PyArrow", "Parquet", "Streamlit"],
    github: "https://github.com/saisasidharpaluri/GeoRisk-BDA-Project",
    note: "Runs on synthetic data. Spark and MLlib run locally; no cloud resources are deployed.",
  },
  {
    slug: "inspectx-guard-engine",
    title: "InspectX Guard Engine",
    tagline: "Security scanning dashboard with AI-assisted auto-patching",
    category: "Security",
    date: "June 2026",
    featured: false,
    summary:
      "A NextGenHacks hackathon project that runs SAST, DAST, IaC, and dependency CVE scans, then helps fix what it finds.",
    highlights: [
      "SAST engine walks the Python AST to catch SQL injection and flags high-entropy secrets using Shannon entropy.",
      "Scans JavaScript/TypeScript for XSS patterns, HTTP headers for DAST, and Dockerfiles, Compose files, and .env files for infrastructure issues.",
      "An AI assistant backed by Gemini 2.5 Flash and NVIDIA NIM (Llama 3.3 70B) explains threats and drives an auto-patching loop that writes fixes to disk.",
      "Dashboard maps findings to OWASP Top 10 categories, and a GitHub Actions workflow fails builds when vulnerabilities are detected.",
    ],
    results: [
      { value: "4", label: "scan types: SAST, DAST, IaC, CVE" },
      { value: "2", label: "LLM backends" },
      { value: "CI", label: "GitHub Actions merge gate" },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "Vite", "Gemini", "NVIDIA NIM", "GitHub Actions"],
    github: "https://github.com/saisasidharpaluri/inspectX-NextGenHacks",
  },
  {
    slug: "ai-driver-assistance",
    title: "AI Driver Assistance System",
    tagline: "Driver and road monitoring for edge devices",
    category: "AI & ML",
    date: "November 2025",
    featured: false,
    summary:
      "An integrated driver-assistance prototype combining drowsiness detection, lane-curvature analysis, and traffic-sign recognition, targeting Raspberry Pi 5.",
    highlights: [
      "Detects drowsiness from eye and mouth aspect ratios, yawn counts, and head-down posture.",
      "Classifies traffic signs with a GTSRB-trained MobileNetV2 converted to TensorFlow Lite for edge inference.",
      "Estimates lane curvature to detect sharp turns and fuses it with sign recognition.",
      "A Pygame dashboard overlays results and plays audio alerts, with worker threads keeping the UI responsive.",
    ],
    results: [
      { value: "EAR + MAR", label: "blink and yawn detection" },
      { value: "TFLite", label: "MobileNetV2 for edge inference" },
      { value: "Pi 5", label: "target platform" },
    ],
    stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow Lite", "MobileNetV2", "Pygame", "Raspberry Pi"],
    github: "https://github.com/saisasidharpaluri/ai_driver_assistance_system",
  },
  {
    slug: "nethunter",
    title: "NetHunter",
    tagline: "Network vulnerability scanner with a live dashboard",
    category: "Security",
    date: "December 2025",
    featured: false,
    summary:
      "A full-stack scanner that wraps Nmap behind a FastAPI backend and a Next.js dashboard for host discovery, port scanning, and scan history.",
    highlights: [
      "Quick, Standard, and Intense scan profiles, including OS, version, and script detection.",
      "Strict validation of IP addresses and CIDR ranges before any scan runs.",
      "Scan history is stored in SQLite and results can be exported as JSON reports.",
      "Dark-mode dashboard visualizes open ports and services.",
    ],
    results: [
      { value: "3", label: "scan profiles" },
      { value: "SQLite", label: "persistent scan history" },
      { value: "JSON", label: "report export" },
    ],
    stack: ["Python", "FastAPI", "Next.js", "Tailwind CSS", "Nmap", "SQLite"],
    github: "https://github.com/saisasidharpaluri/network_vulnerability_scanner-nethunter",
  },
  {
    slug: "phishguard-hybrid",
    title: "PhishGuard Hybrid",
    tagline: "Phishing and spam detection from text and URL signals",
    category: "Security",
    date: "December 2025",
    featured: false,
    summary:
      "A dual-dataset machine-learning engine that combines email-content analysis with URL feature analysis to score phishing and spam risk.",
    highlights: [
      "TF-IDF vectorization over 33,000+ Enron emails, plus engineered features from 11,000+ phishing and legitimate websites.",
      "Compares Random Forest and linear SVM models and selects the better one.",
      "A Flask dashboard returns a security score and threat level for pasted emails or URLs, running fully offline.",
    ],
    results: [
      { value: "33k+", label: "emails used for TF-IDF" },
      { value: "11k+", label: "website records for URL features" },
      { value: "95–97%", label: "typical accuracy (repo README)" },
    ],
    stack: ["Python", "Flask", "scikit-learn", "NLTK", "pandas"],
    github: "https://github.com/saisasidharpaluri/AI-powered_phishing_and_spam_detection_engine",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
