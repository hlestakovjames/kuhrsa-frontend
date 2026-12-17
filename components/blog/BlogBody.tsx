import Image from "next/image";
import type { BlogBodyBlock } from "@/lib/blog";

export default function BlogBody({ blocks }: { blocks: BlogBodyBlock[] }) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-[#0B2633] prose-p:leading-8 prose-p:text-black/75">
      {blocks.map((block, index) => {
        const type = String(block.type ?? "PARAGRAPH").toUpperCase();
        const text = String(block.body ?? block.text ?? block.content ?? block.value ?? "");
        const heading = typeof block.heading === "string" ? block.heading.trim() : "";

        if (type === "IMAGE") {
          const src = String(block.mediaRef ?? block.url ?? "");
          if (!src) return null;
          return (
            <figure key={index} className="my-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image src={src} alt={String(block.altText ?? block.alt ?? "KUHRSA article image")} fill unoptimized className="object-cover" />
              </div>
              {block.caption && <figcaption>{String(block.caption)}</figcaption>}
            </figure>
          );
        }

        if (type === "HEADING") return <h2 key={index}>{heading || text}</h2>;
        if (type === "QUOTE") return text ? <blockquote key={index}>{text}</blockquote> : null;
        if (type === "LIST") {
          const items = Array.isArray(block.items) ? block.items : text.split(/\r?\n/);
          return <ul key={index}>{items.map((item, itemIndex) => String(item).trim() ? <li key={itemIndex}>{String(item).trim()}</li> : null)}</ul>;
        }

        const paragraphs = text.split(/\r?\n\s*\r?\n/).map(value => value.trim()).filter(Boolean);
        if (!heading && paragraphs.length === 0) return null;
        return (
          <div key={index}>
            {heading && <h2>{heading}</h2>}
            {paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
          </div>
        );
      })}
    </div>
  );
}
