export const experience = [
  {
    company: "Tecdatum Infoservices Pvt. Ltd.",
    role: "AI / Machine Learning Software Engineering Intern",
    location: "Hyderabad, Telangana",
    period: "May 2026 – July 2026",
    metrics: [
      { value: "68%", label: "lower inference latency" },
      { value: "95%", label: "accuracy maintained" },
      { value: "10,000+", label: "daily inference runs" },
    ],
    bullets: [
      "Engineered a modular, object-oriented Python architecture and a Docker-based deployment pipeline for an Automatic Number Plate Recognition (ANPR) system on industrial NVIDIA Jetson Nano edge devices, handling 10,000+ daily inference runs.",
      "Built a custom TensorRT pipeline to compile and run YOLOv8 models, managing low-level GPU memory allocation and isolated asynchronous execution contexts to cut inference latency by 68% while maintaining 95% accuracy.",
      "Designed a geospatial routing engine with OSMnx and NetworkX that models street grids across 50+ sq. km, using a custom pruned Dijkstra search to truncate invalid branches.",
      "Worked in Scrum with a cross-functional team of 8 engineers using JIRA, with Git/GitHub, automated testing, CI/CD, and refactoring of legacy modules.",
    ],
    stack: ["Python", "TensorRT", "YOLOv8", "Docker", "NVIDIA Jetson Nano", "OSMnx", "NetworkX", "Git"],
  },
] as const;

export const education = {
  school: "Indian Institute of Information Technology & Management, Gwalior",
  degree: "B.Tech in Computer Science and Engineering",
  period: "June 2023 – Expected May/June 2027",
  location: "Gwalior, Madhya Pradesh",
  coursework: [
    "Data Structures & Algorithms",
    "Design & Analysis of Algorithms",
    "Operating Systems",
    "Database Management (DBMS)",
    "Computer Networks",
    "Object-Oriented Programming",
    "Cryptography & Network Security",
    "Software Engineering",
    "Statistical Modelling",
    "Probability & Statistics",
  ],
} as const;

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "C / C++", "TypeScript", "JavaScript (ES6+)", "Java", "SQL", "HTML", "CSS"],
  },
  {
    title: "AI / ML & Data",
    items: [
      "PyTorch",
      "LLMs",
      "AI Agents",
      "RAG Pipelines",
      "Prompt Engineering",
      "Fine-Tuning",
      "Model Evaluation",
      "Information Retrieval",
      "PySpark",
      "Parquet",
      "Data Pipelines",
    ],
  },
  {
    title: "Inference & Systems",
    items: [
      "TensorRT",
      "CUDA",
      "Triton Inference Server",
      "vLLM",
      "ONNX",
      "gRPC",
      "Protobufs",
      "Docker",
      "Distributed Systems",
      "Systems Design",
      "REST APIs",
      "AWS / GCP",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Android Development", "UI Interactions", "App Performance"],
  },
  {
    title: "Practices & Tools",
    items: ["Agile / Scrum", "JIRA", "Git / GitHub", "CI/CD", "Automated Testing", "Refactoring", "Debugging", "Clean Code"],
  },
] as const;

export const achievements = [
  { value: "AIR 8741", label: "JEE Mains 2023", detail: "Top 0.8% of 1.2M+ candidates" },
  { value: "1801", label: "CodeChef peak rating", detail: "Active competitive programmer" },
  { value: "1787", label: "LeetCode peak rating", detail: "Global contest rating" },
  { value: "9+ yrs", label: "Karate black belt", detail: "30+ tournaments, Gold / Silver / Bronze medalist" },
] as const;

export const certifications = [
  "Google Cloud Gen AI Academy, APAC Edition",
  "Google Cybersecurity Professional Certificate",
  "IBM Cybersecurity Fundamentals",
] as const;

export const leadership = [
  {
    title: "Student Activity Council (Cultural)",
    points: [
      "Coordinated the IPL Auction and Pictionary events for Aurora, the university's annual cultural fest.",
      "Spearheaded 10+ Orientation Week events, improving student satisfaction scores by 15%.",
    ],
  },
  {
    title: "Athletics",
    points: [
      "Black Belt in Karate with 9+ years of training and 30+ tournament appearances.",
      "Trained competitive swimmer.",
    ],
  },
] as const;

export const resumes = [
  {
    title: "AI Engineer",
    focus: "Applied AI, multimodal retrieval, and product engineering.",
    file: "/resume-ai-engineer.pdf",
    tags: ["PyTorch", "RAG", "LLMs"],
  },
  {
    title: "AI Inference Engineer",
    focus: "Model serving, quantization, and GPU performance.",
    file: "/resume-ai-inference.pdf",
    tags: ["TensorRT", "Triton", "C++ / CUDA"],
  },
  {
    title: "Software Engineer",
    focus: "Full-stack systems, backend engineering, and data.",
    file: "/resume-software-engineer.pdf",
    tags: ["TypeScript", "Python", "Systems"],
  },
] as const;
