import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users, Shirt, Hand, Sun, Droplets, Phone } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
import { NUNGUA_CLEANUP_DEC_2026 as EV, TBC } from "@/lib/featuredEvents";
import { featuredIsUpcoming } from "@/lib/nextEvent";

const CONTACT_EMAIL = SITE.email;

const bring = [
  { icon: Sun, text: "A hat, sunscreen and clothes you don't mind getting dirty" },
  { icon: Droplets, text: "A refillable water bottle (no single-use plastic, please)" },
  { icon: Shirt, text: "Closed shoes. There can be glass and sharp objects in the sand" },
  { icon: Hand, text: "Ocean Tribe volunteers get gloves and bags from us on the day" },
];

const steps = [
  <>
    Register on the official{" "}
    <a className="text-blue-700 font-medium underline" href={EV.registerUrl} target="_blank" rel="noopener noreferrer">
      National Beach Cleaning registration form
    </a>
    .
  </>,
  <>Message us on WhatsApp so the Ocean Tribe team knows you're coming and can meet you on the beach.</>,
  <>Be at Nungua Coco Beach for 6:00am. The cleanup runs until 12:00pm.</>,
];

const EventNunguaCleanup = () => {
  const ended = !featuredIsUpcoming();
  return (
  <div className="min-h-screen bg-white">
    <Navigation />
    <main>
      {ended && (
        <div role="status" className="bg-amber-50 border-b border-amber-200 text-amber-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap gap-x-4 gap-y-1 items-center">
            <span className="font-semibold">This cleanup took place on {EV.dateLabel}.</span>
            <Link to="/events" className="underline underline-offset-4">See upcoming cleanups</Link>
          </div>
        </div>
      )}
      <PageHero
        eyebrow={ended ? "Past beach cleanup" : "Upcoming beach cleanup"}
        title="National Beach Cleaning 2026, Nungua, 5 December"
        intro={
          <>
            Ocean Tribe Foundation is a partner in National Beach Cleaning 2026, presented by the {EV.organisers}.
            Join 100+ volunteers at Nungua Coco Beach on {EV.dateLabel}, from 6:00am to 12:00pm, and help clear
            plastic from Accra's coast.
          </>
        }
        image={EV.image}
        imageAlt={EV.imageAlt}
      >
        {ended ? (
          <Button asChild size="lg" variant="ocean">
            <Link to="/events">See upcoming cleanups</Link>
          </Button>
        ) : (
        <>
        <Button asChild size="lg" variant="ocean">
          <a href={EV.registerUrl} target="_blank" rel="noopener noreferrer">Register to volunteer</a>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/50 hover:bg-white/20">
          <a href={whatsappLink("Hi Ocean Tribe, I'd like to join the National Beach Cleaning at Nungua Coco Beach on 5 December.")} target="_blank" rel="noopener noreferrer">
            Join via WhatsApp
          </a>
        </Button>
        </>
        )}
      </PageHero>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Event details</h2>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Calendar, label: "Date", value: EV.dateLabel },
            { icon: Clock, label: "Time", value: EV.time || TBC },
            { icon: MapPin, label: "Where", value: EV.meetingPoint ? `${EV.meetingPoint}, ${EV.place}` : EV.place },
            { icon: Users, label: "Organised by", value: EV.organisers },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <Icon className="h-6 w-6 text-blue-600 mb-3" aria-hidden />
              <dt className="text-sm font-semibold uppercase tracking-wide text-gray-500">{label}</dt>
              <dd className="mt-1 text-gray-900 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">What to expect</h3>
            <ul className="space-y-2 text-gray-700 list-disc pl-5">
              {EV.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
            <Phone className="h-6 w-6 text-blue-600 mb-3" aria-hidden />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Organisers' event lines</h3>
            <p className="text-gray-700">
              {EV.organiserPhones.map((p, i) => (
                <span key={p}>
                  {i > 0 && " / "}
                  <a className="text-blue-700 font-medium underline" href={`tel:+233${p.slice(1)}`}>{p}</a>
                </span>
              ))}
            </p>
            <p className="text-gray-600 mt-3 text-sm">For questions about joining with Ocean Tribe, use our WhatsApp button above.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Event flyers</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {EV.flyers.map((f) => (
            <a key={f.src} href={f.full} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
              <img src={f.src} alt={f.alt} width={1024} height={1280} loading="lazy" className="w-full h-auto" />
            </a>
          ))}
        </div>
        <p className="text-gray-600 mt-4 text-sm">Tap a flyer to open it full size and share it with friends.</p>
      </section>

      <section className="bg-blue-50/60 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How to join</h2>
            <ol className="space-y-4">
              {steps.map((s, i) => (
                <li key={i} className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-blue-100">
                  <span className="h-8 w-8 shrink-0 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <span className="text-gray-700 pt-1">{s}</span>
                </li>
              ))}
            </ol>
            <p className="text-gray-600 mt-6">
              Bringing a school, church or company group? Email{" "}
              <a className="text-blue-700 font-medium underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{" "}
              so we can plan for your numbers.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What to bring</h2>
            <ul className="space-y-4">
              {bring.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-4 items-start bg-white rounded-2xl p-5 border border-blue-100">
                  <Icon className="h-6 w-6 text-blue-600 shrink-0" aria-hidden />
                  <span className="text-gray-700">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-gradient-to-br from-sky-500 to-blue-700 text-white p-10">
          <h2 className="text-2xl font-bold mb-3">Follow along on the day</h2>
          <p className="text-blue-50 mb-6">
            We'll share photos and video from Nungua on Instagram and Facebook. Follow us so you don't miss the
            before and after.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-700">
              <a href="https://www.instagram.com/oceantribefoundation/" target="_blank" rel="noopener noreferrer">Instagram</a>
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-700">
              <a href="https://www.facebook.com/profile.php?id=61595163256859" target="_blank" rel="noopener noreferrer">Facebook</a>
            </Button>
          </div>
        </div>
        <div className="rounded-3xl bg-slate-900 text-white p-10">
          <Shirt className="h-8 w-8 mb-4 text-sky-300" aria-hidden />
          <h2 className="text-2xl font-bold mb-3">Win an Ocean Tribe T-shirt</h2>
          <p className="text-slate-300 mb-6">
            We're giving away 20 Ocean Tribe T-shirts in two rounds. Follow us on Instagram or Facebook and comment
            OCEAN on the giveaway post to enter. Winners collect their shirt at a cleanup.
          </p>
          <Button asChild className="bg-white text-slate-900 hover:bg-slate-100">
            <Link to="/giveaway">Giveaway rules</Link>
          </Button>
        </div>
      </section>
    </main>
  </div>
  );
};

export default EventNunguaCleanup;
