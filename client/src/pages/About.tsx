import { useQuery } from "@tanstack/react-query";
import { Linkedin } from "lucide-react";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { ImpactStats } from "@/components/ImpactStats";
import { CTABanner } from "@/components/CTABanner";
import type { ImpactStat, TeamMember } from "@shared/schema";

function MemberCard({ member, accent = false }: { member: TeamMember; accent?: boolean }) {
  return (
    <div
      data-testid={`card-team-${member.id}`}
      className={`flex flex-col items-center gap-5 rounded-3xl border p-7 text-center ${
        accent
          ? "border-[#6de0c7]/40 bg-white shadow-[0_0_0_1px_rgba(109,224,199,0.12)]"
          : "border-[#1212120d] bg-white"
      }`}
    >
      {member.image ? (
        <img
          src={member.image}
          alt={member.name}
          className="h-20 w-20 rounded-full object-cover ring-2 ring-[#022082]/10"
        />
      ) : (
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold [font-family:'Lato',Helvetica] ${
            accent ? "bg-[#6de0c7]/20 text-[#022082]" : "bg-[#022082]/10 text-[#022082]"
          }`}
        >
          {member.name.charAt(0)}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <p className="[font-family:'Lato',Helvetica] text-base font-semibold text-[#121212]">
          {member.name}
        </p>
        <p
          className={`[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[0.6px] ${
            accent ? "text-[#22a98a]" : "text-[#022082]"
          }`}
        >
          {member.role}
        </p>
      </div>

      {member.linkedin && (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`link-linkedin-${member.id}`}
          className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors [font-family:'Lato',Helvetica] ${
            accent
              ? "border-[#6de0c7]/50 text-[#22a98a] hover:bg-[#6de0c7]/10"
              : "border-[#022082]/20 text-[#022082] hover:bg-[#022082]/5"
          }`}
        >
          <Linkedin className="h-3.5 w-3.5" />
          LinkedIn
        </a>
      )}
    </div>
  );
}

export default function About(): JSX.Element {
  const { data: stats = [] } = useQuery<ImpactStat[]>({
    queryKey: ["/api/impact-stats"],
  });

  const { data: team = [] } = useQuery<TeamMember[]>({
    queryKey: ["/api/team"],
  });

  const coreTeam = team.filter((m) => m.memberType !== "advisor");
  const advisors = team.filter((m) => m.memberType === "advisor");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="About YMF"
          heading="Building Pakistan's Youth"
          accentText="Innovation Ecosystem."
          subtext="Young Minds Forum was created to help young people in Pakistan access real opportunities in AI, entrepreneurship, and emerging technology."
          buttons={[
            { label: "Join Community", href: "/community", variant: "primary" },
            { label: "Explore Programs", href: "/programs", variant: "secondary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <div className="flex flex-col gap-6">
                <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212]">
                  Our Story
                </h2>
                <p className="[font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#12121299]">
                  Young Minds Forum started with a simple observation: Pakistan has an enormous pool of talented young people, but the infrastructure to help them grow, connect, and build was fragmented.
                </p>
                <p className="[font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#12121299]">
                  We set out to change that by building an ecosystem — not just a course, not just a club, but a complete platform for learning, building, and connecting.
                </p>
              </div>
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <h3 className="[font-family:'Lato',Helvetica] text-2xl font-medium leading-tight text-[#121212]">
                    Mission
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] text-base font-light leading-7 text-[#12121299]">
                    To democratise access to AI knowledge, entrepreneurship resources, and professional networks for young people across Pakistan.
                  </p>
                </div>
                <div className="h-px w-full bg-[#1212120d]" />
                <div className="flex flex-col gap-4">
                  <h3 className="[font-family:'Lato',Helvetica] text-2xl font-medium leading-tight text-[#121212]">
                    Vision
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] text-base font-light leading-7 text-[#12121299]">
                    A Pakistan where every ambitious young person — regardless of background — can build, grow, and lead in the AI and technology era.
                  </p>
                </div>
                <div className="h-px w-full bg-[#1212120d]" />
                <div className="flex flex-col gap-4">
                  <h3 className="[font-family:'Lato',Helvetica] text-2xl font-medium leading-tight text-[#121212]">
                    The Problem We Solve
                  </h3>
                  <p className="[font-family:'Lato',Helvetica] text-base font-light leading-7 text-[#12121299]">
                    Talented young Pakistanis face a gap between academic learning and real-world opportunities. YMF bridges that gap with hands-on programs, industry connections, and a supportive community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {coreTeam.length > 0 && (
          <section className="w-full bg-[#f2f2f2] px-6 py-16 sm:px-8 lg:py-24">
            <div className="mx-auto w-full max-w-[1100px]">
              <div className="flex flex-col gap-12">
                <div className="flex flex-col gap-3">
                  <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
                    Our Team
                  </p>
                  <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212]">
                    The people behind YMF.
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {coreTeam.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {advisors.length > 0 && (
          <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
            <div className="mx-auto w-full max-w-[1100px]">
              <div className="flex flex-col gap-12">
                <div className="flex flex-col gap-3">
                  <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
                    Advisory
                  </p>
                  <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212]">
                    Board of Advisors.
                  </h2>
                  <p className="[font-family:'Lato',Helvetica] max-w-[560px] text-base font-light leading-7 text-[#12121299]">
                    Industry leaders and ecosystem builders who guide YMF's growth and connect us to the broader innovation landscape.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                  {advisors.map((member) => (
                    <MemberCard key={member.id} member={member} accent />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="w-full bg-[#022082] px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px] flex flex-col items-center gap-12">
            <h2 className="[font-family:'Lato',Helvetica] text-center text-4xl font-medium leading-tight tracking-[-1.2px] text-[#f2f2f2] md:text-5xl">
              Our Impact
            </h2>
            {stats.length > 0 && <ImpactStats stats={stats} light />}
          </div>
        </section>

        <CTABanner
          heading="Ready to grow with YMF?"
          subtext="Whether you want to learn, build, or connect — YMF gives you the platform to do it."
          buttons={[
            { label: "Join Community", href: "/community", variant: "primary" },
            { label: "Partner With Us", href: "/partners", variant: "outline" },
          ]}
          light
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
