import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import PublicContentCard from "@/components/site/PublicContentCard";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function EventsPage() {
  const events = await getPublicEvents();
  const featured = events.filter((event) => event.isFeatured);
  const regular = events.filter((event) => !event.isFeatured);

  return (
    <>
      <PageHero
        eyebrow="KUHRSA Events"
        title="Connect, participate and grow together."
        description="Discover officially published KUHRSA events and opportunities to learn, connect and participate."
        image="/images/kuhrsa/general/HR_KSU.jpeg"
        imageAlt="KUHRSA students attending an event"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          {featured.length > 0 ? (
            <>
              <div className="max-w-3xl">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Featured Events</p>
                <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl text-[#0B2633]">Experiences worth highlighting.</h2>
                <p className="mt-5 leading-8 text-black/65">Explore events selected by KUHRSA for their relevance and opportunities for participation.</p>
              </div>
              <div className="mt-10 grid gap-7 lg:grid-cols-3">
                {featured.map((event) => (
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
            </>
          ) : null}
          <div className="mt-14">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Published Events</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl text-[#0B2633]">What’s happening at KUHRSA.</h2>
            </div>
            {events.length ? (
              <div className="mt-10 grid gap-7 md:grid-cols-2">
                {regular.map((event) => (
                  <PublicContentCard
                    key={event.id}
                    href={`/events/${event.publicSlug}`}
                    title={event.title}
                    category={event.category ?? "KUHRSA Event"}
                    description={event.publicSummary ?? event.description}
                    image={event.coverImageUrl}
                    meta={formatPublicEventDate(event.startsAt)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-[2rem] bg-[#F4FAFC] p-8 ring-1 ring-black/10">
                <h3 className="text-xl font-black text-[#0B2633]">No events have been published yet.</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-black/60">New KUHRSA events will appear here once they have been reviewed and published by the organizing team.</p>
              </div>
            )}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/events/upcoming" className="rounded-full bg-[#168DB8] px-6 py-3 font-bold text-white transition hover:bg-[#0B2633]">Upcoming Events</Link>
            <Link href="/events/calendar" className="rounded-full bg-[#F700BA] px-6 py-3 font-bold text-white transition hover:bg-[#CE26A4]">Event Calendar</Link>
            <Link href="/events/past" className="rounded-full bg-[#F4FAFC] px-6 py-3 font-bold text-[#0B2633] ring-1 ring-black/10">Past Events</Link>
          </div>
        </div>
      </section>
    </>
  );
}
