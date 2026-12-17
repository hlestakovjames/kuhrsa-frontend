import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import PublicContentCard from "@/components/site/PublicContentCard";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function UpcomingEventsPage() {
  const events = await getPublicEvents();
  return (
    <>
      <PageHero eyebrow="Events" title="Upcoming events" description="Discover upcoming KUHRSA events and find opportunities to learn, connect and participate." image="/images/kuhrsa/general/HR_KSU.jpeg" imageAlt="KUHRSA students" />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Coming up</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">Join the next KUHRSA experiences.</h2>
          {events.length ? <div className="mt-10 grid gap-7 md:grid-cols-2">{events.map((event) => <PublicContentCard key={event.id} href={`/events/${event.publicSlug}`} title={event.title} category={event.category ?? "KUHRSA Event"} description={event.publicSummary ?? event.description} image={event.coverImageUrl} meta={`${formatPublicEventDate(event.startsAt)} · ${event.venue?.name ?? "Venue to be announced"}`} />)}</div> : <p className="mt-8 rounded-[2rem] bg-[#F4FAFC] p-7 text-sm text-black/55 ring-1 ring-black/10">No upcoming events have been published yet.</p>}
          <Link href="/events/calendar" className="mt-8 inline-flex rounded-full bg-[#168DB8] px-6 py-3 font-bold text-white">Event Calendar</Link>
        </div>
      </section>
    </>
  );
}
