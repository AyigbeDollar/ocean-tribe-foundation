import { Link } from "react-router-dom";
import { motion, MotionConfig, type Variants } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import { Heart, Waves, Recycle, GraduationCap, ArrowRight, Handshake } from "lucide-react";
import Navigation from "@/components/Navigation";
import DonateDialog from "@/components/DonateDialog";
import NextEventBanner from "@/components/NextEventBanner";
import ImpactStats from "@/components/ImpactStats";
import PartnerStrip from "@/components/PartnerStrip";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useEvents, useGallery } from "@/hooks/useSiteData";
import { pickNextEvent } from "@/lib/nextEvent";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};
const stagger: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

const GALLERY = "https://tdvvvwgdabvdmeouonki.supabase.co/storage/v1/object/public/gallery/b83f5313-bf1e-49db-85b5-e0fa26abc578";

type Pillar = {
  key: "cleanups" | "recovery" | "schools";
  icon: typeof Waves;
  accent: { badge: string; iconBg: string; dot: string; border: string };
  title: string;
  text: string;
  points: string[];
  programAnchor: string;
  match: (title: string) => boolean;
  fallback: { id: string; title: string; image_url: string }[];
};

const PILLARS: Pillar[] = [
  {
    key: "cleanups",
    icon: Waves,
    accent: { badge: "bg-blue-600/90", iconBg: "bg-blue-100 text-blue-700", dot: "bg-blue-500", border: "border-blue-100/80" },
    title: "Beach Cleanups",
    text: "Community cleanups on Laboma, Teshie and Nungua beaches with volunteers, fishing communities and partners, recording what we collect as we go.",
    points: ["Regular volunteer beach cleanups", "Heavy-equipment waste clearance with partners", "Waste data from every cleanup"],
    programAnchor: "beach-cleanups",
    match: (t) => t.includes("laboma") || t.includes("mayekoo") || t.includes("ahaban") || t.includes("beach please") || (t.includes("beach cleanup") && !/0[234]/.test(t)),
    fallback: [
      { id: "c1", title: "Laboma Beach Restoration & Shoreline Cleanup", image_url: `${GALLERY}/1768051254512-q7k02mh0inh.jpg` },
      { id: "c2", title: "Beach Please Marine Conservation Activity", image_url: `${GALLERY}/1768051355443-8xlzi7zh9bk.jpg` },
      { id: "c3", title: "Mayekoo & Ahaban Ecosystem Partnership", image_url: `${GALLERY}/1768110422792-dp63k5ki6lo.jpg` },
    ],
  },
  {
    key: "recovery",
    icon: Recycle,
    accent: { badge: "bg-green-600/90", iconBg: "bg-green-100 text-green-700", dot: "bg-green-500", border: "border-green-100/80" },
    title: "Plastic Recovery",
    text: "Bagging, sorting and sending recovered plastic to recyclers, and building toward community buy-back centres that pay families for the plastic they collect.",
    points: ["Sorting for recyclers like Coliba and RiverRecycle", "Buy-back centres (planned)", "Trash booms at drains (planned)"],
    programAnchor: "buy-back",
    match: (t) => t.includes("teshie") || /cleanup 0[234]/.test(t) || t.includes("bech cleanup"),
    fallback: [
      { id: "r1", title: "Teshie Cantane Plastic Recovery Campaign", image_url: `${GALLERY}/1782818645457-ya9ud5vdxvf.jpg` },
      { id: "r2", title: "Coastal Plastic Waste Bagging & Evacuation", image_url: `${GALLERY}/1782818738130-wc5k3u983wk.jpg` },
      { id: "r3", title: "Beach Cleanup Waste Retrieval", image_url: `${GALLERY}/1768066022264-43szm1hkk5u.jpg` },
    ],
  },
  {
    key: "schools",
    icon: GraduationCap,
    accent: { badge: "bg-purple-600/90", iconBg: "bg-purple-100 text-purple-700", dot: "bg-purple-500", border: "border-purple-100/80" },
    title: "Schools & Education",
    text: "School tours, 'Drop Plastics Here' recovery bins and teacher training, so the next generation learns how plastic travels from our streets to the sea.",
    points: ["School plastic recovery tours", "Trainer of Trainers with OmniBSIC Bank and CSIR", "Student plastic recovery challenges"],
    programAnchor: "schools",
    match: (t) => t.includes("school") || t.includes("armed forces") || t.includes("o'reilly") || t.includes("odorgonor") || t.includes("plastic recovery project"),
    fallback: [
      { id: "s1", title: "School Plastic Recovery Project & Educational Tour", image_url: `${GALLERY}/1782818509019-rso1a62xiok.jpg` },
      { id: "s2", title: "Armed Forces Basic School Educational Outreach", image_url: `${GALLERY}/1782819065084-c5xmavhznk9.jpg` },
      { id: "s3", title: "O'Reilly Senior High Plastic Recovery & School Tour", image_url: `${GALLERY}/1782863730503-i8m7f71lwzi.jpg` },
    ],
  },
];

