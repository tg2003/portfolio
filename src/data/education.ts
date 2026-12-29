export interface EducationEntry {
  id: string;
  institution: string;
  program: string;
  /** Optional period — leave null if you prefer not to display dates yet. */
  period: string | null;
  type: "Education" | "Experience";
  summary: string;
}

/**
 * Education & experience timeline entries.
 * Do not add invented dates or roles — update this array whenever ready.
 */
export const educationTimeline: EducationEntry[] = [
  {
    id: "university-of-ruhuna",
    institution: "University of Ruhuna",
    program: "B.ICT (Hons.) Undergraduate",
    period: null,
    type: "Education",
    summary:
      "Pursuing an Honours degree in Information and Communication Technology, focusing on full stack software development alongside educational content creation and media work.",
  },
  {
    id: "motivit-initiative",
    institution: "MotivIT",
    program: "ICT Educator & Content Creator",
    period: null,
    type: "Experience",
    summary:
      "Web Development, Software Development, Creating ICT and related educational content, and YouTube learning resources to support students through the MotivIT initiative.",
  },
];
