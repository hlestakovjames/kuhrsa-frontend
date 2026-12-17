import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function PastEventsPage() {
  const events = await getPublicEvents(true);
  return (
    <>
      <PageHero eyebrow="Events" title="Past events" description="Explore completed KUHRSA events and activities from the association's official event archive." image="/images/kuhrsa/general/HR.jpeg" imageAlt="KUHRSA community" />
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Event history</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">Previous KUHRSA experiences.</h2>
          {events.length ? <div className="mt-10 space-y-4">{events.map((event, index) => (
            <Link key={event.id} href={`/events/${event.publicSlug}`} className="group flex items-center gap-5 rounded-3xl bg-[#F4FAFC] p-6 ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#BFF2F8] text-sm font-black text-[#168DB8]">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0 flex-1"><p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? (event.kind === "ACTIVITY" ? "Activity" : "Event")}</p><h3 className="mt-2 text-xl font-black text-[#0B2633]">{event.title}</h3><p className="mt-1 text-xs text-black/50">{formatPublicEventDate(event.startsAt)}</p></div>
              <span className="font-bold text-[#F700BA]">View →</span>
            </Link>
          ))}</div> : <p className="mt-8 rounded-2xl bg-[#F4FAFC] p-7 text-sm text-black/55">No completed events have been published to the archive yet.</p>}
        </div>
      </section>
    </>
  );
}
