import { useQuery } from "@tanstack/react-query";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { EventCard } from "@/components/EventCard";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/SectionHeading";
import type { Event } from "@shared/schema";

export default function Events(): JSX.Element {
  const { data: allEvents = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const upcomingEvents = allEvents.filter((e) => e.status === "upcoming");
  const pastEvents = allEvents.filter((e) => e.status === "past");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="Events"
          heading="Connect, Learn, and"
          accentText="Build Together."
          subtext="Workshops, meetups, buildathons, summits, and networking sessions designed to bring Pakistan's tech and innovation community together."
          buttons={[
            { label: "Register for an Event", href: "/contact", variant: "primary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16">
            {isLoading ? (
              <div className="flex items-center justify-center py-20 text-[#12121299] [font-family:'Lato',Helvetica]">Loading events...</div>
            ) : (
              <>
                {upcomingEvents.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <SectionHeading
                      label="Upcoming Events"
                      title="What's On"
                      subtitle="Register early — spots are limited."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {upcomingEvents.map((e) => (
                        <EventCard key={e.id} event={e} />
                      ))}
                    </div>
                  </div>
                )}

                {pastEvents.length > 0 && (
                  <>
                    {upcomingEvents.length > 0 && <div className="h-px w-full bg-[#1212120d]" />}
                    <div className="flex flex-col gap-8">
                      <SectionHeading
                        label="Past Events"
                        title="Event Recaps"
                        subtitle="A look back at the events we've run across Pakistan."
                      />
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {pastEvents.map((e) => (
                          <EventCard key={e.id} event={e} />
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            <div className="h-px w-full bg-[#1212120d]" />

            <div className="flex flex-col items-start gap-6 rounded-3xl bg-[#f2f2f2] p-8 md:p-12">
              <SectionHeading
                label="Host With YMF"
                title="Run an Event with Us"
                subtitle="YMF has the network, venues, and community to help you run impactful workshops, meetups, and buildathons."
              />
              <div className="flex flex-wrap gap-4">
                <a
                  href="/contact"
                  className="inline-flex h-auto items-center rounded-full bg-[#022082] px-8 py-3.5 [font-family:'Lato',Helvetica] text-base font-medium text-white hover:bg-[#022082]/90 transition-colors"
                  data-testid="button-host-event"
                >
                  Partner on an Event
                </a>
              </div>
            </div>
          </div>
        </section>

        <CTABanner
          heading="Don't miss the next event."
          subtext="Join the YMF community to get early access to event registrations and exclusive invites."
          buttons={[
            { label: "Join Community", href: "/community", variant: "primary" },
            { label: "View All Programs", href: "/programs", variant: "outline" },
          ]}
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
