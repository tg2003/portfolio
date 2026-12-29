export interface SkillCategory {
  id: string;
  name: string;
  note?: string;
  items: string[];
  /** True when specific tools/languages are awaiting confirmation in this file. */
  hasEditablePlaceholder?: boolean;
}

/**
 * Organized skills data — strictly reflecting areas stated in requirements.
 * No skill levels, proficiency percentages, or unverified tools are included.
 * Edit items directly in this file to list specific languages, frameworks,
 * databases, or software you use.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    items: [],
    note: "Add languages you actively code in (via src/data/skills.ts).",
    hasEditablePlaceholder: true,
  },
  {
    id: "frontend",
    name: "Frontend Development",
    items: ["Responsive Web Interfaces", "UI Implementation"],
    note: "Add specific frontend frameworks & libraries here.",
    hasEditablePlaceholder: true,
  },
  {
    id: "backend",
    name: "Backend Development",
    items: ["Full Stack Application Architecture"],
    note: "Add specific backend runtimes & frameworks here.",
    hasEditablePlaceholder: true,
  },
  {
    id: "databases",
    name: "Databases",
    items: [],
    note: "Add databases you work with (via src/data/skills.ts).",
    hasEditablePlaceholder: true,
  },
  {
    id: "dev-tools",
    name: "Development Tools",
    items: ["Git & GitHub", "Vercel Deployment"],
    note: "Add IDEs, design tools, or workflow utilities here.",
    hasEditablePlaceholder: true,
  },
  {
    id: "video-editing",
    name: "Video Editing",
    items: ["Video Editing", "Color Grading"],
    note: "Add editing software you use (e.g., Premiere Pro, DaVinci, CapCut).",
    hasEditablePlaceholder: true,
  },
  {
    id: "content-creation",
    name: "Content Creation",
    items: [
      "Digital Content Creation",
      "Educational Content Creation",
      "Online Seminars",
      "Advanced Level ICT Teaching",
    ],
  },
  {
    id: "photo-editing",
    name: "Photo Editing",
    items: ["Lightroom Photo Editing", "Color Grading"],
    note: "Supporting editing skill (not offered as a photography service).",
  },
  {
    id: "social-media-marketing",
    name: "Social Media & Marketing",
    items: [
      "Social Media Management",
      "Social Media Content Planning",
      "Social Media Strategy",
      "Digital Marketing",
      "Audience Engagement",
      "Online Brand Promotion",
    ],
  },
];
