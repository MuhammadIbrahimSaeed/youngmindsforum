import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { organisationServices } from "@/data/constants";
import { CheckCircle } from "lucide-react";

export const ForOrganisationsSection = (): JSX.Element => {
  return (
    <section className="w-full overflow-hidden rounded-t-[64px] bg-[#022082] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
                For Organisations
              </p>
              <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#f2f2f2] md:text-5xl">
                AI Training & Innovation Programs for Organisations
              </h2>
              <p className="[font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#f2f2f299]">
                YMF helps companies, universities, and public-sector
                organisations build AI awareness, upskill teams, engage young
                talent, and design innovation programs.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:gap-3">
              <Link href="/for-organisations">
                <Button
                  data-testid="button-book-training"
                  className="h-auto rounded-full bg-[#6de0c7] px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-[#022082] hover:bg-[#6de0c7]/90"
                >
                  Book Training
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  data-testid="button-request-proposal"
                  variant="outline"
                  className="h-auto rounded-full border-[#f2f2f233] bg-transparent px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-[#f2f2f2] hover:bg-white/10"
                >
                  Request Proposal
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
              Services
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {organisationServices.map((service) => (
                <div
                  key={service}
                  className="flex items-start gap-3 rounded-2xl border border-[#f2f2f21a] bg-[#f2f2f20d] px-5 py-4 backdrop-blur-sm"
                >
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6de0c7]" />
                  <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 text-[#f2f2f2]">
                    {service}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
