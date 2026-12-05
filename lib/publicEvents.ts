export type PublicEvent = {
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

async function getPublishedRecords(archive = false): Promise<PublicEvent[]> {
  const apiUrl = (process.env.KUHRSA_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001").replace(/\\/+$/, "");
  try {
    const endpoint = archive ? "/public/events/archive" : "/public/events";
    const response = await fetch(apiUrl + endpoint, { cache: "no-store" });
    if (!response.ok) return [];
    const rows = await response.json();
    return Array.isArray(rows) ? rows.filter((event: PublicEvent) => event.publicSlug) : [];
  } catch {
    return [];
  }
}

export async function getPublicEvents(archive = false): Promise<PublicEvent[]> {
  return (await getPublishedRecords(archive)).filter((record) => record.kind === "EVENT");
}

export async function getPublicActivities(archive = false): Promise<PublicEvent[]> {
  return (await getPublishedRecords(archive)).filter((record) => record.kind === "ACTIVITY");
}

export function formatPublicEventDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "long", timeStyle: "short", timeZone: "Africa/Nairobi" }).format(new Date(value));
}
