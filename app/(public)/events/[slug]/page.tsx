import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import ShareButtons from "@/components/site/ShareButtons";
import { createShareMetadata } from "@/lib/seo/shareMetadata";

type PublicEvent = {
  id: string;
  publicSlug: string;
  title: string;
  publicSummary: string | null;
  description: string | null;
  category: string | null;
  coverImageUrl: string | null;
  kind: "EVENT" | "ACTIVITY";
  startsAt: string;
  endsAt: string;
  registrationOpensAt: string | null;
  registrationClosesAt: string | null;
  venue: { name: string; location: string | null } | null;
};

async function getEvent(slug: string): Promise<PublicEvent | null> {
  const apiUrl = (process.env.KUHRSA_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\/+$/, "");
  try {
    const response = await fetch(`${apiUrl}/public/events/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function dateTime(value: string) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "full", timeStyle: "short", timeZone: "Africa/Nairobi" }).format(new Date(value));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  return createShareMetadata({
    title: event.title,
    description: event.publicSummary ?? event.description ?? "Official KUHRSA event details.",
    path: `/events/${event.publicSlug}`,
    image: event.coverImageUrl ?? "/images/kuhrsa/general/HR_KSU.jpeg",
    type: "website",
  });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  return (
    <>
      <PageHero
        eyebrow={event.category ?? (event.kind === "ACTIVITY" ? "KUHRSA Activity" : "KUHRSA Event")}
        title={event.title}
        description={event.publicSummary ?? event.description ?? "Official KUHRSA event details."}
        image={event.coverImageUrl ?? "/images/kuhrsa/general/HR_KSU.jpeg"}
        imageAlt={event.title}
      />
      <article className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_0.8fr] lg:px-8 lg:py-20">
          <div>
            {event.coverImageUrl ? (
              <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
                <Image src={event.coverImageUrl} alt={event.title} fill unoptimized priority sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover" />
              </div>
            ) : null}
            <div className="mt-10">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#168DB8]">About this {event.kind.toLowerCase()}</p>
            <h2 className="mt-3 text-3xl font-black text-[#0B2633]">{event.title}</h2>
            <p className="mt-5 whitespace-pre-line text-base leading-8 text-black/65">{event.description ?? event.publicSummary ?? "Further details will be shared by KUHRSA."}</p>
            <ShareButtons title={event.title} url={`/events/${event.publicSlug}`} label="Share this event" />
            </div>
          </div>
          <aside className="h-fit rounded-[2rem] bg-[#F4FAFC] p-7 ring-1 ring-black/10">
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#168DB8]">Event details</p>
            <div className="mt-6 space-y-5">
              <div><p className="text-xs font-black uppercase tracking-wider text-black/40">Starts</p><p className="mt-1 font-bold text-[#0B2633]">{dateTime(event.startsAt)}</p></div>
              <div><p className="text-xs font-black uppercase tracking-wider text-black/40">Ends</p><p className="mt-1 font-bold text-[#0B2633]">{dateTime(event.endsAt)}</p></div>
              <div><p className="text-xs font-black uppercase tracking-wider text-black/40">Venue</p><p className="mt-1 font-bold text-[#0B2633]">{event.venue?.name ?? "To be announced"}</p>{event.venue?.location ? <p className="mt-1 text-sm text-black/55">{event.venue.location}</p> : null}</div>
              {event.registrationClosesAt ? <div><p className="text-xs font-black uppercase tracking-wider text-black/40">Registration closes</p><p className="mt-1 font-bold text-[#0B2633]">{dateTime(event.registrationClosesAt)}</p></div> : null}
            </div>
            <Link href="/contact" className="mt-8 inline-flex w-full justify-center rounded-full bg-[#F700BA] px-5 py-3 text-sm font-black text-white transition hover:bg-[#CE26A4]">Ask About This Event</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
