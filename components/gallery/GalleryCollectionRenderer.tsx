import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import ShareButtons from "@/components/site/ShareButtons";

export type GalleryCollectionItem = {
  mediaAssetId: string;
  fileName?: string;
  kind: "IMAGE" | "VIDEO";
  publicUrl: string;
  caption?: string | null;
  altText?: string | null;
};

export type GalleryCollectionContent = {
  title: string;
  slug: string;
  description?: string | null;
  category?: string | null;
  coverImageUrl?: string | null;
  coverImageAlt?: string | null;
  featured?: boolean;
  items: GalleryCollectionItem[];
};

export default function GalleryCollectionRenderer({ gallery, previewMode = false }: { gallery: GalleryCollectionContent; previewMode?: boolean }) {
  const cover = gallery.coverImageUrl || gallery.items.find(item => item.kind === "IMAGE")?.publicUrl || "/images/kuhrsa/general/STUDENTS.jpeg";
  return (
    <>
      <PageHero
        eyebrow={gallery.category || "KUHRSA Gallery"}
        title={gallery.title}
        description={gallery.description || "Explore moments from the KUHRSA community."}
        image={cover}
        imageAlt={gallery.coverImageAlt || gallery.title}
        unoptimized
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          {gallery.items.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.items.map((item, index) => (
                <figure key={item.mediaAssetId || `${item.publicUrl}-${index}`} className="overflow-hidden rounded-[1.75rem] bg-[#F4FAFC] ring-1 ring-black/5">
                  {item.kind === "VIDEO" ? (
                    <video controls preload="metadata" className="aspect-square w-full bg-black object-contain" src={item.publicUrl}>
                      Your browser does not support embedded video.
                    </video>
                  ) : (
                    <div className="relative aspect-square">
                      <Image src={item.publicUrl} alt={item.altText || item.caption || `${gallery.title} image ${index + 1}`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  {item.caption && <figcaption className="px-4 py-3 text-sm leading-6 text-black/65">{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] bg-[#F4FAFC] p-10 text-center">
              <h2 className="text-2xl font-black text-[#0B2633]">This collection is being prepared.</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">Please check back for the published gallery.</p>
            </div>
          )}
          {!previewMode && <ShareButtons title={gallery.title} url={`/gallery/${gallery.slug}`} label="Share this gallery" /> }
        </div>
      </section>
      <section className="bg-[#F4FAFC]">
        <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
          <Link href="/gallery" className="inline-flex rounded-full bg-white px-6 py-3 font-bold text-[#0B2633] ring-1 ring-black/10">Back to Gallery</Link>
        </div>
      </section>
    </>
  );
}
