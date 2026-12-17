import GalleryCategoryLanding from "@/components/gallery/GalleryCategoryLanding";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function GalleryEventsPage() {
  return <GalleryCategoryLanding title="Events" description="Explore visual memories from KUHRSA events and organized experiences." category="Events" image="/images/kuhrsa/general/STD@HRSA.jpeg" imageAlt="KUHRSA event"/>;
}
