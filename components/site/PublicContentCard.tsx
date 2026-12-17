import Image from "next/image";
import Link from "next/link";

type PublicContentCardProps = {
  href: string;
  title: string;
  category?: string | null;
  description?: string | null;
  image?: string | null;
  meta?: string | null;
  featured?: boolean;
};

export default function PublicContentCard({
  href,
  title,
  category,
  description,
  image,
  meta,
  featured = false,
}: PublicContentCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[2rem] bg-[#F4FAFC] ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl"
    >
      {image ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            unoptimized={image.startsWith("http")}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="p-7">
        <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.14em]">
          {category ? <span className="text-[#168DB8]">{category}</span> : null}
          {featured ? <span className="text-[#CE26A4]">Featured</span> : null}
        </div>
        <h3 className="mt-3 text-2xl font-black tracking-tight text-[#0B2633]">{title}</h3>
        {description ? <p className="mt-3 text-sm leading-7 text-black/60">{description}</p> : null}
        {meta ? <p className="mt-4 text-xs font-bold text-black/50">{meta}</p> : null}
        <span className="mt-6 inline-block font-bold text-[#F700BA] transition group-hover:translate-x-1">
          Explore → 
        </span>
      </div>
    </Link>
  );
}
