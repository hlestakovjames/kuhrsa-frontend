import { notFound } from "next/navigation";
import PageHero from "@/components/site/PageHero";

export const dynamicParams = true;
export const revalidate = 60;

type PublishedSection = {
  heading?: unknown;
  body?: unknown;
};

type CmsPublishedPage = {
  title: string;
  slug: string;
  introduction: string | null;
  sections: PublishedSection[];
  seoTitle: string | null;
  seoDescription: string | null;
};

async function getPublishedPage(slug: string): Promise<CmsPublishedPage | null> {
  const apiUrl = process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
  const organizationCode = process.env.CMS_ORGANIZATION_CODE;
  if (!organizationCode) return null;
  try {
    const response = await fetch(
      `${apiUrl}/cms/public/pages/${encodeURIComponent(organizationCode)}/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return null;
    return await response.json() as CmsPublishedPage;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) return { title: "KUHRSA" };
  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription || page.introduction || undefined,
  };
}

export default async function CmsPublishedPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPublishedPage(slug);
  if (!page) notFound();

  const sections = Array.isArray(page.sections) ? page.sections : [];
  return (
    <>
      <PageHero
        eyebrow="KUHRSA"
        title={page.title}
        description={page.introduction || undefined}
        image="/images/kuhrsa/general/HR.jpeg"
        imageAlt="KUHRSA community"
      />
      <div className="bg-white">
        <div className="mx-auto max-w-7xl space-y-8 px-5 py-12 lg:px-8 lg:py-16">
          {sections.map((section, index) => {
            const heading = typeof section.heading === "string" ? section.heading : "";
            const body = typeof section.body === "string" ? section.body : "";
            if (!heading && !body) return null;
            return (
              <section key={index} className="rounded-3xl bg-[#F4FAFC] p-6 sm:p-8">
                {heading && <h2 className="text-2xl font-black tracking-tight text-[#0B2633] sm:text-3xl">{heading}</h2>}
                {body && <p className="mt-4 whitespace-pre-wrap text-sm leading-8 text-black/65 sm:text-base">{body}</p>}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
