import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface CTAButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "outline";
}

interface CTABannerProps {
  heading: string;
  subtext?: string;
  buttons: CTAButton[];
  light?: boolean;
}

export const CTABanner = ({
  heading,
  subtext,
  buttons,
  light = false,
}: CTABannerProps): JSX.Element => {
  return (
    <section
      className={`w-full px-6 py-16 sm:px-8 lg:py-24 ${
        light ? "bg-[#f2f2f2]" : "bg-[#022082]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[960px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col gap-4">
          <h2
            className={`font-display text-3xl font-semibold leading-tight tracking-[-1.2px] sm:text-4xl md:text-5xl ${
              light ? "text-[#121212]" : "text-[#f2f2f2]"
            }`}
          >
            {heading}
          </h2>
          {subtext && (
            <p
              className={`mx-auto max-w-[560px] font-body text-lg font-normal leading-7 ${
                light ? "text-[#4b5563]" : "text-[#e7edf6]"
              }`}
            >
              {subtext}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {buttons.map((btn) => {
            const isPrimary = btn.variant === "primary" || !btn.variant;
            const isOutline = btn.variant === "outline";
            return (
              <Link key={btn.label} href={btn.href}>
                <Button
                  data-testid={`button-cta-${btn.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`h-auto rounded-full px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium ${
                    light
                      ? isPrimary
                        ? "bg-[#022082] text-white hover:bg-[#022082]/90"
                        : isOutline
                          ? "border border-[#022082] bg-transparent text-[#022082] hover:bg-[#022082]/5"
                          : "bg-[#6de0c7] text-[#022082] hover:bg-[#6de0c7]/90"
                      : isPrimary
                        ? "bg-[#6de0c7] text-[#022082] hover:bg-[#6de0c7]/90"
                        : isOutline
                          ? "border border-[#f2f2f233] bg-transparent text-[#f2f2f2] hover:bg-white/10"
                          : "bg-white text-[#022082] hover:bg-white/90"
                  }`}
                >
                  {btn.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
