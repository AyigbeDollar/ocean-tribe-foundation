import { Link } from "react-router-dom";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { useEvents } from "@/hooks/useSiteData";
import { pickNextEvent } from "@/lib/nextEvent";

/** Slim "next cleanup" strip. Renders nothing when no event is coming up. */
const NextEventBanner = () => {
  const { data: events = [] } = useEvents();
  const next = pickNextEvent(events);
  if (!next) return null;

  return (
    <section aria-label="Next beach cleanup" className="bg-sky-500 text-white">
      <Link
        to={next.path}
        className="group max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-6"
      >
        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 rounded-full px-3 py-1 w-fit">Next cleanup</span>
        <span className="font-semibold text-lg">{next.title}</span>
        <span className="flex items-center gap-1.5 text-sky-50 text-sm"><Calendar className="h-4 w-4" aria-hidden />{next.when}</span>
        <span className="flex items-center gap-1.5 text-sky-50 text-sm"><MapPin className="h-4 w-4" aria-hidden />{next.where}</span>
        <span className="md:ml-auto flex items-center font-semibold underline-offset-4 group-hover:underline">
          Details and how to join <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </section>
  );
};

export default NextEventBanner;
