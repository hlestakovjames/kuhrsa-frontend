import { notFound } from "next/navigation";
import type { Metadata } from "next";

import BlogArticleContent from "@/components/blog/BlogArticleContent";
import GalleryCollectionRenderer, { type GalleryCollectionContent } from "@/components/gallery/GalleryCollectionRenderer";
import BannerPreviewRenderer, { type BannerPreviewContent } from "@/components/site/BannerPreviewRenderer";
import CmsPageRenderer, { type CmsPagePreviewContent } from "@/components/cms/CmsPageRenderer";
import type { BlogBodyBlock, BlogPost, BlogTaxonomy } from "@/lib/blog";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

type PreviewContent = Record<string, unknown>;
type PreviewEnvelope = {
  contentType: "PAGE" | "ARTICLE" | "GALLERY" | "BANNER";
  revisionId: string;
  revisionNumber: number;
  expiresAt: string;
  preview: true;
  content: PreviewContent;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function getPreview(token: string): Promise<PreviewEnvelope | null> {
  const apiUrl = (process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "https://api.kuhrsa.nexushubgroup.co.ke").replace(/\/+$/, "");
  try {
    const response = await fetch(
      `${apiUrl}/cms/public/preview/${encodeURIComponent(token)}`,
      { cache: "no-store", headers: { Accept: "application/json", "Cache-Control": "no-store" } },
    );
    if (!response.ok) return null;

    const raw: unknown = await response.json();
    if (!isRecord(raw)) return null;
    const content = isRecord(raw.content) ? raw.content : raw;
    const contentType = raw.contentType === "BANNER"
      ? "BANNER"
      : raw.contentType === "GALLERY"
        ? "GALLERY"
      : raw.contentType === "ARTICLE"
        ? "ARTICLE"
        : raw.contentType === "PAGE" || Array.isArray(content.sections)
          ? "PAGE"
          : Array.isArray(content.body) ? "ARTICLE" : null;

    if (!contentType || typeof content.title !== "string") return null;
    return {
      contentType,
      revisionId: typeof raw.revisionId === "string" ? raw.revisionId : "",
      revisionNumber: typeof raw.revisionNumber === "number" ? raw.revisionNumber : 1,
      expiresAt: typeof raw.expiresAt === "string" ? raw.expiresAt : "",
      preview: true,
      content,
    };
  } catch {
    return null;
  }
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function toPage(content: PreviewContent): CmsPagePreviewContent {
  return {
    title: asString(content.title, "Untitled page"),
    slug: asString(content.slug),
    introduction: typeof content.introduction === "string" ? content.introduction : null,
    sections: Array.isArray(content.sections) ? content.sections.filter(isRecord) : [],
    seoTitle: typeof content.seoTitle === "string" ? content.seoTitle : null,
    seoDescription: typeof content.seoDescription === "string" ? content.seoDescription : null,
    heroImageUrl: typeof content.heroImageUrl === "string" ? content.heroImageUrl : null,
    heroImageAlt: typeof content.heroImageAlt === "string" ? content.heroImageAlt : null,
  };
}

function toBanner(content: PreviewContent): BannerPreviewContent {
  return {
    title: asString(content.title, "KUHRSA banner"),
    eyebrow: typeof content.eyebrow === "string" ? content.eyebrow : null,
    message: asString(content.message),
    mediaUrl: asString(content.mediaUrl),
    mediaAlt: typeof content.mediaAlt === "string" ? content.mediaAlt : null,
    ctaLabel: typeof content.ctaLabel === "string" ? content.ctaLabel : null,
    ctaUrl: typeof content.ctaUrl === "string" ? content.ctaUrl : null,
  };
}

function toGallery(content: PreviewContent): GalleryCollectionContent {
  const items = Array.isArray(content.items) ? content.items.filter(isRecord).map((item, index) => ({
    mediaAssetId: asString(item.mediaAssetId, String(index)),
    fileName: asString(item.fileName),
    kind: item.kind === "VIDEO" ? "VIDEO" as const : "IMAGE" as const,
    publicUrl: asString(item.publicUrl),
    caption: typeof item.caption === "string" ? item.caption : null,
    altText: typeof item.altText === "string" ? item.altText : null,
  })).filter(item => !!item.publicUrl) : [];
  return {
    title: asString(content.title, "KUHRSA Gallery"),
    slug: asString(content.slug),
    description: typeof content.description === "string" ? content.description : null,
    category: typeof content.category === "string" ? content.category : null,
    coverImageUrl: typeof content.coverImageUrl === "string" ? content.coverImageUrl : null,
    coverImageAlt: typeof content.coverImageAlt === "string" ? content.coverImageAlt : null,
    featured: content.featured === true,
    items,
  };
}

function toArticle(content: PreviewContent): BlogPost {
  const taxonomies = Array.isArray(content.taxonomies)
    ? content.taxonomies.filter(isRecord).map((item) => ({
        type: asString(item.type, "TAG") as BlogTaxonomy["type"],
        name: asString(item.name),
        slug: asString(item.slug),
      }))
    : [];
  const taxonomy = (type: BlogTaxonomy["type"]) => taxonomies.find((item) => item.type === type);
  const category = taxonomy("CATEGORY");
  const topic = taxonomy("TOPIC");
  const contributor = taxonomy("CONTRIBUTOR");
  const series = taxonomy("SERIES");
  const publishedAt = null;

  return {
    slug: asString(content.slug),
    title: asString(content.title, "Untitled article"),
    subtitle: typeof content.subtitle === "string" ? content.subtitle : null,
    category: category?.name ?? "KUHRSA Blog",
    categorySlug: category?.slug ?? "",
    topic: topic?.name ?? "",
    topicSlug: topic?.slug ?? "",
    contributor: asString(content.authorName, contributor?.name ?? "KUHRSA Editorial Team"),
    contributorSlug: contributor?.slug ?? "",
    series: series?.name,
    seriesSlug: series?.slug,
    date: "",
    publishedAt,
    readingTime: asString(content.readingTime),
    image: asString(content.coverImageUrl, "/images/kuhrsa/general/STUDENTS.jpeg"),
    imageAlt: asString(content.coverImageAlt, asString(content.title, "KUHRSA article image")),
    intro: asString(content.introduction, asString(content.excerpt)),
    content: Array.isArray(content.body) ? content.body as BlogBodyBlock[] : [],
    featured: content.featured === true,
    editorPick: content.editorPick === true,
    seoTitle: typeof content.seoTitle === "string" ? content.seoTitle : null,
    seoDescription: typeof content.seoDescription === "string" ? content.seoDescription : null,
    taxonomies,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  const preview = await getPreview(token);
  const content = preview?.content;
  return {
    title: asString(content?.seoTitle, asString(content?.title, "KUHRSA content preview")),
    description: asString(content?.seoDescription, asString(content?.introduction, "Private KUHRSA content preview.")),
    robots: { index: false, follow: false, noarchive: true, nosnippet: true },
  };
}

export default async function CmsContentPreview({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const preview = await getPreview(token);
  if (!preview) notFound();

  return (
    <>
      <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-center text-xs font-bold text-amber-900">
        PRIVATE REVIEW PREVIEW · {preview.contentType === "ARTICLE" ? "Article" : preview.contentType === "GALLERY" ? "Gallery" : preview.contentType === "BANNER" ? "Banner" : "Page"} · Revision {preview.revisionNumber} · Not published
      </div>
      {preview.contentType === "PAGE" ? (
        <CmsPageRenderer page={toPage(preview.content)} />
      ) : preview.contentType === "BANNER" ? (
        <BannerPreviewRenderer banner={toBanner(preview.content)} />
      ) : preview.contentType === "GALLERY" ? (
        <GalleryCollectionRenderer gallery={toGallery(preview.content)} previewMode />
      ) : (
        <>
          {preview.content.taxonomySnapshotAvailable === false && (
            <p className="mx-auto max-w-5xl px-5 pt-6 text-sm text-amber-800">
              This saved revision predates taxonomy snapshots. Its original category and topic assignments cannot be verified.
            </p>
          )}
          <BlogArticleContent post={toArticle(preview.content)} />
        </>
      )}
    </>
  );
}
