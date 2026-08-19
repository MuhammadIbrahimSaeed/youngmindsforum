import type { Partner } from "@shared/schema";

interface PartnerLogoGridProps {
  partners: Partner[];
  light?: boolean;
}

export const PartnerLogoGrid = ({
  partners,
  light = false,
}: PartnerLogoGridProps): JSX.Element => {
  const tileClass = `flex min-h-[80px] items-center justify-center rounded-2xl px-4 py-4 text-center transition-colors ${
    light ? "bg-white/10 hover:bg-white/20" : "border border-[#1212120d] bg-[#f2f2f2] hover:bg-[#e8e8e8]"
  }`;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {partners.map((partner) => {
        const inner = partner.logo ? (
          <img
            src={partner.logo}
            alt={partner.name}
            className="max-h-10 max-w-full object-contain"
          />
        ) : (
          <p
            className={`[font-family:'Lato',Helvetica] text-xs font-bold leading-4 ${
              light ? "text-white" : "text-[#121212]"
            }`}
          >
            {partner.name}
          </p>
        );

        return partner.url ? (
          <a
            key={partner.id}
            href={partner.url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, "-")}`}
            className={tileClass}
          >
            {inner}
          </a>
        ) : (
          <div
            key={partner.id}
            data-testid={`partner-${partner.name.toLowerCase().replace(/\s+/g, "-")}`}
            className={tileClass}
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
};
