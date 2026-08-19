import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export const HomepageCTABanner = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f2f2f2] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col items-center gap-10 rounded-[40px] bg-[#022082] px-8 py-16 text-center sm:px-12 lg:px-20 lg:py-20">
          <div className="flex flex-col gap-4">
            <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#f2f2f2] md:text-5xl lg:text-[56px] lg:tracking-[-2px]">
              Ready to learn, build, and grow with YMF?
            </h2>
            <p className="mx-auto max-w-[560px] [font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#f2f2f299]">
              Whether you're a student, a professional, or an organisation
              — there's a place for you in the YMF ecosystem.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-4">
            <Link href="/community">
              <Button
                data-testid="button-cta-join-community"
                className="h-auto rounded-full bg-[#6de0c7] px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium text-[#022082] hover:bg-[#6de0c7]/90"
              >
                Join Community
              </Button>
            </Link>
            <Link href="/programs">
              <Button
                data-testid="button-cta-explore-programs"
                variant="outline"
                className="h-auto rounded-full border-[#f2f2f233] bg-transparent px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium text-[#f2f2f2] hover:bg-white/10"
              >
                Explore Programs
              </Button>
            </Link>
            <Link href="/partners">
              <Button
                data-testid="button-cta-partner-with-us"
                variant="ghost"
                className="h-auto rounded-full px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium text-[#f2f2f266] hover:bg-white/10 hover:text-white"
              >
                Partner With Us →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
