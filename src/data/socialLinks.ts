export interface SocialLink {
  id: "github" | "linkedin" | "youtube" | "email";
  label: string;
  handle: string;
  url: string;
  description: string;
}

/**
 * Verified profile & contact links.
 * Facebook and TikTok have been removed per final requirements.
 */
export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "tharindagimhana8@gmail.com",
    url: "mailto:tharindagimhana8@gmail.com",
    description: "Direct email inquiry",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "@tg2003",
    url: "https://github.com/tg2003",
    description: "Source code and development profile",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "tharinda-gimhana-b613472b6",
    url: "https://www.linkedin.com/in/tharinda-gimhana-b613472b6",
    description: "Professional background and network",
  },
  {
    id: "youtube",
    label: "YouTube",
    handle: "@motivittg",
    url: "https://www.youtube.com/@motivittg",
    description: "MotivIT educational channel & creative edits",
  },
];

export const getSocialLink = (id: SocialLink["id"]): SocialLink | undefined =>
  socialLinks.find((item) => item.id === id);

/**
 * Optional external contact form endpoint (e.g., Formspree or Web3Forms).
 * Leave null to render a clean links-only contact section without a fake form.
 */
export const contactFormConfig: {
  enabled: boolean;
  endpoint: string | null;
  providerLabel: string;
} = {
  enabled: false,
  endpoint: null,
  providerLabel: "Formspree / Web3Forms",
};
