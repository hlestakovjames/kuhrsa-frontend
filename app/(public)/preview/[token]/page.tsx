import { notFound } from "next/navigation";
import Image from "next/image";
import PageHero from "@/components/site/PageHero";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PreviewSection = {
  heading?: unknown;
  body?: unknown;
  imageUrl?: unknown;
  imageAlt?: unknown;
};

type CmsPreview = {
  title: string;
  slug: string;
  introduction: string | null;
  sections: PreviewSection[];
  seoTitle: string | null;
  seoDescription: string | null;
  heroImageUrl: string | null;
  heroImageAlt: string | null;
  revisionNumber: number;
  preview: true;
};

async function getPreview(token: string): Promise<CmsPreview | null> {
  const apiUrl = process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
  try {
    const response = await fetch(
      `${apiUrl}/cms/public/preview/${encodeURIComponent(token)}`,
      { cache: "no-store", headers: { "Cache-Control": "no-store" } },
    );
    if (!response.ok) return null;
    return await response.json() as CmsPreview;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const page = await getPreview(token);
  return {
    title: page?.seoTitle || page?.title || "KUHRSA page preview",
    description: page?.seoDescription || page?.introduction || "Private KUHRSA CMS preview.",
    robots: { index: false, follow: false, noarchive: true, nosnippet: true },
  };
}

export default async function CmsPagePreview({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const page = await getPreview(token);
  if (!page) notFound();

  const sections = Array.isArray(page.sections) ? page.sections : [];
  return (
    <>
      <div className="border-b border-amber-200 bg-amber-50 px-5 py-3 text-center text-xs font-bold text-amber-900">
        PRIVATE REVIEW PREVIEW · Revision {page.revisionNumber} · Not published
      </div>
      <PageHero
        eyebrow="KUHRSA · Page preview"
        title={page.title}
        description={page.introduction || undefined}
        image={page.heroImageUrl || "/images/kuhrsa/general/HR.jpeg"}
        imageAlt={page.heroImageAlt || "KUHRSA community"}
      />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-5 py-12 lg:px-8 lg:py-16">
          {sections.length === 0 ? (
            <p className="rounded-2xl bg-[#F4FAFC] p-6 text-sm leading-7 text-black/55">
              This draft does not contain any page sections yet.
            </p>
          ) : sections.map((section, index) => {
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
