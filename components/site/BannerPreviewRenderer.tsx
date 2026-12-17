import HeroSlider from "@/components/site/HeroSlider";

export type BannerPreviewContent = {
  title: string;
  eyebrow?: string | null;
  message: string;
  mediaUrl: string;
  mediaAlt?: string | null;
  ctaLabel?: string | null;
  ctaUrl?: string | null;
};

export default function BannerPreviewRenderer({ banner }: { banner: BannerPreviewContent }) {
  return <HeroSlider slides={[{
    image: banner.mediaUrl,
    unoptimized: true,
    imageAlt: banner.mediaAlt || banner.title,
    eyebrow: banner.eyebrow || "KUHRSA",
    title: banner.title,
    description: banner.message,
    ...(banner.ctaLabel && banner.ctaUrl ? { cta: { label: banner.ctaLabel, href: banner.ctaUrl } } : {}),
  }]} />;
}
