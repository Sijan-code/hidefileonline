export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-hide-private-videos-in-pdf-on-mobile",
    title: "How to Hide Private Videos Inside a Normal PDF on Mobile (2026 Guide)",
    description: "Learn how to disguise secret videos inside a readable PDF document without any vault app. 100% browser-based and compression-proof.",
    date: "December 8, 2026",
    readTime: "4 min read",
    content: [
      "Traditional vault apps and calculator lockers are easily spotted by anyone checking your phone. A far smarter approach is file camouflage—hiding your private video inside a completely normal, readable PDF document.",
      "Unlike photos, which get compressed when shared on WhatsApp or Messenger, PDF documents preserve every single byte of hidden data forever.",
      "With HideFileOnline, your video is encrypted locally in your browser using AES-256 encryption and injected behind a real study notes PDF. Even if someone opens the PDF, they only see normal text.",
      "To unlock your video later, simply upload the PDF back into HideFileOnline and enter your password or secret recovery answer."
    ],
  },
  {
    slug: "send-secret-videos-on-whatsapp-without-compression",
    title: "How to Send Secret Videos on WhatsApp Without Losing Quality or Detection",
    description: "Discover why sending hidden files disguised as a PDF prevents WhatsApp compression and keeps your media completely private.",
    date: "December 8, 2026",
    readTime: "3 min read",
    content: [
      "Whenever you send an image normally on WhatsApp, the app compresses it and strips away hidden metadata or steganography payloads.",
      "By disguising your secret video or ZIP bundle inside a PDF using HideFileOnline, you can share it directly as a Document on WhatsApp, Telegram, or Google Drive.",
      "Because messaging apps never alter PDF structures, your encrypted video arrives 100% intact and can be unlocked on any device years later."
    ],
  },
  {
    slug: "zero-knowledge-client-side-encryption-explained",
    title: "Why Zero-Knowledge Browser Encryption is Safer Than Cloud Vaults",
    description: "Understand how client-side Web Crypto API protects your files without ever uploading them to a server.",
    date: "December 8, 2026",
    readTime: "5 min read",
    content: [
      "Most online file lockers ask you to create an account and upload your personal videos to their cloud servers—creating a massive privacy risk if their server is ever breached.",
      "HideFileOnline operates with a strict Zero-Knowledge architecture. All AES-256 encryption happens directly inside your device RAM.",
      "Your password and secret recovery answer are never sent over the internet, ensuring that only you can ever unlock your files."
    ],
  },
];
