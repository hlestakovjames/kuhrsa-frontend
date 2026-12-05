import PageHero from "@/components/site/PageHero";
import PublicContentCard from "@/components/site/PublicContentCard";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function FeaturedEventsPage() {
  const events = (await getPublicEvents()).filter((event) => event.isFeatured);
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Featured events"
        description="Explore events highlighted by KUHRSA for their relevance, impact and opportunities for member participation."
        image="/images/kuhrsa/general/STD@HRSA.jpeg"
        imageAlt="KUHRSA event"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Featured</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">Events to keep on your radar.</h2>
          </div>
          {events.length ? (
            <div className="mt-10 grid gap-7 lg:grid-cols-3">
              {events.map((event) => (
                <PublicContentCard
                  key={event.id}
                  href={`/events/${event.publicSlug}`}
                  title={event.title}
                  category={event.category ?? "KUHRSA Event"}
                  description={event.publicSummary ?? event.description}
                  image={event.coverImageUrl}
                  meta={formatPublicEventDate(event.startsAt)}
                  featured
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-[2rem] bg-[#F4FAFC] p-7 text-sm text-black/55 ring-1 ring-black/10">No events have been selected as featured yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
