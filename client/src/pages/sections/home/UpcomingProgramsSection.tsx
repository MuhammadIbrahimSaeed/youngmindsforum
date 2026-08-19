import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ProgramCard } from "@/components/ProgramCard";
import type { Program } from "@shared/schema";

export const UpcomingProgramsSection = (): JSX.Element => {
  const { data: allPrograms = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const homepagePrograms = allPrograms
    .filter((p) => p.status === "upcoming" || p.status === "open" || p.status === "planned")
    .slice(0, 4);

  return (
    <section className="w-full bg-[#f2f2f2] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div className="flex flex-col gap-3">
            <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
              Upcoming Programs
            </p>
            <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212] md:text-5xl">
              Start building with AI.
            </h2>
          </div>
          <Link href="/programs">
            <Button
              data-testid="button-view-all-programs"
              variant="outline"
              className="h-auto shrink-0 rounded-full border-[#1212121a] bg-transparent px-6 py-3 [font-family:'Lato',Helvetica] text-sm font-medium text-[#121212] hover:bg-white"
            >
              View All Programs
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homepagePrograms.map((program, i) => (
            <ProgramCard
              key={program.id}
              program={program}
              variant={i === 1 ? "featured" : "default"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
