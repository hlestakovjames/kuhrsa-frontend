import Image from "next/image";
import Link from "next/link";

import {
  formatPublishedDate,
  type BlogPost,
} from "@/lib/blog";

export default function BlogPostGrid({
  posts,
  emptyMessage = "More stories coming soon.",
}: {
  posts: BlogPost[];
  emptyMessage?: string;
}) {
  if (!posts.length) {
    return (
      <div className="rounded-[2rem] bg-[#F4FAFC] p-10 text-center ring-1 ring-black/10">
        <h2 className="text-2xl font-black">{emptyMessage}</h2>
        <Link
          href="/blog"
          className="mt-6 inline-flex rounded-full bg-[#168DB8] px-6 py-3 font-bold text-white"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="group overflow-hidden rounded-[2rem] bg-[#F4FAFC] ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              unoptimized
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>

          <div className="p-7">
            <p className="text-xs font-black uppercase tracking-[0.14em] text-[#168DB8]">
              {post.category}
              {post.readingTime ? ` · ${post.readingTime}` : ""}
            </p>
            <h2 className="mt-3 text-xl font-black text-[#0B2633]">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-black/60">
              {post.intro}
            </p>
            <span className="mt-5 inline-block font-bold text-[#F700BA]">
              Read Story →
            </span>
            {post.publishedAt && (
              <p className="mt-3 text-xs text-black/45">
                {formatPublishedDate(post.publishedAt)}
              </p>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
