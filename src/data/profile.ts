export const profile = {
  name: "Sai Sasidhar Paluri",
  initials: "SSP",
  title: "AI & Software Engineer",
  headline: "I build AI systems that are fast, reliable, and ready for production.",
  intro:
    "Final-year computer science student at IIITM Gwalior working across inference optimization, multimodal retrieval, and backend systems. This summer I interned on edge AI at Tecdatum, where a custom TensorRT pipeline cut YOLOv8 latency by 68%.",
  availability: "Open to AI / ML and software engineering roles",
  location: "Gwalior, Madhya Pradesh, India",
  email: "palurisaisasidhar@gmail.com",
  links: {
    github: "https://github.com/saisasidharpaluri",
    linkedin: "https://www.linkedin.com/in/sai-sasidhar-paluri-896b43289/",
    leetcode: "https://leetcode.com/u/0HmlnBA2pz/",
    codechef: "https://www.codechef.com/users/sasidhar_07",
  },
} as const;

export const heroStats = [
  { value: "68%", label: "lower YOLOv8 inference latency", detail: "TensorRT pipeline · Tecdatum" },
  { value: "3.2×", label: "faster model serving", detail: "80 ms → 25 ms · Triton Real-Time Engine" },
  { value: "1,200+", label: "requests per second", detail: "single-node dynamic batching" },
  { value: "1801", label: "peak CodeChef rating", detail: "LeetCode peak 1787" },
] as const;

export const navLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
] as const;
