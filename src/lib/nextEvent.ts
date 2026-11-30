import { NUNGUA_CLEANUP_DEC_2026 as FEATURED } from "@/lib/featuredEvents";
import { formatEventDate } from "@/lib/site";
import type { PublicEvent } from "@/hooks/useSiteData";

export type NextEvent = {
  title: string;
  when: string;
  where: string;
  /** Internal path for a dedicated page, or undefined to send people to /events. */
  path: string;
};

const endOfDay = (iso: string) => new Date(iso + "T23:59:59");

export const featuredIsUpcoming = () => endOfDay(FEATURED.dateISO).getTime() >= Date.now();

/** The featured event if it hasn't happened yet, otherwise the next event in the database. */
export const pickNextEvent = (events: PublicEvent[]): NextEvent | null => {
  if (featuredIsUpcoming()) {
    return {
      title: FEATURED.title,
      when: `${FEATURED.dateLabel}, ${FEATURED.time}`,
      where: FEATURED.place,
      path: FEATURED.path,
    };
  }
  const next = events.find((e) => new Date(e.event_date).getTime() >= Date.now());
  if (!next) return null;
  return {
    title: next.title,
    when: formatEventDate(next.event_date),
    where: next.location || "Greater Accra",
    path: "/events",
  };
};
