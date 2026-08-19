import { Link } from "wouter";
import { Button } from "@/components/ui/button";

interface HeroButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
}

interface HeroBlockProps {
  label?: string;
  heading: string;
  accentText?: string;
  subtext: string;
  buttons: HeroButton[];
  backgroundImage?: string;
}

export const HeroBlock = ({
  label,
  heading,
  accentText,
  subtext,
  buttons,
  backgroundImage,
}: HeroBlockProps): JSX.Element => {
  return (
    <section
      className={`relative w-full overflow-hidden px-6 py-20 sm:px-8 lg:py-28 ${
        backgroundImage ? "bg-[#022082]" : "bg-white"
      }`}
    >
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-10"
        />
      )}
      <div className="relative mx-auto flex w-full max-w-[900px] flex-col items-center gap-7 text-center">
        {label && (
          <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
            {label}
          </p>
        )}
        <h1
          className={`font-display text-4xl font-semibold leading-[1.03] tracking-[-1.8px] sm:text-5xl sm:tracking-[-2.4px] lg:text-6xl lg:tracking-[-3px] ${
            backgroundImage ? "text-[#f2f2f2]" : "text-[#121212]"
          }`}
        >
          {heading}
          {accentText && (
            <>
              {" "}
              <span className="text-[#6de0c7]">{accentText}</span>
            </>
          )}
        </h1>
        <p
          className={`max-w-[620px] font-body text-lg font-normal leading-8 sm:text-xl ${
            backgroundImage ? "text-[#e7edf6]" : "text-[#4b5563]"
          }`}
        >
          {subtext}
        </p>
        {buttons.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-4">
            {buttons.map((btn) => {
              const isPrimary = btn.variant === "primary" || !btn.variant;
              const isGhost = btn.variant === "ghost";
              return (
                <Link key={btn.label} href={btn.href}>
                  <Button
                    data-testid={`button-hero-${btn.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`h-auto rounded-full px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium ${
                      backgroundImage
                        ? isPrimary
                          ? "bg-[#6de0c7] text-[#022082] hover:bg-[#6de0c7]/90"
                          : isGhost
                            ? "bg-transparent text-[#f2f2f299] underline hover:text-white"
                            : "border border-[#f2f2f233] bg-transparent text-white hover:bg-white/10"
                        : isPrimary
                          ? "bg-[#022082] text-white hover:bg-[#022082]/90"
                          : isGhost
                            ? "bg-transparent text-[#12121299] underline hover:text-[#121212]"
                            : "border border-[#1212121a] bg-transparent text-[#121212] hover:bg-[#f2f2f2]"
                    }`}
                  >
                    {btn.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
