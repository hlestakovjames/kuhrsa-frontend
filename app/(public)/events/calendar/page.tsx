import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function EventCalendarPage() {
  const events = await getPublicEvents();
  return (
    <>
      <PageHero eyebrow="Events" title="Event calendar" description="Keep track of officially published KUHRSA events and discover opportunities to participate." image="/images/kuhrsa/general/HR_KSU.jpeg" imageAlt="KUHRSA students" />
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] bg-[#F4FAFC] p-7 ring-1 ring-black/10 md:p-10">
            <div className="flex flex-col gap-3 border-b border-black/10 pb-6 md:flex-row md:items-end md:justify-between">
              <div><p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">KUHRSA Calendar</p><h2 className="mt-3 text-3xl font-black">Upcoming schedule</h2></div>
              <Link href="/events/upcoming" className="inline-flex w-fit rounded-full bg-[#168DB8] px-5 py-2.5 text-sm font-bold text-white">Upcoming Events</Link>
            </div>
            {events.length ? <div className="mt-4 divide-y divide-black/10">{events.map((event) => (
              <Link key={event.id} href={`/events/${event.publicSlug}`} className="group flex flex-col gap-3 py-6 transition md:flex-row md:items-center md:justify-between">
                <div><p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? (event.kind === "ACTIVITY" ? "Activity" : "Event")}</p><h3 className="mt-2 text-xl font-black text-[#0B2633]">{event.title}</h3><p className="mt-1 text-xs text-black/50">{event.venue?.name ?? "Venue to be announced"}</p></div>
                <span className="font-bold text-[#F700BA]">{formatPublicEventDate(event.startsAt)} →</span>
              </Link>
            ))}</div> : <p className="mt-6 text-sm text-black/50">No events have been published to the KUHRSA calendar yet.</p>}
          </div>
          <Link href="/events/past" className="mt-8 inline-flex rounded-full bg-[#F700BA] px-6 py-3 font-bold text-white">Past Events</Link>
        </div>
      </section>
    </>
  );
}
