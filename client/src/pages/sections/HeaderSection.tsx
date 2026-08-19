import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const infoRows = [
  {
    iconSrc: "/figmaAssets/fluent-mdl2-join-online-meeting-1.svg",
    iconAlt: "Fluent join",
    text: "Hybrid Learning (Onsite and Online)",
  },
  {
    items: [
      {
        iconSrc: "/figmaAssets/clarity-date-line.svg",
        iconAlt: "Clarity date line",
        text: "4 weeks",
      },
      {
        iconSrc: "/figmaAssets/vector-6.svg",
        iconAlt: "Vector",
        text: "4th April",
      },
    ],
  },
  {
    iconSrc: "/figmaAssets/vector.svg",
    iconAlt: "Vector",
    text: "12 - 2 PM PKT (Sat and Sun)",
  },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <div className="mx-auto w-full max-w-[1279px]">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_504px] lg:gap-4">
          <div className="flex min-w-0 flex-col justify-between gap-8 lg:min-h-[630px]">
            <div className="flex min-w-0 flex-col gap-8 pt-2 lg:max-w-[712px] lg:pt-[103px]">
              <header className="flex flex-col gap-6">
                <h1 className="[font-family:'Lato',Helvetica] text-[40px] font-bold leading-[0.95] tracking-[-2px] text-[#121212] sm:text-[56px] md:text-[72px] md:tracking-[-3.6px] lg:max-w-[640px] lg:text-[88px] lg:tracking-[-4.4px]">
                  <span>Business </span>
                  <span>Automation with </span>
                  <span className="text-[#6de0c7]">Agentic AI.</span>
                </h1>
                <p className="max-w-[512px] [font-family:'Lato',Helvetica] text-base font-normal leading-[1.625] tracking-[0] text-[#757575] sm:text-lg lg:text-xl lg:leading-[32.5px]">
                  This 4-week hybrid program explores the revolutionary world of
                  AI Agents. You will learn to design, deploy, and supervise
                  agents that plan and execute complex business tasks
                  independently.
                </p>
              </header>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:max-w-[664px]">
                <Button
                  type="button"
                  className="h-auto rounded-full bg-[#022082] px-8 py-4 [font-family:'Lato',Helvetica] text-lg font-medium leading-7 text-white hover:bg-[#022082]/95"
                >
                  Enroll Now
                </Button>
                <div className="flex max-w-[255px] flex-col items-start justify-center gap-0">
                  {infoRows.map((row, index) =>
                    "items" in row ? (
                      <div
                        key={`info-row-${index}`}
                        className="inline-flex items-center gap-1"
                      >
                        {row.items.map((item) => (
                          <div
                            key={item.text}
                            className="inline-flex items-center gap-1"
                          >
                            <img
                              className="h-[15px] w-[15px] shrink-0"
                              alt={item.iconAlt}
                              src={item.iconSrc}
                            />
                            <span className="[font-family:'Lato',Helvetica] text-xs font-medium leading-7 tracking-[0] whitespace-nowrap text-black">
                              {item.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        key={`info-row-${index}`}
                        className="flex items-center gap-1"
                      >
                        <img
                          className="h-[15px] w-[15px] shrink-0"
                          alt={row.iconAlt}
                          src={row.iconSrc}
                        />
                        <span className="[font-family:'Lato',Helvetica] text-xs font-medium leading-7 tracking-[0] whitespace-nowrap text-black">
                          {row.text}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
          <aside className="relative flex w-full justify-start lg:justify-end">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#022082] blur-[32px]" />
            <div className="pointer-events-none absolute -left-8 bottom-10 h-48 w-48 rounded-full bg-[#1212121a] blur-[32px]" />
            <Card className="relative w-full max-w-[504px] overflow-hidden rounded-[32px] border-0 bg-[#1e1e1e] p-0 shadow-[0px_25px_50px_-12px_#00000040]">
              <CardContent className="relative h-[420px] p-0 sm:h-[520px] lg:h-[630px]">
                <img
                  className="absolute inset-0 h-full w-full object-cover"
                  alt="Image"
                  src="/figmaAssets/image.png"
                />
                <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,18,18,0.9)_0%,rgba(18,18,18,0)_50%,rgba(18,18,18,0)_100%)]" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-end justify-between border-t border-[#ffffff33] pt-6">
                    <div className="inline-flex flex-col items-start gap-1">
                      <p className="[font-family:'Liberation_Mono-Regular',Helvetica] text-xs font-normal leading-4 tracking-[0] text-[#6de0c7]">
                        4-Week Program
                      </p>
                      <h2 className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-light leading-8 tracking-[0] text-white">
                        Master the Future
                      </h2>
                    </div>
                    <img
                      className="shrink-0"
                      alt="Container"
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
