import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const CONTACT_EMAIL = SITE.email;

const rounds = [
  { name: "Round 1", shirts: "10 T-shirts", closes: "Sunday 20 December 2026, 11:59pm (GMT)", winners: "Announced Tuesday 22 December 2026" },
  { name: "Round 2", shirts: "10 T-shirts", closes: "Sunday 31 January 2027, 11:59pm (GMT)", winners: "Announced Tuesday 2 February 2027" },
];

const Rule = ({ n, title, children }: { n: number; title: string; children: React.ReactNode }) => (
  <section className="border-t border-gray-100 pt-6">
    <h2 className="text-xl font-bold text-gray-900 mb-3">{n}. {title}</h2>
    <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
  </section>
);

/** After round 2 winners are announced the giveaway is over. */
const GIVEAWAY_ENDS = new Date("2027-02-02T23:59:59Z");

const Giveaway = () => (
  <div className="min-h-screen bg-white">
    <Navigation />
    <main>
      {Date.now() > GIVEAWAY_ENDS.getTime() && (
        <div role="status" className="bg-amber-50 border-b border-amber-200 text-amber-900">
          <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 font-semibold">
            This giveaway has closed and all winners have been announced. Thank you to everyone who entered.
          </p>
        </div>
      )}
      <PageHero
        eyebrow="T-shirt giveaway"
        title="Win an Ocean Tribe T-shirt"
        intro="We're giving away 20 Ocean Tribe Foundation T-shirts (sizes S, M, L and XL) in two rounds of 10. Follow us, comment OCEAN on the giveaway post, and collect your shirt at a beach cleanup."
        image="https://tdvvvwgdabvdmeouonki.supabase.co/storage/v1/object/public/gallery/b83f5313-bf1e-49db-85b5-e0fa26abc578/1768051254512-q7k02mh0inh.jpg"
        imageAlt="Volunteers at an Ocean Tribe beach cleanup on Laboma beach"
      >
        <Button asChild size="lg" variant="ocean">
          <a href="https://www.instagram.com/oceantribefoundation/" target="_blank" rel="noopener noreferrer">Enter on Instagram</a>
        </Button>
        <Button asChild size="lg" variant="outline" className="bg-white/10 text-white border-white/50 hover:bg-white/20">
          <a href="https://www.facebook.com/profile.php?id=61595163256859" target="_blank" rel="noopener noreferrer">Enter on Facebook</a>
        </Button>
      </PageHero>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Dates</h2>
        <div className="grid sm:grid-cols-2 gap-6 mb-14">
          {rounds.map((r) => (
            <div key={r.name} className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">{r.name} · {r.shirts}</p>
              <p className="mt-3 text-gray-900"><span className="font-semibold">Entries close:</span> {r.closes}</p>
              <p className="mt-1 text-gray-900"><span className="font-semibold">Winners:</span> {r.winners}</p>
            </div>
          ))}
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">Official rules</h2>
        <div className="space-y-8">
          <Rule n={1} title="Who runs it">
            <p>This giveaway is run by Ocean Tribe Foundation, Accra, Ghana ("Ocean Tribe", "we"). Questions: <a className="text-blue-700 underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          </Rule>
          <Rule n={2} title="Who can enter">
            <p>You must be 18 or older and live in Ghana. Ocean Tribe staff and their immediate families cannot win.</p>
          </Rule>
          <Rule n={3} title="How to enter">
            <p><span className="font-semibold">Instagram:</span> follow @oceantribefoundation and comment the word OCEAN on the giveaway post for that round. Tagging a friend in a separate comment on the same post gives you one extra entry (maximum one extra entry per round).</p>
            <p><span className="font-semibold">Facebook:</span> comment the word OCEAN on the giveaway post on the Ocean Tribe Foundation Page. You don't need to share the post or tag anyone.</p>
            <p>Commenting OCEAN also sends you our volunteer sign-up link by private message. You don't have to sign up to win.</p>
          </Rule>
          <Rule n={4} title="Limits">
            <p>One entry per person per platform per round, plus the Instagram bonus entry above. Duplicate, fake or automated accounts are removed from the draw. Each person can win once across both rounds.</p>
          </Rule>
          <Rule n={5} title="Prizes">
            <p>20 Ocean Tribe Foundation T-shirts in total: 10 in each round. Winners choose a size (S, M, L or XL) while stock lasts. Prizes can't be exchanged for cash.</p>
          </Rule>
          <Rule n={6} title="How winners are chosen">
            <p>After each round closes, we check all entries against these rules and draw the winners at random from the valid entries. We announce winners by their Instagram handle or Facebook first name, only with their agreement, and contact them by private message.</p>
          </Rule>
          <Rule n={7} title="Collecting your prize">
            <p>Winners collect their T-shirt in person at the next Ocean Tribe beach cleanup after the draw. We'll message you the date and place. If a winner doesn't reply within 7 days of our message, or doesn't collect the shirt within 60 days, we may draw another winner.</p>
            <p>At the cleanup we may take photos. We only photograph and post adults who agree to it.</p>
          </Rule>
          <Rule n={8} title="Your information">
            <p>We use your name and handle only to run this giveaway and contact you. We don't sell or share it.</p>
          </Rule>
          <Rule n={9} title="Changes">
            <p>We may change or cancel the giveaway if something outside our control stops it from running fairly. Any change will be posted on this page.</p>
          </Rule>
          <Rule n={10} title="Meta release">
            <p>This promotion is in no way sponsored, endorsed or administered by, or associated with, Instagram, Facebook or Meta. By entering, you release Instagram, Facebook and Meta from any liability connected with this giveaway.</p>
          </Rule>
        </div>

        <p className="mt-12 text-gray-600">
          Want to help clean up while you're at it? <Link to="/events/nungua-beach-cleanup-december-2026" className="text-blue-700 underline">Join the National Beach Cleaning at Nungua Coco Beach on 5 December</Link>.
        </p>
      </section>
    </main>
  </div>
);

export default Giveaway;
