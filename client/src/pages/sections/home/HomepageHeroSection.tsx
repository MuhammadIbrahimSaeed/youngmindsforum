import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const HomepageHeroSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1279px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-8">
            <div className="flex min-w-0 flex-col gap-8 pt-2">
              <header className="flex flex-col gap-6">
                <h1 className="font-display text-[40px] font-semibold leading-[1.02] tracking-[-2px] text-[#121212] sm:text-[52px] md:text-[64px] md:tracking-[-3px] lg:max-w-[680px] lg:text-[76px] lg:tracking-[-3.8px]">
                  Building Pakistan's Next Generation of{" "}
                  <span className="text-[#087b70]">
                    AI Builders, Professionals, and Founders
                  </span>
                </h1>
                <p className="max-w-[540px] font-body text-base font-normal leading-[1.625] tracking-[0] text-[#4b5563] sm:text-lg lg:text-xl lg:leading-[32.5px]">
                  Young Minds Forum helps students, freelancers, working
                  professionals, and founders access opportunities in AI,
                  entrepreneurship, and emerging technology through programs,
                  events, community, and industry partnerships.
                </p>
              </header>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
                <Link href="/community">
                  <Button
                    data-testid="button-hero-join-community"
                    className="h-auto rounded-full bg-[#022082] px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium leading-6 text-white hover:bg-[#022082]/95"
                  >
                    Join Community
                  </Button>
                </Link>
                <Link href="/programs">
                  <Button
                    data-testid="button-hero-explore-programs"
                    variant="outline"
                    className="h-auto rounded-full border-[#1212121a] bg-transparent px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium leading-6 text-[#121212] hover:bg-[#f2f2f2]"
                  >
                    Explore Programs
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <aside className="relative flex w-full justify-start lg:justify-end">
            <div className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#022082] blur-[40px] opacity-60" />
            <div className="pointer-events-none absolute -left-6 bottom-10 h-48 w-48 rounded-full bg-[#1212121a] blur-[32px]" />
            <Card className="relative w-full max-w-[480px] overflow-hidden rounded-[32px] border-0 bg-[#1e1e1e] p-0 shadow-[0px_25px_50px_-12px_#00000040]">
              <CardContent className="relative h-[380px] p-0 sm:h-[460px] lg:h-[580px]">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  alt="Young Minds Forum members at a community event in Islamabad"
                  src="/ymf-group-photo.jpg"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,18,18,0.92)_0%,rgba(18,18,18,0)_52%,rgba(18,18,18,0)_100%)]" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-end justify-between border-t border-[#ffffff33] pt-6">
                    <div className="inline-flex flex-col items-start gap-1">
                        <p className="font-body text-xs font-bold uppercase leading-4 tracking-[0.08em] text-[#6de0c7]">
                        Learn · Build · Connect · Grow
                      </p>
                      <h2 className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-light leading-8 tracking-[0] text-white">
                        Young Minds Forum
                      </h2>
                    </div>
                    <img
                      className="shrink-0"
                      alt=""
                      src="/figmaAssets/container.svg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </section>
  );
};
