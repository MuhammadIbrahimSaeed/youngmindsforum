import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

const offerings = [
  {
    title: "Programs & Bootcamps",
    description:
      "AI bootcamps, summer camps, workshops, and practical upskilling programs.",
    href: "/programs",
    icon: "/figmaAssets/ri-robot-2-line.svg",
    bg: "bg-white",
    border: "border border-[#1212120d]",
    titleColor: "text-[#121212]",
    descColor: "text-[#12121299]",
    linkColor: "text-[#022082]",
  },
  {
    title: "Events & Buildathons",
    description:
      "Hackathons, buildathons, meetups, networking sessions, and summits.",
    href: "/events",
    icon: "/figmaAssets/vector-2.svg",
    bg: "bg-[#022082]",
    border: "border-0",
    titleColor: "text-white",
    descColor: "text-[#f2f2f299]",
    linkColor: "text-[#6de0c7]",
  },
  {
    title: "Community & Opportunities",
    description:
      "Membership, curated jobs, partner discounts, mentorship, and ecosystem access.",
    href: "/community",
    icon: "/figmaAssets/mingcute-code-line.svg",
    bg: "bg-[#f2f2f2]",
    border: "border-0",
    titleColor: "text-[#121212]",
    descColor: "text-[#12121299]",
    linkColor: "text-[#022082]",
  },
  {
    title: "Corporate Training & Partnerships",
    description:
      "AI training, innovation programs, university collaborations, and corporate enablement.",
    href: "/for-organisations",
    icon: "/figmaAssets/fluent-mdl2-join-online-meeting.svg",
    bg: "bg-[#6de0c7]",
    border: "border-0",
    titleColor: "text-[#022082]",
    descColor: "text-[#022082]/70",
    linkColor: "text-[#022082]",
  },
];

export const WhatWeOfferSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mb-10 flex flex-col gap-3 lg:mb-12">
          <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
            What We Offer
          </p>
          <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212] md:text-5xl">
            Four ways to grow with YMF
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((item) => (
            <Link key={item.title} href={item.href}>
              <Card
                data-testid={`card-offer-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                className={`group h-full min-h-[280px] cursor-pointer rounded-3xl shadow-none transition-all hover:-translate-y-1 hover:shadow-md ${item.bg} ${item.border}`}
              >
                <CardContent className="flex h-full flex-col justify-between p-8">
                  <div className="flex flex-col gap-5">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-8 w-8 object-contain"
                    />
                    <div className="flex flex-col gap-3">
                      <h3
                        className={`[font-family:'Lato',Helvetica] text-xl font-medium leading-7 ${item.titleColor}`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`[font-family:'Lato',Helvetica] text-sm font-normal leading-5 ${item.descColor}`}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`mt-6 [font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] underline underline-offset-4 ${item.linkColor}`}
                  >
                    Learn More →
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
