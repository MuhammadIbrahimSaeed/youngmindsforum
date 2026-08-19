import { useQuery } from "@tanstack/react-query";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { SectionHeading } from "@/components/SectionHeading";
import { PartnerLogoGrid } from "@/components/PartnerLogoGrid";
import { CTABanner } from "@/components/CTABanner";
import { PartnerForm } from "@/components/forms/PartnerForm";
import type { Partner } from "@shared/schema";

const partnerCategories: { label: string; key: string; description: string }[] = [
  { key: "technology", label: "Technology Partners", description: "Platforms and tools powering our programs and community." },
  { key: "venue", label: "Venue Partners", description: "Coworking spaces and venues hosting YMF events and programs." },
  { key: "community", label: "Community Partners", description: "Organisations aligned on building Pakistan's youth ecosystem." },
  { key: "ecosystem", label: "Ecosystem Partners", description: "Fellowships, prizes, and initiatives expanding opportunities for young people." },
  { key: "corporate", label: "Corporate Partners", description: "Companies and chambers working with YMF on youth engagement." },
  { key: "media", label: "Media Partners", description: "Media and communications partners amplifying our reach." },
];

const whyPartner = [
  { title: "Access Pakistan's Youth Ecosystem", desc: "Reach students, professionals, freelancers, and founders across Pakistan's tech and startup scene." },
  { title: "Co-create Programs", desc: "Partner on bootcamps, buildathons, workshops, and events with YMF's established community and delivery capability." },
  { title: "Brand Visibility", desc: "Get featured across YMF's events, website, social channels, and community channels." },
  { title: "Talent Pipeline", desc: "Connect with top YMF alumni and community members for hiring, internships, and collaboration." },
];

export default function Partners(): JSX.Element {
  const { data: allPartners = [], isLoading } = useQuery<Partner[]>({
    queryKey: ["/api/partners"],
  });

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="Partners"
          heading="Trusted by Partners Across"
          accentText="Tech and Youth Development."
          subtext="We work with technology platforms, coworking spaces, ecosystem partners, and youth development initiatives to create practical learning and growth opportunities."
          buttons={[
            { label: "Become a Partner", href: "#partner-form", variant: "primary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-20">
            {isLoading ? (
              <div className="flex items-center justify-center py-20 text-[#12121299] [font-family:'Lato',Helvetica]">Loading partners...</div>
            ) : (
              partnerCategories.map((cat) => {
                const catPartners = allPartners.filter((p) => p.category === cat.key);
                if (catPartners.length === 0) return null;
                return (
                  <div key={cat.key} className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                      <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">{cat.label}</h3>
                      <p className="[font-family:'Lato',Helvetica] text-sm font-light text-[#12121299]">{cat.description}</p>
                    </div>
                    <PartnerLogoGrid partners={catPartners} />
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="w-full bg-[#f2f2f2] px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="grid gap-12 lg:grid-cols-2">
              <SectionHeading
                label="Why Partner With YMF"
                title="Grow With Pakistan's Youth Ecosystem"
                subtitle="Partnering with YMF gives your organisation direct access to one of Pakistan's most active youth innovation communities."
              />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {whyPartner.map((item) => (
                  <div key={item.title} className="flex flex-col gap-2 rounded-2xl border border-[#1212120d] bg-white p-6">
                    <h4 className="[font-family:'Lato',Helvetica] text-base font-medium text-[#121212]">{item.title}</h4>
                    <p className="[font-family:'Lato',Helvetica] text-sm font-light leading-6 text-[#12121299]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="partner-form" className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[680px]">
            <div className="flex flex-col items-center gap-8 text-center">
              <SectionHeading
                label="Partner With Us"
                title="Let's Build Together"
                subtitle="Tell us about your organisation and how you'd like to work with YMF."
                centered
              />
              <div className="w-full rounded-3xl bg-[#f2f2f2] p-8">
                <PartnerForm />
              </div>
            </div>
          </div>
        </section>

        <CTABanner
          heading="Ready to partner with YMF?"
          subtext="Join leading organisations working with Pakistan's youth innovation ecosystem."
          buttons={[
            { label: "Become a Partner", href: "#partner-form", variant: "primary" },
            { label: "Contact Us", href: "/contact", variant: "outline" },
          ]}
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
