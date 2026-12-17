import Image from "next/image";
import PageHero from "@/components/site/PageHero";
import GalleryCollectionCard from "@/components/gallery/GalleryCollectionCard";
import { getGalleryCollections } from "@/lib/gallery";

export default async function GalleryCategoryLanding({ title, description, category, image, imageAlt }: {
  title: string; description: string; category: string; image: string; imageAlt: string;
}) {
  const galleries = await getGalleryCollections(category);
  return (
    <>
      <PageHero eyebrow="Gallery" title={title} description={description} image={image} imageAlt={imageAlt}/>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          {galleries.length ? <div className="grid gap-7 md:grid-cols-2">{galleries.map(gallery=><GalleryCollectionCard key={gallery.slug} gallery={gallery}/>)}</div> : (
            <div className="rounded-[2rem] bg-[#F4FAFC] p-10 text-center ring-1 ring-black/10">
              <h2 className="text-2xl font-black text-[#0B2633]">More albums coming soon.</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">Published KUHRSA collections in this category will appear here.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
