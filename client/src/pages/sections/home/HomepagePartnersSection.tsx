import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import type { Partner } from "@shared/schema";

export const HomepagePartnersSection = (): JSX.Element => {
  const { data: partners = [] } = useQuery<Partner[]>({
    queryKey: ["/api/partners"],
  });

  return (
    <section className="w-full bg-white px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div className="flex flex-col gap-3">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
              Partners & Collaborators
            </p>
            <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212] md:text-5xl">
              Trusted by partners across tech, startups, and youth development.
            </h2>
          </div>
        </div>
        <p className="mb-8 max-w-[620px] [font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#12121299]">
          We work with technology platforms, coworking spaces, ecosystem
          partners, and youth development initiatives to create practical
          learning and growth opportunities.
        </p>
        {partners.length > 0 && <PartnerLogoGrid partners={partners} />}
        <div className="mt-10 flex justify-start">
          <Link href="/partners">
            <Button
              data-testid="button-partner-with-ymf"
              className="h-auto rounded-full bg-[#022082] px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90"
            >
              Partner With YMF
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
