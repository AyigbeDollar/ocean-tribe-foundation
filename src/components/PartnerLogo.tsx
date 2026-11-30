import { useState } from "react";
import type { Partner } from "@/lib/site";

interface PartnerLogoProps {
  partner: Partner;
  /** Height class for the logo image. */
  className?: string;
  /** Wrap the logo in a link to the partner's website. */
  linked?: boolean;
}

/** A partner's logo (or its name if there is no logo or it fails to load), optionally linked to their site. */
const PartnerLogo = ({ partner, className = "h-12", linked = true }: PartnerLogoProps) => {
  const [failed, setFailed] = useState(false);
  const { name, logo, darkenLogo, url } = partner;

  const content =
    logo && !failed ? (
      <img
        src={logo}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} w-auto max-w-[11rem] object-contain ${darkenLogo ? "brightness-0 opacity-80" : ""}`}
      />
    ) : (
      <span className="text-lg md:text-xl font-semibold text-slate-700">{name}</span>
    );

  if (!linked || !url) return content;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${name} (opens their website)`}
      className="inline-flex items-center rounded-md opacity-90 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-opacity"
    >
      {content}
    </a>
  );
};

export default PartnerLogo;
