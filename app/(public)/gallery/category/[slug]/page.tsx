export const dynamic = "force-dynamic";
export const revalidate = 0;

import { notFound } from "next/navigation";
import GalleryCategoryLanding from "@/components/gallery/GalleryCategoryLanding";

const categoryData = {
  events: { title: "Event Albums", description: "Visual memories from KUHRSA events and organized occasions.", category: "Events", image: "/images/kuhrsa/general/STD@HRSA.jpeg" },
  activities: { title: "Activity Albums", description: "Visual memories from KUHRSA activities and initiatives.", category: "Activities", image: "/images/kuhrsa/general/STD@KISII.jpeg" },
  leadership: { title: "Leadership Albums", description: "Albums featuring student leadership and representation.", category: "Leadership", image: "/images/kuhrsa/general/STD@HRSA.jpeg" },
  academic: { title: "Academic Albums", description: "Academic sessions, student development and learning-related memories.", category: "Academic", image: "/images/kuhrsa/general/HR_KSU.jpeg" },
  community: { title: "Community Albums", description: "Students, members and KUHRSA community moments.", category: "Community", image: "/images/kuhrsa/general/STUDENTS.jpeg" },
  general: { title: "General Albums", description: "General KUHRSA visual memories.", category: "General", image: "/images/kuhrsa/general/HR.jpeg" },
};

export default async function GalleryCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryData[slug as keyof typeof categoryData];
  if (!category) notFound();
  return <GalleryCategoryLanding title={category.title} description={category.description} category={category.category} image={category.image} imageAlt={category.title}/>;
}
