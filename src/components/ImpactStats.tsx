import { useEvents } from "@/hooks/useSiteData";
import { IMPACT_EXTRAS } from "@/lib/impact";

interface ImpactStatsProps {
  /** "light" for white backgrounds, "dark" for dark sections. */
  tone?: "light" | "dark";
}

/** Real results so far: plastic recovered and cleanups come from the events database. */
const ImpactStats = ({ tone = "light" }: ImpactStatsProps) => {
  const { data: events = [] } = useEvents();
  const now = Date.now();
  const past = events.filter((e) => new Date(e.event_date).getTime() < now);
  const kg = past.reduce((sum, e) => sum + (e.recycling_impact_kg ?? 0), 0);

  const stats = [
    { value: kg > 0 ? `${kg.toLocaleString("en-GB")} kg` : "–", label: "of plastic recovered from Accra's beaches" },
    { value: String(past.length + IMPACT_EXTRAS.untrackedCleanups), label: "community beach cleanups held" },
    { value: String(IMPACT_EXTRAS.schoolsVisited), label: "schools visited with plastic recovery tours" },
    { value: String(IMPACT_EXTRAS.foundedYear), label: "the year we started, on Laboma beach" },
  ];

  const dark = tone === "dark";
  return (
    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {stats.map((s) => (
        <div
          key={s.label}
          className={`flex flex-col-reverse rounded-2xl p-5 md:p-6 ${dark ? "bg-white/5 border border-white/10" : "bg-white border border-blue-100 shadow-sm"}`}
        >
          <dt className={`text-sm mt-2 leading-snug ${dark ? "text-blue-100" : "text-gray-600"}`}>{s.label}</dt>
          <dd className={`text-3xl md:text-4xl font-bold ${dark ? "text-sky-300" : "text-blue-700"}`}>{s.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default ImpactStats;
