export const dynamic = "force-dynamic";
export const revalidate = 0;

import GalleryCategoryLanding from "@/components/gallery/GalleryCategoryLanding";

export default function GalleryCommunityPage() {
  return <GalleryCategoryLanding title="KUHRSA Community" description="Explore moments featuring students, members, leaders and the wider KUHRSA community." category="Community" image="/images/kuhrsa/general/STUDENTS.jpeg" imageAlt="KUHRSA student community"/>;
}
