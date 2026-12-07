import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "../../../data/posts";
import type { Metadata } from "next";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug}));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 pt-10 pb-16">
      <Link href="/blog" className="text-xs text-emerald-400 hover:underline font-semibold">
        ← Back to All Guides
      </Link>

      <header className="mt-4 mb-8">
        <div className="text-xs text-slate-400 mb-2">
          {post.date} • {post.readTime}
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
          {post.title}
        </h1>
      </header>

      <div className="space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed bg-[#131A2A] border border-slate-800 p-6 sm:p-8 rounded-2xl">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-sm font-bold text-white mb-3">Ready to hide your private video or file right now?</p>
          <Link href="/" className="inline-block bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-sm transition">
            🛡️ Try HideFileOnline Free Tool
          </Link>
        </div>
      </div>
    </article>
  );
}
