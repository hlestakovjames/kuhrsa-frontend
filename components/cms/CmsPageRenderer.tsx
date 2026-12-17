import Image from "next/image";
import PageHero from "@/components/site/PageHero";

export type CmsPagePreviewContent = {
  title: string;
  slug: string;
  introduction: string | null;
  sections: Array<Record<string, unknown>>;
  seoTitle: string | null;
  seoDescription: string | null;
  heroImageUrl: string | null;
  heroImageAlt: string | null;
};

function stringValue(value: unknown) {
  return typeof value === "string" ? value : "";
}

export default function CmsPageRenderer({ page }: { page: CmsPagePreviewContent }) {
  const sections = Array.isArray(page.sections) ? page.sections : [];

  return (
    <>
      <PageHero
        eyebrow="KUHRSA"
        title={page.title}
        description={page.introduction || undefined}
        image={page.heroImageUrl || "/images/kuhrsa/general/HR.jpeg"}
        imageAlt={page.heroImageAlt || page.title}
      />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-5 py-12 lg:px-8 lg:py-16">
          {sections.length === 0 ? (
            <p className="rounded-2xl bg-[#F4FAFC] p-6 text-sm leading-7 text-black/55">
              This page does not contain any sections yet.
            </p>
          ) : sections.map((section, index) => {
            const heading = stringValue(section.heading ?? section.title);
            const body = stringValue(section.body ?? section.content ?? section.description);
            const imageUrl = stringValue(section.imageUrl ?? section.image);
            const imageAlt = stringValue(section.imageAlt ?? section.imageAltText) || heading || page.title;
            if (!heading && !body && !imageUrl) return null;

            return (
              <section key={String(section.id ?? index)} className="grid gap-6 rounded-3xl bg-[#F4FAFC] p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
                <div>
                  {heading && <h2 className="text-2xl font-black tracking-tight text-[#0B2633] sm:text-3xl">{heading}</h2>}
                  {body && <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-black/65 sm:text-base">{body}</p>}
                </div>
                {imageUrl && (
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                    <Image src={imageUrl} alt={imageAlt} fill unoptimized sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
