import { useQuery } from "@tanstack/react-query";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { CTABanner } from "@/components/CTABanner";
import { MapPin, Calendar } from "lucide-react";
import type { Event } from "@shared/schema";

export default function Gallery(): JSX.Element {
  const { data: allEvents = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const eventsWithPhotos = allEvents.filter(
    (e) => e.status === "past" && Array.isArray(e.images) && e.images.length > 0
  );

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="Gallery"
          heading="Moments from"
          accentText="YMF Events."
          subtext="A visual record of the workshops, meetups, buildathons, and networking sessions run by Young Minds Forum across Pakistan."
          buttons={[
            { label: "View All Events", href: "/events", variant: "primary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto w-full max-w-[1200px]">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">
                  Loading gallery…
                </p>
              </div>
            ) : eventsWithPhotos.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-4 py-24">
                <p
                  data-testid="text-gallery-empty"
                  className="[font-family:'Space_Grotesk',Helvetica] text-xl font-semibold text-[#121212]"
                >
                  No photos yet
                </p>
                <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">
                  Photos from past events will appear here once added.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-16">
                {eventsWithPhotos.map((event) => (
                  <div key={event.id} className="flex flex-col gap-6" data-testid={`section-gallery-${event.id}`}>
                    <div className="flex flex-col gap-2 border-b border-[#1212120d] pb-5">
                      <h2
                        data-testid={`heading-event-${event.id}`}
                        className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-semibold text-[#121212]"
                      >
                        {event.name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#022082]" />
                          <span className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
                            {event.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#022082]" />
                          <span className="[font-family:'Lato',Helvetica] text-xs text-[#12121299]">
                            {event.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                      {(event.images ?? []).map((src, i) => (
                        <a
                          key={i}
                          href={src}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid={`img-gallery-${event.id}-${i}`}
                          className="group overflow-hidden rounded-2xl bg-[#f2f2f2] aspect-square block"
                        >
                          <img
                            src={src}
                            alt={`${event.name} — photo ${i + 1}`}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <CTABanner
          heading="Attend the next event."
          subtext="Register for upcoming YMF events and be part of Pakistan's growing AI and innovation community."
          buttons={[
            { label: "View Events", href: "/events", variant: "primary" },
            { label: "Join Community", href: "/community", variant: "outline" },
          ]}
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
