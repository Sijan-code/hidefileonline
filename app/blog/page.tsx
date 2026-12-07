import Link from "next/link";
import { blogPosts } from "../../data/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Guides & File Camouflage Blog",
  description: "Learn how to hide videos in PDFs, encrypt private files locally, and protect your digital privacy without vault apps.",
};

export default function BlogIndexPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 pt-10 pb-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-white mb-2">Privacy & File Camouflage Guides</h1>
        <p className="text-sm text-slate-400">Learn how to keep your personal videos and documents invisible on any device.</p>
      </div>

      <div className="grid gap-5">
        {blogPosts.map((post) => (
          <article key={post.slug} className="bg-[#131A2A] border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-6 transition">
            <div className="flex items-center gap-3 text-xs text-emerald-400 font-semibold mb-2">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <h2 className="text-xl font-bold text-white mb-2">
              <Link href={"/blog/" + post.slug} className="hover:text-emerald-400 transition">
                {post.title}
              </Link>
            </h2>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">{post.description}</p>
            <Link href={"/blog/" + post.slug} className="inline-block text-xs font-bold text-emerald-400 hover:underline">
              Read Full Guide →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}