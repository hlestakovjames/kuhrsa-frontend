import Image from "next/image";
import Link from "next/link";
import type { GalleryCollection } from "@/lib/gallery";

export default function GalleryCollectionCard({ gallery }: { gallery: GalleryCollection }) {
  const image = gallery.coverImageUrl || gallery.items.find(item => item.kind === "IMAGE")?.publicUrl || "/images/kuhrsa/general/STUDENTS.jpeg";
  return (
    <Link href={`/gallery/${gallery.slug}`} className="group overflow-hidden rounded-[2rem] bg-[#F4FAFC] ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={image} alt={gallery.coverImageAlt || gallery.title} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105"/>
      </div>
      <div className="p-7">
        {gallery.category && <p className="text-xs font-black uppercase tracking-[0.14em] text-[#168DB8]">{gallery.category}</p>}
        <h2 className="mt-3 text-2xl font-black text-[#0B2633]">{gallery.title}</h2>
        {gallery.description && <p className="mt-3 line-clamp-3 text-sm leading-7 text-black/60">{gallery.description}</p>}
        <span className="mt-6 inline-block font-bold text-[#F700BA] transition group-hover:translate-x-1">Open Album →</span>
      </div>
    </Link>
  );
}
