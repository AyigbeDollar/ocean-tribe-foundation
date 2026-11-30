/**
 * Hand-written event pages (not stored in Supabase).
 * Fill in `time` and `meetingPoint` when they are confirmed; empty strings show "To be confirmed".
 */
export const NUNGUA_CLEANUP_DEC_2026 = {
  path: "/events/nungua-beach-cleanup-december-2026",
  title: "National Beach Cleaning 2026, Nungua",
  dateISO: "2026-12-05",
  dateLabel: "Saturday 5 December 2026",
  time: "6:00am to 12:00pm",
  meetingPoint: "", // e.g. "Main entrance, Nungua Coco Beach"
  place: "Nungua Coco Beach, Nungua, Greater Accra",
  organisers: "Environmental Protection Agency (EPA) and the National Partnership for Clean Oceans",
  registerUrl: "https://forms.gle/zMFDPFgjiR5DGVhV9",
  organiserPhones: ["0547384791", "0241363092"],
  highlights: [
    "Community beach cleanup",
    "Blue Camp Exhibition Village",
    "Blue Pledge Wall and exhibition",
    "Music, networking and impact",
  ],
  flyers: [
    {
      src: "/images/national-beach-cleaning-2026-flyer.webp",
      full: "/images/national-beach-cleaning-2026-flyer.jpg",
      alt: "Flyer: National Beach Cleaning 2026, presented by the EPA with the National Partnership for Clean Oceans. Saturday 5 December 2026, Nungua Coco Beach, 6:00am to 12:00pm",
    },
    {
      src: "/images/national-beach-cleaning-2026-volunteers.webp",
      full: "/images/national-beach-cleaning-2026-volunteers.jpg",
      alt: "Call for volunteers flyer: National Beach Cleaning Exercise. Join Ghana's largest coastal movement, 1 day, 1 coast, 100+ volunteers",
    },
  ],
  image: "/images/nungua-beach-cleanup-drone-may-2026.webp",
  imageAlt: "Drone view of Nungua beach during the May 2026 coastal cleanup, with volunteers and a loader clearing plastic waste",
};

export const TBC = "To be confirmed. We'll message registered volunteers";
