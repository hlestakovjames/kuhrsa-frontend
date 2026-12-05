import Link from "next/link";
import PageHero from "@/components/site/PageHero";

type PublicEvent = {
  id: string;
  publicSlug: string | null;
  title: string;
  publicSummary: string | null;
  description: string | null;
  category: string | null;
  coverImageUrl: string | null;
  isFeatured: boolean;
  kind: "EVENT" | "ACTIVITY";
  startsAt: string;
  endsAt: string;
  venue: { name: string; location: string | null } | null;
};

async function getPublishedEvents(): Promise<PublicEvent[]> {
  const apiUrl = (process.env.KUHRSA_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\\/+$/, "");
  try {
    const response = await fetch(`${apiUrl}/public/events`, { cache: "no-store" });
    if (!response.ok) return [];
    const rows = await response.json();
    return Array.isArray(rows) ? rows.filter((event: PublicEvent) => event.publicSlug) : [];
  } catch {
    return [];
  }
}

function eventDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Nairobi" }).format(new Date(value));
}

export default async function EventsPage() {
  const events = await getPublishedEvents();
  const featured = events.filter((event) => event.isFeatured);
  const upcoming = events.filter((event) => !event.isFeatured);

  return (
    <>
      <PageHero
        eyebrow="KUHRSA Events & Activities"
        title="Connect, participate and grow together."
        description="Discover officially published KUHRSA events, activities and opportunities to learn, connect and participate."
        image="/images/kuhrsa/general/HR_KSU.jpeg"
        imageAlt="KUHRSA students attending an event"
      />
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          {featured.length > 0 ? (
            <>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Featured</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">Highlighted KUHRSA experiences.</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {featured.map((event) => (
                  <Link key={event.id} href={`/events/${event.publicSlug}`} className="rounded-3xl bg-[#F4FAFC] p-7 ring-1 ring-black/10 transition hover:-translate-y-1 hover:shadow-lg">
                    <p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? (event.kind === "ACTIVITY" ? "Activity" : "Event")}</p>
                    {event.coverImageUrl ? <div role="img" aria-label={event.title} className="mb-5 aspect-[16/9] rounded-2xl bg-cover bg-center" style={{ backgroundImage: `url("${event.coverImageUrl}")` }} /> : null}
                    <h3 className="mt-3 text-2xl font-black text-[#0B2633]">{event.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-black/60">{event.publicSummary ?? event.description ?? "Official KUHRSA event details."}</p>
                    <p className="mt-5 text-xs font-bold text-black/50">{eventDate(event.startsAt)} · {event.venue?.name ?? "Venue to be announced"}</p>
                    <span className="mt-6 inline-block font-bold text-[#F700BA]">View details →</span>
                  </Link>
                ))}
              </div>
            </>
          ) : null}

          <div className="mt-12">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">Published events and activities</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight text-[#0B2633]">What’s coming up.</h2>
            {events.length === 0 ? (
              <div className="mt-8 rounded-3xl bg-[#F4FAFC] p-8 ring-1 ring-black/10">
                <h3 className="text-xl font-black text-[#0B2633]">No upcoming events have been published yet.</h3>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-black/60">New KUHRSA events and activities will appear here once they have been approved and published by the organizing team.</p>
              </div>
            ) : (
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {upcoming.map((event) => (
                  <Link key={event.id} href={`/events/${event.publicSlug}`} className="rounded-2xl border border-black/10 p-6 transition hover:border-[#168DB8] hover:shadow-md">
                    <p className="text-xs font-black uppercase tracking-wider text-[#168DB8]">{event.category ?? (event.kind === "ACTIVITY" ? "Activity" : "Event")}</p>
                    {event.coverImageUrl ? <div role="img" aria-label={event.title} className="mb-4 aspect-[16/9] rounded-xl bg-cover bg-center" style={{ backgroundImage: `url("${event.coverImageUrl}")` }} /> : null}
                    <h3 className="mt-3 text-xl font-black text-[#0B2633]">{event.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-black/60">{event.publicSummary ?? event.description ?? "Official KUHRSA event details."}</p>
                    <p className="mt-4 text-xs font-bold text-black/50">{eventDate(event.startsAt)} · {event.venue?.name ?? "Venue to be announced"}</p>
                    <span className="mt-5 inline-block text-sm font-bold text-[#F700BA]">Explore event →</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
