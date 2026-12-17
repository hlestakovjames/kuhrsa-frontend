import { notFound } from "next/navigation";
import type { Metadata } from "next";
import GalleryCollectionRenderer from "@/components/gallery/GalleryCollectionRenderer";
import { getGalleryCollection } from "@/lib/gallery";
import { createShareMetadata } from "@/lib/seo/shareMetadata";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const gallery = await getGalleryCollection(slug);
  if (!gallery) return {};
  return createShareMetadata({
    title: gallery.title,
    description: gallery.description || "Explore KUHRSA gallery moments.",
    path: `/gallery/${gallery.slug}`,
    image: gallery.coverImageUrl || gallery.items.find(item => item.kind === "IMAGE")?.publicUrl || "/images/kuhrsa/general/STUDENTS.jpeg",
    type: "website",
  });
}

export default async function GalleryAlbumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const gallery = await getGalleryCollection(slug);
  if (!gallery) notFound();
  return <GalleryCollectionRenderer gallery={gallery}/>;
}
