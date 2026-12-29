export type VideoCategory = "content-creator-tutor" | "video-editor";
export type VideoFormat = "standard" | "short";

export interface PortfolioVideo {
  id: string;
  videoId: string;
  category: VideoCategory;
  format: VideoFormat;
  /** Neutral label kept for reference. */
  label: string;
  /** Verified display title. */
  title?: string;
  /** Clean canonical YouTube URL without tracking query parameters. */
  canonicalUrl: string;
  /** Exact source URL recorded from links.txt for traceability. */
  sourceUrl: string;
}

/**
 * All 19 globally unique YouTube videos extracted from links.txt.
 */
export const videos: PortfolioVideo[] = [
  // =========================================================================
  // CONTENT CREATOR & TUTOR — Standard Videos (8)
  // =========================================================================
  {
    id: "cct-std-01",
    videoId: "-dlpOnAYS58",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 01",
    title: "How to Lock/Encrypt your pendrive",
    canonicalUrl: "https://youtu.be/-dlpOnAYS58",
    sourceUrl: "https://youtu.be/-dlpOnAYS58?si=ooYOMbInMR0-QWHP",
  },
  {
    id: "cct-std-02",
    videoId: "Z-ho9hVPg74",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 02",
    title: "Exams without stress",
    canonicalUrl: "https://youtu.be/Z-ho9hVPg74",
    sourceUrl: "https://youtu.be/Z-ho9hVPg74?si=0n5YD1VcHCpg_Ba6",
  },
  {
    id: "cct-std-03",
    videoId: "BiYT5IgtnmY",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 03",
    title: "Can we actually delete data, from secondary memories?",
    canonicalUrl: "https://youtu.be/BiYT5IgtnmY",
    sourceUrl: "https://youtu.be/BiYT5IgtnmY?si=OxM35hV1J93eWwnN",
  },
  {
    id: "cct-std-04",
    videoId: "SYS_WFnqfwM",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 04",
    title: "A/L Networking question",
    canonicalUrl: "https://youtu.be/SYS_WFnqfwM",
    sourceUrl: "https://youtu.be/SYS_WFnqfwM?si=eqvp9vwEroW2Ake4",
  },
  {
    id: "cct-std-05",
    videoId: "jyzPrveRk8U",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 05",
    title: "Python MCQ discussion",
    canonicalUrl: "https://youtu.be/jyzPrveRk8U",
    sourceUrl: "https://youtu.be/jyzPrveRk8U?si=qR3MSVBaCpICgbOE",
  },
  {
    id: "cct-std-06",
    videoId: "FgroycsTHp0",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 06",
    title: "Boolean laws explained",
    canonicalUrl: "https://youtu.be/FgroycsTHp0",
    sourceUrl: "https://youtu.be/FgroycsTHp0?si=nqGU8cV4x5TT8zuF",
  },
  {
    id: "cct-std-07",
    videoId: "6ghN6c-CWhM",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 07",
    title: "A/L Networking question (VLSM)",
    canonicalUrl: "https://youtu.be/6ghN6c-CWhM",
    sourceUrl: "https://youtu.be/6ghN6c-CWhM?si=L2rKhQVJt3EailK7",
  },
  {
    id: "cct-std-08",
    videoId: "UP2rTGslptY",
    category: "content-creator-tutor",
    format: "standard",
    label: "Educational Video 08",
    title: "O/L ICT Paper discussion",
    canonicalUrl: "https://youtu.be/UP2rTGslptY",
    sourceUrl: "https://youtu.be/UP2rTGslptY?si=boHCGh0rAMjCqTP6",
  },

  // =========================================================================
  // CONTENT CREATOR & TUTOR — YouTube Shorts (7)
  // =========================================================================
  {
    id: "cct-short-01",
    videoId: "NNgu99wzm3c",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 01",
    title: "1080P 720P ? What is P means?",
    canonicalUrl: "https://youtube.com/shorts/NNgu99wzm3c",
    sourceUrl: "https://youtube.com/shorts/NNgu99wzm3c?si=nzI4Yt2GUWBukymN",
  },
  {
    id: "cct-short-02",
    videoId: "XLH1vqLHhhQ",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 02",
    title: "Mb/s vs MB/s",
    canonicalUrl: "https://youtube.com/shorts/XLH1vqLHhhQ",
    sourceUrl: "https://youtube.com/shorts/XLH1vqLHhhQ?si=hWoYlRvtpw6vSnn-",
  },
  {
    id: "cct-short-03",
    videoId: "4MDAE4MYkmg",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 03",
    title: "FAT, exFAT, NTFS",
    canonicalUrl: "https://youtube.com/shorts/4MDAE4MYkmg",
    sourceUrl: "https://youtube.com/shorts/4MDAE4MYkmg?si=SBEfghbKoqmRwbvM",
  },
  {
    id: "cct-short-04",
    videoId: "fncqT9-N-PI",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 04",
    title: "Lossy compression methods",
    canonicalUrl: "https://youtube.com/shorts/fncqT9-N-PI",
    sourceUrl: "https://youtube.com/shorts/fncqT9-N-PI?si=lYC51Sc9GYbFHckL",
  },
  {
    id: "cct-short-05",
    videoId: "4rdWRssir3E",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 05",
    title: "Data deletion logic",
    canonicalUrl: "https://youtube.com/shorts/4rdWRssir3E",
    sourceUrl: "https://youtube.com/shorts/4rdWRssir3E?si=JZaW8pvfY1OUOrD5",
  },
  {
    id: "cct-short-06",
    videoId: "wCGpVmLXyGU",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 06",
    title: "Handbreak software",
    canonicalUrl: "https://youtube.com/shorts/wCGpVmLXyGU",
    sourceUrl: "https://youtube.com/shorts/wCGpVmLXyGU?si=I7gN6XA__qT7uPDT",
  },
  {
    id: "cct-short-07",
    videoId: "TtXt5mEBj4Y",
    category: "content-creator-tutor",
    format: "short",
    label: "Educational Short 07",
    title: "Python flow chart",
    canonicalUrl: "https://youtube.com/shorts/TtXt5mEBj4Y",
    sourceUrl: "https://youtube.com/shorts/TtXt5mEBj4Y?si=bQS0twd31fQ9IIK6",
  },

  // =========================================================================
  // VIDEO EDITOR — Standard Editing Samples (2)
  // =========================================================================
  {
    id: "ve-std-01",
    videoId: "8KkpiJ7A0So",
    category: "video-editor",
    format: "standard",
    label: "Editing Sample 01",
    canonicalUrl: "https://youtu.be/8KkpiJ7A0So",
    sourceUrl: "https://youtu.be/8KkpiJ7A0So?si=RUWcSs_eAyc_4iz3",
  },
  {
    id: "ve-std-02",
    videoId: "dgBuOfEeC-k",
    category: "video-editor",
    format: "standard",
    label: "Editing Sample 02",
    canonicalUrl: "https://youtu.be/dgBuOfEeC-k",
    sourceUrl: "https://youtu.be/dgBuOfEeC-k?si=rrQo-jD9RKRNI1gt",
  },

  // =========================================================================
  // VIDEO EDITOR — YouTube Shorts (2)
  // =========================================================================
  {
    id: "ve-short-01",
    videoId: "7f9e9hPx9uY",
    category: "video-editor",
    format: "short",
    label: "Editing Short 01",
    canonicalUrl: "https://youtube.com/shorts/7f9e9hPx9uY",
    sourceUrl: "https://youtube.com/shorts/7f9e9hPx9uY?si=AgktCfSuQ6beV0_E",
  },
  {
    id: "ve-short-02",
    videoId: "1OPCk8vk1_8",
    category: "video-editor",
    format: "short",
    label: "Editing Short 02",
    canonicalUrl: "https://youtube.com/shorts/1OPCk8vk1_8",
    sourceUrl: "https://youtube.com/shorts/1OPCk8vk1_8?si=JazL_3xBfz7J5S1v",
  },
];

export const getVideosByCategory = (category: VideoCategory) =>
  videos.filter((video) => video.category === category);
