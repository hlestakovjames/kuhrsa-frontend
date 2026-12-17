import "server-only";

export type BlogTaxonomy = {
  type: "CATEGORY" | "TOPIC" | "SERIES" | "CONTRIBUTOR" | "TAG";
  name: string;
  slug: string;
};

export type BlogBodyBlock = {
  type?: string;
  text?: string;
  content?: string;
  value?: string;
  heading?: string;
  body?: string;
  mediaRef?: string;
  url?: string;
  alt?: string;
  altText?: string;
  caption?: string;
  items?: string[];
  [key: string]: unknown;
};

export type BlogPost = {
  slug: string;
  title: string;
  subtitle?: string | null;
  category: string;
  categorySlug: string;
  topic: string;
  topicSlug: string;
  contributor: string;
  contributorSlug: string;
  series?: string;
  seriesSlug?: string;
  date: string;
  publishedAt: string | null;
  readingTime: string;
  image: string;
  imageAlt: string;
  intro: string;
  content: BlogBodyBlock[];
  featured: boolean;
  editorPick: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
  taxonomies: BlogTaxonomy[];
};

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\\/+$/, "");
const ORGANIZATION_CODE = "KUHRSA";

function getEndpoint(path: string) {
  if (!API_URL) {
    throw new Error("The public content service is not configured.");
  }

  return API_URL + path;
}

function mapArticle(raw: Record<string, unknown>): BlogPost {
  const taxonomies = Array.isArray(raw.taxonomies)
    ? (raw.taxonomies as BlogTaxonomy[])
    : [];

  const taxonomy = (type: BlogTaxonomy["type"]) =>
    taxonomies.find((item) => item.type === type);

  const category = taxonomy("CATEGORY");
  const topic = taxonomy("TOPIC");
  const contributor = taxonomy("CONTRIBUTOR");
  const series = taxonomy("SERIES");
  const publishedAt =
    typeof raw.publishedAt === "string" ? raw.publishedAt : null;

  return {
    slug: String(raw.slug ?? ""),
    title: String(raw.title ?? ""),
    subtitle: typeof raw.subtitle === "string" ? raw.subtitle : null,
    category: category?.name ?? "KUHRSA Blog",
    categorySlug: category?.slug ?? "",
    topic: topic?.name ?? "",
    topicSlug: topic?.slug ?? "",
    contributor: String(
      raw.authorName ?? contributor?.name ?? "KUHRSA Editorial Team",
    ),
    contributorSlug: contributor?.slug ?? "",
    series: series?.name,
    seriesSlug: series?.slug,
    date: publishedAt
      ? new Date(publishedAt).getFullYear().toString()
      : "",
    publishedAt,
    readingTime: String(raw.readingTime ?? ""),
    image: String(
      raw.coverImageUrl ?? "/images/kuhrsa/general/STUDENTS.jpeg",
    ),
    imageAlt: String(raw.coverImageAlt ?? raw.title ?? "KUHRSA Blog"),
    intro: String(raw.introduction ?? raw.excerpt ?? ""),
    content: Array.isArray(raw.body)
      ? (raw.body as BlogBodyBlock[])
      : [],
    featured: raw.featured === true,
    editorPick: raw.editorPick === true,
    seoTitle: typeof raw.seoTitle === "string" ? raw.seoTitle : null,
    seoDescription:
      typeof raw.seoDescription === "string" ? raw.seoDescription : null,
    taxonomies,
  };
}

async function request(path: string): Promise<unknown> {
  const response = await fetch(getEndpoint(path), {
    headers: { Accept: "application/json" },
    next: { revalidate: 60 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Public content request failed (${response.status}).`);
  }

  return response.json();
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const result = await request(
    `/cms/public/articles?organizationCode=${ORGANIZATION_CODE}`,
  );

  if (!Array.isArray(result)) {
    throw new Error(
      "The public content service returned an invalid article collection.",
    );
  }

  return result.map((item) => mapArticle(item as Record<string, unknown>));
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const result = await request(
    `/cms/public/articles/${encodeURIComponent(slug)}?organizationCode=${ORGANIZATION_CODE}`,
  );

  return result && typeof result === "object"
    ? mapArticle(result as Record<string, unknown>)
    : null;
}

export async function getBlogTaxonomies(
  type?: BlogTaxonomy["type"],
): Promise<BlogTaxonomy[]> {
  const posts = await getBlogPosts();
  const unique = new Map<string, BlogTaxonomy>();

  for (const post of posts) {
    for (const item of post.taxonomies) {
      if ((!type || item.type === type) && item.slug) {
        unique.set(`${item.type}:${item.slug}`, item);
      }
    }
  }

  return [...unique.values()].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export function filterByTaxonomy(
  posts: BlogPost[],
  type: BlogTaxonomy["type"],
  slug: string,
) {
  return posts.filter((post) =>
    post.taxonomies.some(
      (item) => item.type === type && item.slug === slug,
    ),
  );
}

export function formatPublishedDate(value: string | null) {
  if (!value) return "";

  return new Intl.DateTimeFormat("en-KE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
