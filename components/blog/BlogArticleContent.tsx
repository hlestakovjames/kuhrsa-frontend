import Image from "next/image";
import Link from "next/link";

import PageHero from "@/components/site/PageHero";
import BlogBody from "@/components/blog/BlogBody";
import type { BlogPost } from "@/lib/blog";
import { formatPublishedDate } from "@/lib/blog";

export default function BlogArticleContent({ post }: { post: BlogPost }) {
  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.intro}
        image={post.image}
        imageAlt={post.imageAlt}
      />
      <article className="bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.14em]">
            {post.category && <span className="text-[#168DB8]">{post.category}</span>}
            {post.publishedAt && (
              <>
                {post.category && <span className="text-black/30">•</span>}
                <span className="text-black/40">{formatPublishedDate(post.publishedAt)}</span>
              </>
            )}
            {post.readingTime && (
              <>
                {(post.category || post.publishedAt) && <span className="text-black/30">•</span>}
                <span className="text-black/40">{post.readingTime}</span>
              </>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-3 text-sm text-black/60">
            <span>By <strong className="text-[#0B2633]">{post.contributor}</strong></span>
            {post.topic && post.topicSlug && (
              <>
                <span>•</span>
                <Link href={`/blog/topic/${post.topicSlug}`}>{post.topic}</Link>
              </>
            )}
          </div>

          {post.series && post.seriesSlug && (
            <Link href={`/blog/series/${post.seriesSlug}`} className="mt-4 inline-flex rounded-full bg-[#F4FAFC] px-4 py-2 text-xs font-bold text-[#168DB8] ring-1 ring-black/10">
              Series: {post.series}
            </Link>
          )}

          <div className="mt-10 overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[16/9]">
              <Image src={post.image} alt={post.imageAlt} fill priority unoptimized sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />
            </div>
          </div>

          {post.subtitle && <h2 className="mt-10 text-2xl font-bold text-[#0B2633]">{post.subtitle}</h2>}
          <div className="mt-12"><BlogBody blocks={post.content} /></div>
        </div>
      </article>
    </>
  );
}
