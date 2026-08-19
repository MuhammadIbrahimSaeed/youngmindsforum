import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Event } from "@shared/schema";

const typeLabels: Record<string, string> = {
  workshop: "Workshop",
  meetup: "Meetup",
  bootcamp: "Bootcamp",
  buildathon: "Buildathon",
  summit: "Summit",
  networking: "Networking",
  other: "Event",
};

interface EventCardProps {
  event: Event;
}

export const EventCard = ({ event }: EventCardProps): JSX.Element => {
  const isPast = event.status === "past";

  return (
    <Card
      data-testid={`card-event-${event.name.toLowerCase().replace(/\s+/g, "-")}`}
      className="h-full rounded-3xl border border-[#1212120d] bg-[#f2f2f2] shadow-none transition-shadow hover:shadow-md"
    >
      <CardContent className="flex h-full min-h-[220px] flex-col justify-between p-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <Badge className="rounded-full border-0 bg-[#022082]/10 px-3 py-1 text-xs font-bold tracking-[0.5px] text-[#022082]">
              {typeLabels[event.type] ?? event.type}
            </Badge>
            {isPast ? (
              <Badge className="rounded-full border-0 bg-[#f2f2f2] px-3 py-1 text-xs font-normal text-[#12121299]">
                Past
              </Badge>
            ) : (
              <Badge className="rounded-full border-0 bg-[#6de0c7] px-3 py-1 text-xs font-bold text-[#022082]">
                Upcoming
              </Badge>
            )}
          </div>
          <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium leading-7 text-[#121212]">
            {event.name}
          </h3>
          <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 text-[#12121299]">
            {event.description}
          </p>
          {event.recap && (
            <p className="mt-1 [font-family:'Inter',Helvetica] text-xs font-normal italic leading-5 text-[#12121266]">
              {event.recap}
            </p>
          )}
        </div>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <p className="[font-family:'Inter',Helvetica] text-xs font-medium text-[#121212]">
              {event.date}
            </p>
            <p className="[font-family:'Inter',Helvetica] text-xs font-normal text-[#12121266]">
              {event.location}
            </p>
          </div>
          {!isPast && (
            <Link href={`/contact?type=event&event=${encodeURIComponent(event.name)}`}>
              <Button
                data-testid={`button-register-${event.name.toLowerCase().replace(/\s+/g, "-")}`}
                className="h-auto rounded-full bg-[#022082] px-5 py-2 [font-family:'Lato',Helvetica] text-sm font-medium text-white hover:bg-[#022082]/90"
              >
                Register
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
