import { notFound } from "next/navigation";
import CmsPageRenderer, { type CmsPagePreviewContent } from "@/components/cms/CmsPageRenderer";

export const dynamicParams = true;
export const revalidate = 60;


async function getPublishedPage(slug: string): Promise<CmsPagePreviewContent | null> {
  const apiUrl = process.env.CMS_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
  const organizationCode = process.env.CMS_ORGANIZATION_CODE ?? "KUHRSA";
  try {
    const response = await fetch(
      `${apiUrl}/cms/public/pages/${encodeURIComponent(organizationCode)}/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } },
    );
    if (!response.ok) return null;
    return await response.json() as CmsPagePreviewContent;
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

  return <CmsPageRenderer page={page} />;
}
