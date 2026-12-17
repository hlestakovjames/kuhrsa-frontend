import "server-only";

import type { GalleryCollectionContent } from "@/components/gallery/GalleryCollectionRenderer";

export type GalleryCollection = GalleryCollectionContent & {
  publishedAt: string | null;
};

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://api.kuhrsa.nexushubgroup.co.ke").replace(/\/+$/, "");
const ORGANIZATION_CODE = "KUHRSA";

async function request(path: string): Promise<unknown> {
  if (!API_URL) throw new Error("The public content service is not configured.");
  const response = await fetch(API_URL + path, { headers: { Accept: "application/json" }, cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Public gallery request failed (${response.status}).`);
  return response.json();
}

function mapGallery(raw: Record<string, unknown>): GalleryCollection {
  const items = Array.isArray(raw.items) ? raw.items.filter((item): item is Record<string, unknown> =>
    typeof item === "object" && item !== null && !Array.isArray(item)
  ).map((item, index) => ({
    mediaAssetId: typeof item.mediaAssetId === "string" ? item.mediaAssetId : String(index),
    fileName: typeof item.fileName === "string" ? item.fileName : "",
    kind: item.kind === "VIDEO" ? "VIDEO" as const : "IMAGE" as const,
    publicUrl: typeof item.publicUrl === "string" ? item.publicUrl : "",
    caption: typeof item.caption === "string" ? item.caption : null,
    altText: typeof item.altText === "string" ? item.altText : null,
  })).filter(item => !!item.publicUrl) : [];

  return {
    title: String(raw.title ?? ""),
    slug: String(raw.slug ?? ""),
    description: typeof raw.description === "string" ? raw.description : null,
    category: typeof raw.category === "string" ? raw.category : null,
    coverImageUrl: typeof raw.coverImageUrl === "string" ? raw.coverImageUrl : null,
    coverImageAlt: typeof raw.coverImageAlt === "string" ? raw.coverImageAlt : null,
    featured: raw.featured === true,
    items,
    publishedAt: typeof raw.publishedAt === "string" ? raw.publishedAt : null,
  };
}

export async function getGalleryCollections(category?: string): Promise<GalleryCollection[]> {
  const params = new URLSearchParams({ organizationCode: ORGANIZATION_CODE });
  if (category?.trim()) params.set("category", category.trim());
  const result = await request(`/cms/public/galleries?${params.toString()}`);
  if (!Array.isArray(result)) throw new Error("The public content service returned an invalid gallery collection.");
  return result.map(item => mapGallery(item as Record<string, unknown>));
}

export async function getGalleryCollection(slug: string): Promise<GalleryCollection | null> {
  const result = await request(`/cms/public/galleries/${encodeURIComponent(slug)}?organizationCode=${ORGANIZATION_CODE}`);
  return result && typeof result === "object" ? mapGallery(result as Record<string, unknown>) : null;
}
