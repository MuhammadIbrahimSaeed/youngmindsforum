import { Card, CardContent } from "@/components/ui/card";

const curriculumItems = [
  {
    title: "Autonomous Research Agent",
    description:
      "An agent that can plan, research, and report on data for any professional context.",
    icon: null,
    iconAlt: "",
    iconClassName: "",
  },
  {
    title: "Multi-Step Workflow System",
    description:
      "A robust system that handles complex tasks across different software platforms.",
    icon: "/figmaAssets/vector-2.svg",
    iconAlt: "Vector",
    iconClassName: "w-10 h-9",
  },
  {
    title: "Custom Business Solution",
    description:
      "A project tailored to your specific professional needs to drive measurable ROI.",
    icon: "/figmaAssets/group.png",
    iconAlt: "Group",
    iconClassName: "w-[41px] h-[41px]",
  },
  {
    title: "Freelance Portfolio Project",
    description:
      "A deployable agentic system that serves as a live demo to pitch to potential clients.",
    icon: null,
    iconAlt: "",
    iconClassName: "",
  },
];

export const CurriculumSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-0 sm:gap-12 lg:px-6 lg:gap-16">
        <header className="w-full border-b border-[#1212121a] pb-6 sm:pb-8">
          <h2 className="[font-family:'Lato',Helvetica] text-center text-2xl font-medium leading-tight tracking-[0] text-[#121212] sm:text-3xl lg:text-4xl lg:leading-10">
            What you will build.
          </h2>
        </header>
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {curriculumItems.map((item) => (
            <Card
              key={item.title}
              className="h-full rounded-3xl border-0 bg-[#f2f2f2] shadow-none"
            >
              <CardContent className="flex min-h-[228px] flex-col px-8 pb-8 pt-[30px]">
                {item.icon ? (
                  <img
                    className={item.iconClassName}
                    alt={item.iconAlt}
                    src={item.icon}
                  />
                ) : (
                  <div className="h-[41px]" aria-hidden="true" />
                )}

                <div className="mt-5">
                  <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium leading-7 tracking-[0] text-[#121212]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 max-w-[202px] [font-family:'Lato',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#12121299]">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
