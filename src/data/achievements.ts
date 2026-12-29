export interface AchievementItem {
  id: string;
  title: string;
  organization?: string;
  year?: string;
  description?: string;
}

/**
 * Achievements data — intentionally empty until verified entries are supplied.
 * Example entry:
 * {
 *   id: "achievement-01",
 *   title: "Achievement Title",
 *   organization: "Issuer / University",
 *   year: "2026",
 *   description: "Short verified summary.",
 * }
 */
export const achievements: AchievementItem[] = [];
