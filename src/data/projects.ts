export interface ProjectItem {
  id: string;
  slotLabel: string;
  title: string;
  description: string;
  tags: string[];
  /** Leave null until the actual repository URL is provided. */
  githubUrl: string | null;
  /** Leave null until the actual live demo URL is provided. */
  liveUrl: string | null;
  /** Optional path under /public/images/ once screenshots are provided. */
  imageSrc: string | null;
  /** Optional footer caption shown when no external links are attached. */
  metaNote?: string;
  /** Marks clearly labelled placeholder slots awaiting real project data. */
  isPlaceholder: boolean;
}

/**
 * Software projects data — edit this file to showcase real projects.
 */
export const projects: ProjectItem[] = [
  {
    id: "interlink",
    slotLabel: "FULL STACK PLATFORM",
    title: "Interlink — Internship Coordination Portal",
    description:
      "Full-stack internship coordination platform uniting institutions, supervisors, students, and employers in one centralized system. Features verification and approval workflows, five role-based JWT dashboards, CV uploads, daily progress logbooks, vacancy matching, and an admin audit trail—engineered across 6 Agile Scrum sprints.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Vercel", "Suga Cloud"],
    githubUrl: "https://github.com/tg2003/InterLink-",
    liveUrl: "https://inter-link-xi.vercel.app/",
    imageSrc: "/images/projects/interlink.jpg",
    isPlaceholder: false,
  },
  {
    id: "viskam-flora",
    slotLabel: "E-COMMERCE WEB APP",
    title: "Viskam Flora",
    description:
      "Responsive, framework-free e-commerce web application built and deployed live through AI-assisted engineering workflows—pairing Gemini for frontend UI/UX with Claude for backend logic and MySQL database architecture.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "AI-Assisted"],
    githubUrl: "https://github.com/tg2003/ViskamFlora",
    liveUrl: null,
    imageSrc: "/images/projects/viskam-flora.jpg",
    isPlaceholder: false,
  },
  {
    id: "flappy-bird-java",
    slotLabel: "GAME DEVELOPMENT",
    title: "Flappy Bird (Java)",
    description:
      "Classic arcade game recreation engineered in Java to master real-time game loop mechanics, object-oriented architecture, collision detection, and responsive event handling.",
    tags: ["Java", "OOP", "Event Handling", "Game Logic"],
    githubUrl: "https://github.com/tg2003/FlappyBird",
    liveUrl: null,
    imageSrc: "/images/projects/flappy-bird-java.jpg",
    isPlaceholder: false,
  },
];
