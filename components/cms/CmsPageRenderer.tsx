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

export default function CmsPageRenderer({ page }: { page: CmsPagePreviewContent }) {
  const sections = Array.isArray(page.sections) ? page.sections : [];

  return (
    <>
      <PageHero
        eyebrow="KUHRSA"
        title={page.title}
        description={page.introduction || undefined}
        image={page.heroImageUrl || "/images/kuhrsa/general/HR.jpeg"}
        imageAlt={page.heroImageAlt || "KUHRSA community"}
      />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-5 py-12 lg:px-8 lg:py-16">
          {sections.map((section, index) => {
            const heading = typeof section.heading === "string" ? section.heading : "";
            const body = typeof section.body === "string" ? section.body : "";
            const imageUrl = typeof section.imageUrl === "string" ? section.imageUrl : "";
            const imageAlt = typeof section.imageAlt === "string" ? section.imageAlt : heading || page.title;
            if (!heading && !body && !imageUrl) return null;
            return (
              <section key={index} className="rounded-3xl bg-[#F4FAFC] p-6 sm:p-8">
                {heading && <h2 className="text-2xl font-black tracking-tight text-[#0B2633] sm:text-3xl">{heading}</h2>}
                {body && <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-black/65 sm:text-base">{body}</p>}
                {imageUrl && <Image src={imageUrl} alt={imageAlt} width={1200} height={675} sizes="(max-width: 1024px) 100vw, 80vw" className="mt-6 max-h-[460px] w-full rounded-2xl object-cover" />}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
