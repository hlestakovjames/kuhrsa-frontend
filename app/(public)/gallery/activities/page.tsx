import GalleryCategoryLanding from "@/components/gallery/GalleryCategoryLanding";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function GalleryActivitiesPage() {
  return <GalleryCategoryLanding title="Activities" description="Browse visual memories from KUHRSA activities and ongoing initiatives." category="Activities" image="/images/kuhrsa/general/STD@KISII.jpeg" imageAlt="KUHRSA activity"/>;
}
