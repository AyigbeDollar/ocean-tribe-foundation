import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle, Instagram, Facebook, Send } from "lucide-react";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE, telLink, whatsappLink } from "@/lib/site";

const REASONS = [
  "Volunteering at a cleanup",
  "Bringing the programme to my school",
  "Partnership or sponsorship",
  "Donations",
  "Media or press",
  "Something else",
];

const quickLinks = [
  { to: "/get-involved", label: "Volunteer", text: "Join a beach cleanup or help behind the scenes." },
  { to: "/partner-with-us", label: "Partner with us", text: "Sponsor a cleanup, adopt a school or fund recovery." },
  { to: "/donate", label: "Donate", text: "Give by card, mobile money or bank transfer." },
];

const socialIcons: Record<string, typeof Instagram> = { Instagram, Facebook };

const Contact = () => {
  const [name, setName] = useState("");
  const [reason, setReason] = useState(REASONS[0]);
  const [message, setMessage] = useState("");

  const composed = () =>
    [`Hi Ocean Tribe, my name is ${name.trim() || "(not given)"}.`, `About: ${reason}.`, "", message.trim()].join("\n");

  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(composed()), "_blank", "noopener,noreferrer");
  };

  const emailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(`${reason} (website enquiry)`)}&body=${encodeURIComponent(composed())}`;

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Contact Ocean Tribe Foundation"
          intro="Reach our team in Accra about volunteering, school programmes, partnerships or donations. WhatsApp is the fastest way to reach us; we usually reply to email within two working days."
          image="https://tdvvvwgdabvdmeouonki.supabase.co/storage/v1/object/public/gallery/b83f5313-bf1e-49db-85b5-e0fa26abc578/1768110422792-dp63k5ki6lo.jpg"
          imageAlt="Ocean Tribe Foundation volunteers with Mayekoo and Ahaban partners on the coast"
        />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-600 mb-8">
              Write your message here, then send it on WhatsApp or by email. It opens with your message ready to send.
            </p>
            <form onSubmit={sendWhatsApp} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Your name</Label>
                  <Input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-reason">What is it about?</Label>
                  <select
                    id="contact-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {REASONS.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea id="contact-message" rows={6} required value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              <div className="flex flex-wrap gap-3">
                <Button type="submit" size="lg" variant="ocean" disabled={!message.trim()}>
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden /> Send on WhatsApp
                </Button>
                <Button asChild size="lg" variant="outline" aria-disabled={!message.trim()} className={!message.trim() ? "pointer-events-none opacity-50" : ""}>
                  <a href={emailHref}><Send className="mr-2 h-4 w-4" aria-hidden /> Send by email</a>
                </Button>
              </div>
            </form>
          </div>

          {/* Direct contact */}
          <aside className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-blue-600" aria-hidden /> Phone and WhatsApp
              </h2>
              <ul className="space-y-3">
                {SITE.phones.map((p) => (
                  <li key={p.wa} className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-gray-900">{p.display}</span>
                    <span className="flex gap-3 text-sm">
                      <a href={`https://wa.me/${p.wa}`} target="_blank" rel="noopener noreferrer" className="text-green-700 font-medium hover:underline">WhatsApp</a>
                      <a href={telLink(p.wa)} className="text-blue-700 font-medium hover:underline">Call</a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Mail className="h-5 w-5 text-blue-600" aria-hidden /> Email
              </h2>
              <a href={`mailto:${SITE.email}`} className="text-blue-700 font-medium hover:underline break-all">{SITE.email}</a>
            </div>

            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" aria-hidden /> Where we work
              </h2>
              <p className="text-gray-700 mb-2">{SITE.location}</p>
              <a href={SITE.mapUrl} target="_blank" rel="noopener noreferrer" className="text-blue-700 font-medium hover:underline">Open in Google Maps</a>
            </div>

            <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Follow our work</h2>
              <div className="flex gap-3">
                {SITE.socials.map(({ label, href }) => {
                  const Icon = socialIcons[label];
                  return (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:border-blue-300 hover:text-blue-700">
                      <Icon className="h-4 w-4" aria-hidden /> {label}
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>
        </section>

        <section className="bg-blue-50/60 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Looking for something specific?</h2>
            <ul className="grid md:grid-cols-3 gap-6">
              {quickLinks.map((q) => (
                <li key={q.to}>
                  <Link to={q.to} className="block h-full rounded-2xl bg-white border border-blue-100 p-6 hover:shadow-md transition-shadow">
                    <p className="font-semibold text-blue-700 mb-1">{q.label}</p>
                    <p className="text-gray-600 text-sm">{q.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Contact;
