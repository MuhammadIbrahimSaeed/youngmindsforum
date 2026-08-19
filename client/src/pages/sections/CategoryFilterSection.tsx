import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const featureItems = [
  {
    title: "Solve Complex Inefficiency",
    description:
      "Move past manual bottlenecks with systems that can reason through multi-step tasks.",
  },
  {
    title: "Broad Domain Impact",
    description:
      "Automate workflows regardless of your field - no programming background is required.",
  },
  {
    title: "Practical Business Logic",
    description:
      "Focus on converting your daily work into automated decisions and effective actions.",
  },
];

export const CategoryFilterSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f2f2f2] px-6 py-10 md:px-10 md:py-12 lg:px-16 lg:py-14">
      <div className="mx-auto w-full max-w-[1309px]">
        <Card className="h-auto border-0 bg-transparent shadow-none">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[376px_minmax(0,1fr)] lg:gap-20">
              <header className="flex flex-col justify-start">
                <div className="flex flex-col gap-6">
                  <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-[40px] tracking-[-1.2px] text-[#121212] md:text-5xl md:leading-[48px]">
                    The manual work
                    <br />
                    trap.
                  </h2>
                  <p className="[font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#12121299] md:text-xl">
                    Professional workloads are often bogged down by repetitive
                    tasks that are mundane and time-consuming. This bootcamp
                    helps you break free through practical AI systems.
                  </p>
                </div>
              </header>
              <div className="flex flex-col justify-center">
                <div className="flex flex-col">
                  {featureItems.map((item, index) => (
                    <article
                      key={item.title}
                      className="flex flex-col py-4 first:pt-0 last:pb-0"
                    >
                      <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium leading-8 text-[#121212] md:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-md [font-family:'Lato',Helvetica] text-sm font-light leading-6 text-[#12121299] md:text-base">
                        {item.description}
                      </p>
                      {index < featureItems.length - 1 && (
                        <Separator className="mt-4 bg-[#1212121a]" />
                      )}
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
