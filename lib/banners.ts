import "server-only";
import type { HeroSlide } from "@/components/site/HeroSlider";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://api.kuhrsa.nexushubgroup.co.ke").replace(/\/+$/, "");

export async function getPublicBanners(placement = "HOMEPAGE_HERO"): Promise<HeroSlide[]> {
  try {
    const params = new URLSearchParams({ organizationCode: "KUHRSA", placement });
    const response = await fetch(`${API_URL}/cms/public/banners?${params.toString()}`, { cache: "no-store", headers: { Accept: "application/json" } });
    if (!response.ok) return [];
    const rows: unknown = await response.json();
    if (!Array.isArray(rows)) return [];
    return rows.filter((row): row is Record<string, unknown> => typeof row === "object" && row !== null)
      .map(row => ({
        image: typeof row.image === "string" ? row.image : "",
        unoptimized: true,
        imageAlt: typeof row.imageAlt === 'string' ? row.imageAlt : '',
        eyebrow: typeof row.eyebrow === "string" ? row.eyebrow : "KUHRSA",
        title: typeof row.title === "string" ? row.title : "",
        description: typeof row.message === "string" ? row.message : "",
        cta: typeof row.cta === "object" && row.cta !== null && typeof (row.cta as Record<string, unknown>).label === "string" && typeof (row.cta as Record<string, unknown>).href === "string"
          ? { label: (row.cta as Record<string, string>).label, href: (row.cta as Record<string, string>).href }
          : undefined,
      }))
      .filter(slide => !!slide.image && !!slide.title && !!slide.description);
  } catch {
    return [];
  }
}
