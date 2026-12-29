export interface SkillCategory {
  id: string;
  name: string;
  note?: string;
  items: string[];
}

/**
 * Organized skills data — reflecting confirmed technologies and disciplines.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    items: ["Java", "Python", "C", "JavaScript", "PHP"],
  },
  {
    id: "frontend",
    name: "Frontend Development",
    items: ["HTML", "CSS", "JavaScript", "Responsive Web Interfaces", "UI Implementation"],
  },
  {
    id: "backend",
    name: "Backend Development",
    items: ["Node.js", "Express.js", "PHP", "Full Stack Application Architecture"],
  },
  {
    id: "databases",
    name: "Databases",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "dev-tools",
    name: "Development Tools",
    items: ["Git & GitHub", "Vercel Deployment"],
  },
  {
    id: "video-photo-editing",
    name: "Video & Photo Editing",
    items: [
      "Premiere Pro",
      "Filmora",
      "CapCut",
      "Photoshop",
      "Lightroom",
      "Color Grading",
    ],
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
