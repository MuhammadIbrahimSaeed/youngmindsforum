import { useQuery } from "@tanstack/react-query";
import { ImpactStats } from "@/components/ImpactStats";
import type { ImpactStat } from "@shared/schema";

export const ImpactSection = (): JSX.Element => {
  const { data: stats = [] } = useQuery<ImpactStat[]>({
    queryKey: ["/api/impact-stats"],
  });

  return (
    <section className="w-full overflow-hidden rounded-t-[64px] bg-[#022082] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
              Our Impact
            </p>
            <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#f2f2f2] md:text-5xl">
              Growing Pakistan's AI ecosystem.
            </h2>
          </div>
          {stats.length > 0 && <ImpactStats stats={stats} light />}
        </div>
      </div>
    </section>
  );
};
