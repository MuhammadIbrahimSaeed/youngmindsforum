import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const curriculumItems = [
  {
    title: "Foundations & System Design (Week 1)",
    description:
      "Understand the evolution of agents and map out real-world workflows for automation.",
  },
  {
    title: "No-Code Building & Multi-Agent Flows (Week 2)",
    description:
      "Hands-on development with supervisor-worker models and human-escalation points.",
  },
  {
    title: "Governance & Professional Positioning (Weeks 3-4)",
    description:
      "Implement guardrails and learn to sell AI automation as a high-value freelance service.",
  },
];

export const AgenticAutomationSection = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f2f2f2] px-4 py-10 sm:px-6 md:px-10 lg:px-16 lg:py-24">
      <div className="mx-auto flex w-full max-w-[1237px] flex-col items-center">
        <Card className="w-full border-0 bg-transparent shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[376px_minmax(0,1fr)] lg:gap-[84px]">
              <header className="flex flex-col items-start gap-6 pt-1">
                <h2 className="[font-family:'Lato',Helvetica] text-5xl font-medium leading-[48px] tracking-[-1.20px] text-[#121212]">
                  Curriculum
                </h2>
                <p className="[font-family:'Lato',Helvetica] text-xl font-light leading-7 text-[#12121299]">
                  Designed to take you from foundations to building high-ROI
                  systems, with a dedicated track on how to sell these services.
                </p>
              </header>
              <div className="flex flex-col items-start justify-center gap-[33px] pt-1">
                {curriculumItems.map((item) => (
                  <article key={item.title} className="w-full max-w-[562px]">
                    <h3 className="[font-family:'Lato',Helvetica] text-2xl font-medium leading-8 text-[#121212]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[448px] [font-family:'Lato',Helvetica] text-base font-light leading-6 text-[#12121299]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="mt-10 flex justify-center lg:mt-16">
              <Button className="h-auto min-w-[212px] rounded-xl bg-[#022082] px-10 py-4 [font-family:'Lato',Helvetica] text-[32px] font-bold leading-5 text-white hover:bg-[#022082]/95">
                Register Now
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
