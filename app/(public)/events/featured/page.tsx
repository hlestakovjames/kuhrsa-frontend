import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { formatPublicEventDate, getPublicEvents } from "@/lib/publicEvents";

export default async function FeaturedEventsPage() {
  const events = (await getPublicEvents()).filter((event) => event.isFeatured);
  return (
    <>
      <PageHero eyebrow="Events" title="Featured events" description="Explore events highlighted by KUHRSA for their relevance, impact and opportunities for member participation." image="/images/kuhrsa/general/STD@HRSA.jpeg" imageAlt="KUHRSA event" />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Featured</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">Events to keep on your radar.</h2>
          {events.length ? <div className="mt-10 grid gap-7 lg:grid-cols-2">{events.map((event) => (
            <Link key={event.id} href={`/events/${event.publicSlug}`} className="group rounded-3xl bg-[#F4FAFC] p-7 ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-xl">
              {event.coverImageUrl ? <div role="img" aria-label={event.title} className="mb-5 aspect-[16/9] rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url("${event.coverImageUrl}")` }} /> : null}
              <p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? "Featured event"}</p>
              <h3 className="mt-3 text-2xl font-black text-[#0B2633]">{event.title}</h3>
              <p className="mt-4 text-xs font-bold text-black/50">{formatPublicEventDate(event.startsAt)}</p>
            </Link>
          ))}</div> : <p className="mt-8 rounded-2xl bg-[#F4FAFC] p-7 text-sm text-black/55">No events have been selected as featured yet.</p>}
        </div>
      </section>
    </>
  );
}
