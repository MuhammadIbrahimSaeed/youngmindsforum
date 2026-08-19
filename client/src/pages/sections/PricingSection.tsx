import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const pricingPlans = [
  {
    name: "STANDARD",
    price: "PKR 25,000",
    buttonLabel: "Apply Now",
    muted: true,
    highlighted: false,
    limited: false,
  },
  {
    name: "EARLY BIRD",
    price: "PKR 20,000",
    buttonLabel: "Apply Now",
    muted: false,
    highlighted: true,
    limited: true,
  },
];

export const PricingSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#022082] px-4 py-8 sm:px-8 sm:py-12 md:px-12 md:py-16 lg:px-16 lg:py-20 xl:py-24">
      <div className="mx-auto flex w-full max-w-[1098px] items-center justify-center">
        <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 md:gap-[87px]">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative h-full rounded-[32px] border shadow-none ${
                plan.highlighted
                  ? "border-transparent bg-[#6de0c7]"
                  : "border-[#f2f2f21a] bg-[#f2f2f233]"
              }`}
            >
              <CardContent
                className={`relative flex h-full min-h-[260px] flex-col p-8 md:min-h-[404px] ${
                  plan.highlighted ? "gap-5" : "justify-between"
                }`}
              >
                {plan.highlighted && (
                  <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[#ffffff01] shadow-[0px_25px_50px_-12px_#ff4f0033]" />
                )}

                {plan.limited && (
                  <Badge className="absolute right-4 top-4 h-[43px] rounded-full bg-[#00000033] px-5 text-center [font-family:'Lato',Helvetica] text-xs font-bold tracking-[0.50px] text-white hover:bg-[#00000033]">
                    LIMITED
                  </Badge>
                )}

                <header className="relative z-10 flex flex-col items-start gap-10">
                  <h3
                    className={`flex h-5 items-center [font-family:'Lato',Helvetica] text-xl font-bold leading-5 tracking-[1.40px] whitespace-nowrap ${
                      plan.highlighted ? "text-[#f2f2f2]" : "text-[#f2f2f280]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`flex h-9 items-center [font-family:'Lato',Helvetica] text-4xl font-bold leading-9 whitespace-nowrap sm:text-5xl ${
                      plan.highlighted
                        ? "text-white"
                        : "text-white line-through [text-shadow:0px_4px_4px_#00000040]"
                    }`}
                  >
                    {plan.price}
                  </p>
                </header>
                <div className="relative z-10 mt-auto w-full pt-8">
                  <Button
                    type="button"
                    className={`h-auto w-full rounded-lg px-4 py-3 [font-family:'Lato',Helvetica] text-2xl leading-5 ${
                      plan.highlighted
                        ? "bg-[#022082] font-bold text-white hover:bg-[#022082]/90"
                        : "border border-[#f2f2f233] bg-transparent font-medium text-[#f2f2f2] hover:bg-white/5"
                    }`}
                    variant="ghost"
                  >
                    {plan.buttonLabel}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
