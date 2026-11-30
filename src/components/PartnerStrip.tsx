import { Link } from "react-router-dom";
import { PARTNERS } from "@/lib/site";
import PartnerLogo from "./PartnerLogo";

/** Compact list of partner names with a link to the full partnerships page. */
const PartnerStrip = () => (
  <section aria-labelledby="partners-heading" className="py-14 bg-white border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="partners-heading" className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500 mb-6">
        Working alongside
      </h2>
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
        {PARTNERS.map((p) => (
          <li key={p.name} className="flex items-center">
            <PartnerLogo partner={p} />
          </li>
        ))}
      </ul>
      <p className="text-center mt-6">
        <Link to="/partner-with-us" className="text-blue-700 font-medium underline underline-offset-4">
          Become a partner
        </Link>
      </p>
    </div>
  </section>
);

export default PartnerStrip;
