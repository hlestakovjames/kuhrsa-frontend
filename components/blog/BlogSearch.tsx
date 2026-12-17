"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { BlogPost } from "@/lib/blog";

export default function BlogSearch({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();

    return posts.filter(
      (post) =>
        !value ||
        [
          post.title,
          post.category,
          post.topic,
          post.contributor,
          post.intro,
        ]
          .join(" ")
          .toLowerCase()
          .includes(value),
    );
  }, [posts, query]);

  return (
    <>
      <label
        htmlFor="blog-search"
        className="text-sm font-black uppercase tracking-[0.16em] text-[#168DB8]"
      >
        Search Stories
      </label>
      <input
        id="blog-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search the KUHRSA Blog..."
        className="mt-3 w-full rounded-2xl border border-black/10 bg-[#F4FAFC] px-5 py-4 text-base outline-none focus:border-[#168DB8]"
      />
      <p className="mt-4 text-sm text-black/45">
        {results.length} {results.length === 1 ? "story" : "stories"} found
      </p>

      <div className="mt-8 grid gap-7 md:grid-cols-2">
        {results.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group overflow-hidden rounded-[2rem] bg-[#F4FAFC] ring-1 ring-black/10"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-black uppercase tracking-[0.14em] text-[#168DB8]">
                {post.category}
              </p>
              <h2 className="mt-3 text-xl font-black">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">
                {post.intro}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {!results.length && (
        <p className="mt-8 text-center">No stories found. Try another keyword.</p>
      )}
    </>
  );
}
