import { Card, CardContent } from "@/components/ui/card";

const featureList = [
  {
    id: "01",
    title: "Autonomy",
    description:
      "Agents can operate with human oversight to plan and execute multi-step tasks.",
  },
  {
    id: "02",
    title: "Reasoning",
    description:
      "Agents analyze data and make decisions based on defined logical roles (planner, executor, reviewer).",
  },
  {
    id: "03",
    title: "Tool Integration",
    description:
      "Easily connect agents to Google Workspace, Microsoft 365, and other business software.",
  },
  {
    id: "04",
    title: "No-Code Building",
    description:
      "Build powerful systems using tools like make.com and n8n without writing complex code.",
  },
];

const automationCards = [
  {
    title: "Autonomy",
    icon: null,
    className: "md:col-start-1 md:row-start-1 md:min-h-[106px] justify-end",
    titleClassName: "pt-14",
  },
  {
    title: "Tool Integration",
    icon: {
      src: "/figmaAssets/vector-8.svg",
      alt: "Tool Integration icon",
      className: "h-[31px] w-[31px]",
    },
    className:
      "md:col-start-2 md:row-start-1 md:min-h-[105px] justify-start pt-6",
    titleClassName: "",
  },
  {
    title: "Reasoning",
    icon: {
      src: "/figmaAssets/vector-7.svg",
      alt: "Reasoning icon",
      className: "h-8 w-8",
    },
    className:
      "md:col-start-1 md:row-start-2 md:min-h-[77px] justify-start pt-5",
    titleClassName: "",
  },
  {
    title: "No-Code Building",
    icon: {
      src: "/figmaAssets/mingcute-code-line.svg",
      alt: "No-Code Building icon",
      className: "h-[35px] w-[35px]",
    },
    className:
      "md:col-start-2 md:row-start-2 md:min-h-[107px] justify-start pt-[25px]",
    titleClassName: "",
  },
];

export const ManualWorkTrapSection = (): JSX.Element => {
  return (
    <section className="relative w-full overflow-hidden rounded-t-[80px] bg-[#022082] px-4 py-16 sm:px-6 md:px-10 md:py-20 lg:px-12 xl:px-[72px]">
      <div className="mx-auto flex w-full max-w-[1296px] flex-col gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-[88px]">
        <article className="w-full max-w-[599.5px]">
          <header className="flex flex-col gap-4">
            <h2 className="[font-family:'Lato',Helvetica] text-5xl font-medium leading-[1.02] tracking-[-1.8px] text-[#f2f2f2] sm:text-6xl lg:text-7xl lg:leading-[72px]">
              Agentic
              <br />
              Automation.
            </h2>
            <p className="max-w-[537px] [font-family:'Inter',Helvetica] text-base font-light leading-7 text-[#f2f2f299] sm:text-lg lg:text-xl">
              Agentic AI is the next generation of automation. It goes beyond
              simple co-pilots by enabling AI agents to reason, use tools, and
              execute workflows independently.
            </p>
          </header>
          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 sm:gap-y-10">
            {featureList.map((feature) => (
              <div key={feature.id} className="flex flex-col items-start">
                <p className="[font-family:'Lato',Helvetica] text-3xl font-normal leading-9 text-[#6de0c7]">
                  {feature.id}
                </p>
                <h3 className="mt-2 [font-family:'Lato',Helvetica] text-lg font-medium leading-7 text-white">
                  {feature.title}
                </h3>
                <p className="mt-1 max-w-[300px] [font-family:'Inter',Helvetica] text-sm font-normal leading-5 text-[#f2f2f280]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </article>
        <div className="w-full max-w-[599.5px]">
          <div className="relative rounded-full border border-[#f2f2f21a] p-4 sm:p-6 md:px-12 md:py-[72px]">
            <div className="pointer-events-none absolute inset-px rounded-full border border-[#f2f2f20d]" />
            <div className="relative grid min-h-[300px] grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[153px_107px] md:gap-x-[28px] md:gap-y-[34px]">
              {automationCards.map((card) => (
                <Card
                  key={card.title}
                  className={`border border-[#f2f2f21a] bg-[#f2f2f20d] shadow-none backdrop-blur-[2px] ${card.className} rounded-3xl`}
                >
                  <CardContent className="flex h-full flex-col items-start px-[25px] pb-5">
                    {card.icon ? (
                      <img
                        className={card.icon.className}
                        alt={card.icon.alt}
                        src={card.icon.src}
                      />
                    ) : null}
                    <p
                      className={`[font-family:'Lato',Helvetica] text-base font-medium leading-6 text-white ${card.titleClassName}`}
                    >
                      {card.title}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
