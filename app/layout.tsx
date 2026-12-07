import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://hidefileonline.com"),
  title: {
    default: "HideFileOnline - Hide Secret Videos & Files Inside PDFs or Photos",
    template: "%s | HideFileOnline",
  },
  description: "Hide private videos, audio, PDFs, or apps inside normal readable PDFs or photos using AES-256 encryption. 100% browser-based with zero server uploads.",
  keywords: ["hide file online", "hide video in pdf", "hide video inside image", "image steganography online"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${jakarta.className} bg-[#0B0F19] text-slate-50 min-h-screen flex flex-col justify-between antialiased`}>
        <header className="border-b border-slate-800 bg-[#0B0F19] sticky top-0 z-50">
          <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">🛡️</span>
              <span className="text-xl font-extrabold text-white">HideFile<span className="text-emerald-400">Online</span></span>
            </Link>
            <div className="flex items-center gap-5 text-sm font-medium text-slate-300">
              <Link href="/blog" className="hover:text-emerald-400">Blog</Link>
              <Link href="/download-apk" className="bg-emerald-500 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg text-xs">
                Stealth APK
              </Link>
            </div>
          </nav>
        </header>

        <main className="flex-grow">{children}</main>

        <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-400">
          <p>© 2026 <strong className="text-slate-200">HideFileOnline.com</strong> — Zero-Knowledge Privacy Tool.</p>
        </footer>
      </body>
    </html>
  );
}
