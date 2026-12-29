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
  /** Marks clearly labelled placeholder slots awaiting real project data. */
  isPlaceholder: boolean;
}

/**
 * Software projects data — edit this file to showcase real projects.
 * No project details, repositories, or live demos have been fabricated.
 * Replace each placeholder entry with your real project title, summary,
 * tech stack, screenshot path, GitHub repository URL, and optional live URL.
 */
export const projects: ProjectItem[] = [
  {
    id: "project-slot-01",
    slotLabel: "SLOT 01",
    title: "Featured Project Placeholder",
    description:
      "Replace this placeholder in src/data/projects.ts with your project overview, problem solved, and key implementation highlights.",
    tags: ["Full Stack", "Add Stack Tags"],
    githubUrl: null,
    liveUrl: null,
    imageSrc: null,
    isPlaceholder: true,
  },
  {
    id: "project-slot-02",
    slotLabel: "SLOT 02",
    title: "Featured Project Placeholder",
    description:
      "Add a second software development project here along with its repository URL, live deployment link, and thumbnail screenshot.",
    tags: ["Web Application", "Add Stack Tags"],
    githubUrl: null,
    liveUrl: null,
    imageSrc: null,
    isPlaceholder: true,
  },
  {
    id: "project-slot-03",
    slotLabel: "SLOT 03",
    title: "Featured Project Placeholder",
    description:
      "Add a third featured build—such as a university project, tool, or educational platform—by editing src/data/projects.ts.",
    tags: ["Software Engineering", "Add Stack Tags"],
    githubUrl: null,
    liveUrl: null,
    imageSrc: null,
    isPlaceholder: true,
  },
];
