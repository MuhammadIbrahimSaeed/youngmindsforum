import { Card, CardContent } from "@/components/ui/card";

const instructorHighlights = [
  {
    iconSrc: "/figmaAssets/clarity-date-line.svg",
    iconAlt: "Clarity date line",
    title: "4 weeks",
    description: "Weekend Sessions",
  },
  {
    iconSrc: "/figmaAssets/fluent-mdl2-join-online-meeting.svg",
    iconAlt: "Fluent join",
    title: "Hybrid",
    description: "Onsite & Online Available",
  },
  {
    iconSrc: "/figmaAssets/vector-3.svg",
    iconAlt: "Vector",
    title: "Weekly Support",
    description: "Online TA Sessions",
  },
];

export const InstructorsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-4">
      <div className="mx-auto w-full max-w-[1109px] px-1 sm:px-4">
        <Card className="h-auto border-0 bg-transparent shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-3 items-stretch">
              {instructorHighlights.map((item, index) => (
                <article
                  key={item.title}
                  className={`flex min-h-[98px] flex-col items-center justify-center gap-[11px] px-3 py-2 text-center sm:px-4 ${
                    index > 0 ? "border-l border-[#1212121a]" : ""
                  }`}
                >
                  <img
                    className={`object-contain ${
                      index === 0
                        ? "h-[31px] w-[31px]"
                        : index === 1
                          ? "h-[29px] w-[29px]"
                          : "h-[29px] w-[42px]"
                    }`}
                    alt={item.iconAlt}
                    src={item.iconSrc}
                  />
                  <h3 className="[font-family:'Lato',Helvetica] text-lg font-bold leading-7 tracking-[0] text-[#121212]">
                    {item.title}
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-[19.5px] tracking-[0] text-[#12121280]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
