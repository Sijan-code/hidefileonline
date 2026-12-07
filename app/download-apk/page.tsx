import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download HideFileOnline Stealth APK for Android",
  description: "Download the official HideFileOnline Stealth Android APK with App Icon Disguise and Secret Dialer Code (#*#7788#*#) unlock.",
};

export default function DownloadApkPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 pt-10 pb-16 text-center">
      <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold mb-4">
        🤖 Android Exclusive • v1.0 Stealth Edition
      </span>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
        HideFileOnline Stealth APK
      </h1>
      <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mb-8">
        Want the app icon to vanish completely from your home screen? Install our Stealth APK and open it anytime by dialing a secret code on your phone pad.
      </p>

      <div className="bg-[#131A2A] border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-lg mx-auto space-y-5">
        <div className="text-left space-y-3 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>Complete Icon Hide:</strong> Disappears from Home Screen & App Drawer.</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>Secret Dialer Code:</strong> Dial <code className="bg-slate-800 px-1.5 py-0.5 rounded text-emerald-400">*#*#7788#*#*</code> to launch.</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-emerald-400 font-bold">✓</span>
            <span><strong>100% Offline:</strong> Encrypt & hide large videos into PDFs without internet.</span>
          </div>
        </div>

        <a
          href="/HideFileOnline-Stealth.apk"
          download
          className="block w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold py-4 rounded-xl text-sm sm:text-base transition shadow-lg shadow-emerald-500/20"
        >
          ⬇️ Download Stealth APK (12.4 MB)
        </a>
        <p className="text-[11px] text-slate-500">
          Note: Enable &quot;Install from Unknown Sources&quot; in your Android settings if prompted.
        </p>
      </div>
    </div>
  );
}
