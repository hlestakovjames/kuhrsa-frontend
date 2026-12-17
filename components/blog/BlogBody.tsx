import Image from "next/image";
import type { BlogBodyBlock } from "@/lib/blog";

export default function BlogBody({
  blocks,
}: {
  blocks: BlogBodyBlock[];
}) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-[#0B2633] prose-p:leading-8 prose-p:text-black/75">
      {blocks.map((block, index) => {
        const type = String(block.type ?? "PARAGRAPH").toUpperCase();
        const text = String(
          block.body ?? block.text ?? block.content ?? block.value ?? "",
        );

        if (type === "IMAGE") {
          const src = String(block.mediaRef ?? block.url ?? "");
          if (!src) return null;

          return (
            <figure key={index} className="my-10">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={src}
                  alt={String(
                    block.altText ?? block.alt ?? "KUHRSA article image",
                  )}
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              {block.caption && (
                <figcaption>{String(block.caption)}</figcaption>
              )}
            </figure>
          );
        }

        if (type === "HEADING") {
          return <h2 key={index}>{String(block.heading ?? text)}</h2>;
        }

        if (type === "QUOTE") {
          return <blockquote key={index}>{text}</blockquote>;
        }

        if (type === "LIST") {
          return (
            <ul key={index}>
              {text.split("\\n").map((item, itemIndex) =>
                item.trim() ? <li key={itemIndex}>{item.trim()}</li> : null,
              )}
            </ul>
          );
        }

        if (!text) return null;
        return <p key={index}>{text}</p>;
      })}
    </div>
  );
}
