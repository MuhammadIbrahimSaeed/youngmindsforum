import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Program } from "@shared/schema";

const statusConfig: Record<string, { label: string; className: string }> = {
  upcoming: { label: "Upcoming", className: "bg-[#6de0c7]/20 text-[#022082]" },
  open: { label: "Open", className: "bg-[#6de0c7] text-[#022082]" },
  past: { label: "Past", className: "bg-[#f2f2f2] text-[#12121299]" },
  planned: { label: "Coming Soon", className: "bg-[#022082]/10 text-[#022082]" },
};

interface ProgramCardProps {
  program: Program;
  variant?: "default" | "featured";
}

export const ProgramCard = ({
  program,
  variant = "default",
}: ProgramCardProps): JSX.Element => {
  const status = statusConfig[program.status] ?? { label: program.status, className: "bg-[#f2f2f2] text-[#12121299]" };
  const isFeatured = variant === "featured";

  return (
    <Card
      data-testid={`card-program-${program.name.toLowerCase().replace(/\s+/g, "-")}`}
      className={`h-full rounded-3xl border shadow-none transition-shadow hover:shadow-md ${
        isFeatured
          ? "border-[#022082]/20 bg-[#022082]"
          : "border-[#1212120d] bg-[#f2f2f2]"
      }`}
    >
      <CardContent className="flex h-full min-h-[240px] flex-col justify-between p-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <h3
              className={`[font-family:'Lato',Helvetica] text-xl font-medium leading-7 ${
                isFeatured ? "text-white" : "text-[#121212]"
              }`}
            >
              {program.name}
            </h3>
            <Badge
              className={`shrink-0 rounded-full border-0 px-3 py-1 text-xs font-bold tracking-[0.5px] ${status.className}`}
            >
              {status.label}
            </Badge>
          </div>
          <p
            className={`[font-family:'Lato',Helvetica] text-sm font-normal leading-5 ${
              isFeatured ? "text-[#f2f2f299]" : "text-[#12121299]"
            }`}
          >
            {program.description}
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <p
            className={`[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.6px] ${
              isFeatured ? "text-[#6de0c7]" : "text-[#022082]"
            }`}
          >
            {program.audience}
          </p>
          <div className="flex items-center justify-between gap-3">
            <p
              className={`[font-family:'Inter',Helvetica] text-xs font-normal ${
                isFeatured ? "text-[#f2f2f266]" : "text-[#12121266]"
              }`}
            >
              {program.date}
            </p>
            <div className="flex items-center gap-2">
              <Link href={`/programs/${program.id}`}>
                <Button
                  data-testid={`button-details-${program.name.toLowerCase().replace(/\s+/g, "-")}`}
                  variant="ghost"
                  className={`h-auto rounded-full px-4 py-2 [font-family:'Lato',Helvetica] text-sm font-medium ${
                    isFeatured
                      ? "text-[#6de0c7] hover:bg-white/10 hover:text-[#6de0c7]"
                      : "text-[#022082] hover:bg-[#022082]/10 hover:text-[#022082]"
                  }`}
                >
                  Details
                </Button>
              </Link>
              <Link href={`/contact?type=program&program=${encodeURIComponent(program.name)}`}>
                <Button
                  data-testid={`button-apply-${program.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`h-auto rounded-full px-5 py-2 [font-family:'Lato',Helvetica] text-sm font-medium ${
                    isFeatured
                      ? "bg-[#6de0c7] text-[#022082] hover:bg-[#6de0c7]/90"
                      : "bg-[#022082] text-white hover:bg-[#022082]/90"
                  }`}
                >
                  Apply
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
