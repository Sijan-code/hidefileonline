import StealthTool from "@/components/StealthTool";

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are my private files uploaded to your server?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. HideFileOnline processes everything 100% locally in your browser using AES-256 encryption. Zero files ever leave your device.",
        },
      },
      {
        "@type": "Question",
        name: "Why is hiding videos inside a PDF safer than a photo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Messaging apps like WhatsApp compress photos and strip hidden data, whereas PDF documents are never compressed and preserve hidden encrypted data forever.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pt-10 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
          Hide Secret Videos & Files Inside Normal PDFs or Photos
        </h1>
        <p className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
          🔒 100% Client-Side • Zero Server Upload • Compression-Proof PDF
        </p>
      </div>

      <StealthTool />

      <section className="mt-14 grid sm:grid-cols-3 gap-4">
        <div className="bg-[#131A2A] border border-slate-800 p-5 rounded-xl">
          <h2 className="text-emerald-400 font-bold text-sm mb-1">1. Local AES-256 Lock</h2>
          <p className="text-xs text-slate-400">Encrypted directly in your device RAM with password & secret recovery answer.</p>
        </div>
        <div className="bg-[#131A2A] border border-slate-800 p-5 rounded-xl">
          <h2 className="text-emerald-400 font-bold text-sm mb-1">2. Unbreakable PDF</h2>
          <p className="text-xs text-slate-400">Disguised inside a real readable PDF so WhatsApp or Google Drive never compresses it.</p>
        </div>
        <div className="bg-[#131A2A] border border-slate-800 p-5 rounded-xl">
          <h2 className="text-emerald-400 font-bold text-sm mb-1">3. Private Viewer</h2>
          <p className="text-xs text-slate-400">Play unlocked videos inside your browser without saving them back to your gallery.</p>
        </div>
      </section>

      <section className="mt-12 space-y-3">
        <h2 className="text-xl font-bold text-white text-center mb-4">Frequently Asked Questions</h2>
        <details className="bg-[#131A2A] border border-slate-800 rounded-xl p-4 cursor-pointer">
          <summary className="font-semibold text-sm text-white">Are my private videos uploaded to any server?</summary>
          <p className="text-xs text-slate-400 mt-2">Never. Everything happens offline inside your browser using Web Crypto API.</p>
        </details>
        <details className="bg-[#131A2A] border border-slate-800 rounded-xl p-4 cursor-pointer">
          <summary className="font-semibold text-sm text-white">What if I forget my file password?</summary>
          <p className="text-xs text-slate-400 mt-2">You can unlock your file anytime using your personal secret question answer (favorite place, nickname, or hobby).</p>
        </details>
      </section>
    </div>
  );
}
