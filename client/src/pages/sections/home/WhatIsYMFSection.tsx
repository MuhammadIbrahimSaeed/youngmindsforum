export const WhatIsYMFSection = (): JSX.Element => {
  return (
    <section className="w-full border-y border-[#1212120d] bg-[#f2f2f2] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-20 lg:items-start">
          <div className="shrink-0">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
              What is YMF?
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <p className="[font-family:'Lato',Helvetica] text-xl font-light leading-8 text-[#121212] sm:text-2xl sm:leading-9 lg:text-3xl lg:leading-[1.4]">
              Young Minds Forum is a youth innovation ecosystem designed to
              bridge the gap between learning and real-world opportunities. We
              run hands-on{" "}
              <span className="font-medium text-[#121212]">
                programs, bootcamps, buildathons, workshops, networking events,
                and corporate training initiatives
              </span>{" "}
              to help young people learn, build, and grow.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {["Learn", "Build", "Connect", "Grow"].map((word, i) => (
                <span
                  key={word}
                  className="flex items-center gap-3 [font-family:'Lato',Helvetica] text-sm font-bold uppercase tracking-[1.4px] text-[#022082]"
                >
                  {word}
                  {i < 3 && (
                    <span className="h-1 w-1 rounded-full bg-[#6de0c7]" />
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
