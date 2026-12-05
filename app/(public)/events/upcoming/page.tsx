import Link from "next/link";
import PageHero from "@/components/site/PageHero";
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
          {events.length ? <div className="mt-10 grid gap-6 md:grid-cols-2">{events.map((event) => (
            <Link key={event.id} href={`/events/${event.publicSlug}`} className="rounded-3xl bg-[#F4FAFC] p-7 ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-lg">
              {event.coverImageUrl ? <div role="img" aria-label={event.title} className="mb-5 aspect-[16/9] rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url("${event.coverImageUrl}")` }} /> : null}
              <p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? (event.kind === "ACTIVITY" ? "Activity" : "Event")}</p>
              <h3 className="mt-3 text-2xl font-black text-[#0B2633]">{event.title}</h3>
              <p className="mt-3 text-sm leading-7 text-black/60">{event.publicSummary ?? event.description ?? "Official KUHRSA event details."}</p>
              <p className="mt-4 text-xs font-bold text-black/50">{formatPublicEventDate(event.startsAt)} · {event.venue?.name ?? "Venue to be announced"}</p>
            </Link>
          ))}</div> : <p className="mt-8 rounded-2xl bg-[#F4FAFC] p-7 text-sm text-black/55">No upcoming events have been published yet.</p>}
          <Link href="/events/calendar" className="mt-8 inline-flex rounded-full bg-[#168DB8] px-6 py-3 font-bold text-white">Event Calendar</Link>
        </div>
      </section>
    </>
  );
}
