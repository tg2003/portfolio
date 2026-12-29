export interface SocialLink {
  id: "github" | "linkedin" | "youtube" | "facebook" | "tiktok" | "email";
  label: string;
  handle: string;
  url: string;
  description: string;
}

/**
 * Verified profile & social links extracted from links.txt.
 * Note: LinkedIn URL in links.txt lacked the https:// scheme and has been
 * normalized to a valid https:// URL.
 *
 * Add optional profiles (Email, Facebook, TikTok) below once available.
 * Keep individual repository URLs in projects.ts and individual video URLs
 * in videos.ts.
 */
export const socialLinks: SocialLink[] = [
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
  // Optional profiles — uncomment and fill in when ready:
  // {
  //   id: "email",
  //   label: "Email",
  //   handle: "you@example.com",
  //   url: "mailto:you@example.com",
  //   description: "Direct email inquiry",
  // },
  // {
  //   id: "facebook",
  //   label: "Facebook",
  //   handle: "Your Page",
  //   url: "https://facebook.com/your-page",
  //   description: "Community updates and seminars",
  // },
  // {
  //   id: "tiktok",
  //   label: "TikTok",
  //   handle: "@yourhandle",
  //   url: "https://www.tiktok.com/@yourhandle",
  //   description: "Short-form ICT & creative content",
  // },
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
