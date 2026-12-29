import type { Metadata } from "next";
import "./globals.css";
import { CursorGlow } from "@/components/CursorGlow";

export const metadata: Metadata = {
  title: "Tharinda Gimhana — Full Stack Developer, Educator & Video Editor",
  description:
    "Personal portfolio of Tharinda Gimhana — B.ICT (Hons.) undergraduate at the University of Ruhuna, Full Stack Developer, ICT Educator & Content Creator (MotivIT), and Video Editor.",
  keywords: [
    "Tharinda Gimhana",
    "Full Stack Developer",
    "University of Ruhuna",
    "ICT Educator",
    "MotivIT",
    "Content Creator",
    "Video Editor",
  ],
  authors: [{ name: "Tharinda Gimhana" }],
  openGraph: {
    title: "Tharinda Gimhana — Portfolio",
    description:
      "Full Stack Developer, Content Creator & ICT Educator (MotivIT), and Video Editor.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tharinda Gimhana — Portfolio",
    description:
      "Full Stack Developer, Content Creator & ICT Educator (MotivIT), and Video Editor.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700;800;900&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-charcoal text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-orange-primary focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
