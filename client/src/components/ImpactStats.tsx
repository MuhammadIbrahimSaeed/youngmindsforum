import type { ImpactStat } from "@shared/schema";

interface ImpactStatsProps {
  stats: ImpactStat[];
  light?: boolean;
}

export const ImpactStats = ({
  stats,
  light = false,
}: ImpactStatsProps): JSX.Element => {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={stat.id}
          data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
          className={`flex flex-col items-center gap-2 text-center ${
            index > 0
              ? light
                ? "border-l border-[#f2f2f21a]"
                : "border-l border-[#1212120d]"
              : ""
          } px-4 first:pl-0`}
        >
          <p
            className={`[font-family:'Space_Grotesk',Helvetica] text-4xl font-bold leading-tight md:text-5xl ${
              light ? "text-[#6de0c7]" : "text-[#022082]"
            }`}
          >
            {stat.value}
          </p>
          <p
            className={`[font-family:'Lato',Helvetica] text-sm font-medium leading-5 ${
              light ? "text-[#f2f2f299]" : "text-[#12121299]"
            }`}
          >
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};