const tidy = (t: string) => t.replace(/\bBech\b/i, "Beach");

const Index = () => {
  const { data: events = [] } = useEvents();
  const next = pickNextEvent(events);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white">
        <Navigation />

        <main className="flex flex-col">
          {/* Hero */}
          <section className="relative text-white py-28 md:py-32 min-h-[75vh] flex items-center hero-bg">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 via-blue-900/60 to-sky-900/50" />
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center w-full"
            >
              <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-xl text-balance">
                Restoring the Ocean,<br className="hidden md:block" /> Rebuilding the Future
              </motion.h1>
              <motion.p variants={fadeUp} className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto drop-shadow-lg text-blue-50">
                Ocean Tribe Foundation is a Ghanaian NGO tackling plastic pollution on the Accra coast through
                beach cleanups, plastic recovery and ocean education in schools.
              </motion.p>
              <motion.div variants={fadeUp} className="flex justify-center gap-4 flex-wrap">
                <Button asChild size="lg" variant="ocean" className="text-lg px-8 py-6 shadow-xl">
                  <Link to={next?.path ?? "/get-involved"}>
                    {next ? "Join the next cleanup" : "Volunteer with us"}
                  </Link>
                </Button>
                <DonateDialog
                  trigger={
                    <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 hover:bg-white/20 text-white border-white/50 backdrop-blur-sm">
                      <Heart className="mr-2 h-5 w-5 text-red-400" aria-hidden />
                      Donate
                    </Button>
                  }
                />
              </motion.div>
            </motion.div>
          </section>

          <NextEventBanner />

          {/* Impact so far */}
          <section className="py-16 bg-blue-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">Our impact so far</h2>
                <Link to="/impact" className="text-blue-700 font-medium underline underline-offset-4">See our full impact and plan</Link>
              </div>
              <ImpactStats />
            </div>
          </section>

          {/* What we do */}
          <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} className="text-center mb-14">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">What we do</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  Plastic washes onto Accra's beaches through open gutters every time it rains. We clear it, recover it
                  and teach young people how to stop it at the source.
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={stagger}
                className="grid lg:grid-cols-3 gap-8"
              >
                {PILLARS.map((p) => (
                  <motion.article
                    key={p.key}
                    variants={fadeUp}
                    className={`bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border ${p.accent.border} flex flex-col group`}
                  >
                    <div className="relative h-64 bg-slate-900 overflow-hidden">
                      <ActivitySlides pillar={p} />
                      <span className={`absolute top-4 left-4 z-20 px-3 py-1 rounded-full text-xs font-semibold ${p.accent.badge} text-white flex items-center gap-1.5`}>
                        <p.icon className="h-3.5 w-3.5" aria-hidden /> {p.title}
                      </span>
                    </div>
                    <div className="p-7 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`${p.accent.iconBg} p-2.5 rounded-xl`}>
                          <p.icon className="h-6 w-6" aria-hidden />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">{p.title}</h3>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-6">{p.text}</p>
                      <ul className="space-y-2.5 pt-4 border-t border-gray-100 text-sm font-medium text-gray-700 mb-6">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${p.accent.dot}`} aria-hidden />
                            {pt}
                          </li>
                        ))}
                      </ul>
                      <Link to={`/programs#${p.programAnchor}`} className="mt-auto text-blue-700 font-semibold inline-flex items-center hover:underline underline-offset-4">
                        Learn more <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          {/* Why it matters */}
          <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 tracking-tight">
                  Fighting plastic pollution on Ghana's coast
                </h2>
                <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Ghana produces around 0.8 million tonnes of plastic waste a year, and about 30% of Greater Accra's
                    waste is never collected. When it rains, that plastic flows through open gutters onto beaches like
                    Teshie and Nungua and out into the Atlantic.
                  </p>
                  <p>
                    We clean beaches with local communities, put plastic recovery bins and lessons into schools, and are
                    building buy-back centres and trash booms so plastic is stopped at the source and becomes income for
                    coastal families.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="ocean">
                    <Link to="/programs">Our programs <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/about">About us</Link>
                  </Button>
                </div>
              </div>
              <img
                src="/images/school-drop-plastics-bins.webp"
                alt="Students and teachers with 'Drop Plastics Here' bins at a senior high school in Greater Accra"
                loading="lazy"
                width={1200}
                height={900}
                className="rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </section>

          <PartnerStrip />

          {/* Volunteer & Partner */}
          <section className="py-24 bg-blue-900 text-white">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 lg:gap-20"
            >
              <motion.div variants={fadeUp} className="bg-white/10 border border-white/20 rounded-3xl p-10 flex flex-col items-start">
                <div className="bg-white/20 p-4 rounded-2xl mb-6">
                  <Heart className="h-8 w-8 text-blue-200" aria-hidden />
                </div>
                <h2 className="text-3xl font-bold mb-4">Volunteer with us</h2>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed flex-grow">
                  Join a beach cleanup, help at a school session, or lend your media and data skills. No account needed:
                  just message us on WhatsApp.
                </p>
                <Button asChild size="lg" className="bg-white text-blue-900 hover:bg-blue-50 w-full sm:w-auto">
                  <Link to="/get-involved">Ways to volunteer <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
                </Button>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-10 flex flex-col items-start shadow-xl">
                <div className="bg-white/20 p-4 rounded-2xl mb-6">
                  <Handshake className="h-8 w-8 text-white" aria-hidden />
                </div>
                <h2 className="text-3xl font-bold mb-4">Partner with us</h2>
                <p className="text-blue-50 text-lg mb-8 leading-relaxed flex-grow">
                  Sponsor a cleanup, adopt a school or fund plastic recovery. We report back on exactly what your
                  support achieved.
                </p>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600 w-full sm:w-auto">
                  <Link to="/partner-with-us">Explore partnerships <ArrowRight className="ml-2 h-4 w-4" aria-hidden /></Link>
                </Button>
              </motion.div>
            </motion.div>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
};

/** Photo carousel for a pillar: uses the shared gallery query, falls back to fixed photos. */
const ActivitySlides = ({ pillar }: { pillar: Pillar }) => {
  const { data: gallery = [] } = useGallery();
  const matched = gallery.filter((g) => pillar.match((g.title || "").toLowerCase()));
  const items = matched.length > 0 ? matched : pillar.fallback;

  return (
    <Carousel
      className="w-full h-full"
      opts={{ loop: true, duration: 25, align: "start" }}
      plugins={[Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true }), Fade()]}
    >
      <CarouselContent className="h-64 m-0 p-0">
        {items.map((item, idx) => (
          <CarouselItem key={item.id || idx} className="relative h-64 p-0">
            <img src={item.image_url} alt={tidy(item.title)} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 pointer-events-none">
              <p className="text-white text-xs font-semibold drop-shadow line-clamp-1">{tidy(item.title)}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  );
};

export default Index;
