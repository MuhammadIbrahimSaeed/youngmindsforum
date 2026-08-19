import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { membershipBenefits, membershipFee } from "@/data/constants";
import { CheckCircle } from "lucide-react";
import { JoinCommunityForm } from "@/components/forms/JoinCommunityForm";

const partnerDiscounts = [
  {
    name: "ThinkYard",
    initial: "TY",
    color: "#022082",
    discount: "20% OFF",
    detail: "your first month",
    description: "Exclusive for YMF members",
  },
  {
    name: "Labourites Coworking",
    initial: "LC",
    color: "#0d6b56",
    discount: "10% OFF",
    detail: "all services",
    description: "Exclusive YMF member discount",
  },
  {
    name: "TechnoLabs",
    initial: "TL",
    color: "#1a1a2e",
    discount: "20% OFF",
    detail: "all services",
    description: "Exclusive YMF member discount",
  },
  {
    name: "Get Fuel'd",
    initial: "GF",
    color: "#b45309",
    discount: "10% OFF",
    detail: "",
    description: "Exclusive YMF member discount",
  },
];

const whoCanJoin = [
  { label: "Students", desc: "University and high school students interested in AI and tech." },
  { label: "Freelancers", desc: "Independent professionals building AI-powered services." },
  { label: "Working Professionals", desc: "Employed individuals looking to upskill in AI." },
  { label: "Founders", desc: "Early-stage entrepreneurs and startup teams." },
  { label: "Builders", desc: "Developers, designers, and makers building with AI." },
];

export default function Community(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="Community"
          heading="Join the YMF"
          accentText="Community."
          subtext="Become part of a growing network of students, professionals, freelancers, founders, and builders working at the intersection of AI, entrepreneurship, and emerging technology."
          buttons={[
            { label: "Apply for Membership", href: "#apply", variant: "primary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="grid gap-16 lg:grid-cols-2">
              <div className="flex flex-col gap-8">
                <SectionHeading
                  label="Who Can Join"
                  title="Built for Builders"
                  subtitle="YMF is open to anyone passionate about AI, technology, and building their future."
                />
                <div className="flex flex-col gap-4">
                  {whoCanJoin.map((item) => (
                    <div key={item.label} className="flex items-start gap-4 rounded-2xl border border-[#1212120d] bg-[#f2f2f2] p-5">
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#022082]" />
                      <div>
                        <p className="[font-family:'Lato',Helvetica] text-base font-medium text-[#121212]">{item.label}</p>
                        <p className="mt-0.5 [font-family:'Lato',Helvetica] text-sm font-normal text-[#12121299]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-8">
                <div className="rounded-3xl bg-[#022082] p-8 md:p-10">
                  <div className="flex flex-col gap-6">
                    <div>
                      <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
                        Membership
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1 rounded-2xl bg-[#6de0c7]/10 px-4 py-4">
                          <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1px] text-[#6de0c7]">Students</p>
                          <p className="[font-family:'Space_Grotesk',Helvetica] text-3xl font-bold leading-none text-white">Free</p>
                          <p className="[font-family:'Lato',Helvetica] text-xs text-[#f2f2f266]">Always free</p>
                        </div>
                        <div className="flex flex-col gap-1 rounded-2xl bg-[#f2f2f20d] px-4 py-4">
                          <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1px] text-[#f2f2f299]">Everyone else</p>
                          <p className="[font-family:'Space_Grotesk',Helvetica] text-3xl font-bold leading-none text-white">{membershipFee}</p>
                          <p className="[font-family:'Lato',Helvetica] text-xs text-[#f2f2f266]">Annual fee</p>
                        </div>
                      </div>
                    </div>
                    <div className="h-px w-full bg-[#f2f2f21a]" />
                    <div className="flex flex-col gap-3">
                      {membershipBenefits.map((benefit) => (
                        <div key={benefit} className="flex items-start gap-3">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6de0c7]" />
                          <p className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#f2f2f2]">{benefit}</p>
                        </div>
                      ))}
                    </div>
                    <a
                      href="#apply"
                      data-testid="button-apply-membership"
                      className="mt-2 inline-flex h-auto items-center justify-center rounded-full bg-[#6de0c7] px-8 py-3.5 text-center [font-family:'Lato',Helvetica] text-base font-medium text-[#022082] hover:bg-[#6de0c7]/90 transition-colors"
                    >
                      Apply for Membership
                    </a>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#1212120d] bg-[#f2f2f2] p-8">
                  <h3 className="[font-family:'Lato',Helvetica] text-xl font-medium text-[#121212]">Campus Ambassadors & Volunteers</h3>
                  <p className="mt-3 [font-family:'Lato',Helvetica] text-sm font-light leading-6 text-[#12121299]">
                    Interested in representing YMF at your university or organisation? We're looking for passionate campus ambassadors and community volunteers across Pakistan.
                  </p>
                  <a
                    href="/contact"
                    data-testid="button-ambassador"
                    className="mt-5 inline-flex h-auto items-center rounded-full border border-[#022082] bg-transparent px-6 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-[#022082] hover:bg-[#022082]/5 transition-colors"
                  >
                    Become an Ambassador
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partner Discounts */}
        <section className="w-full bg-[#022082] px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1100px]">
            <div className="flex flex-col gap-12">
              <SectionHeading
                label="Member Benefits"
                title="Exclusive Member Discounts"
                subtitle="Enjoy special offers and discounts from businesses supporting the Young Minds Forum community."
                centered
                light
              />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {partnerDiscounts.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex flex-col rounded-3xl bg-white p-6 shadow-sm"
                  >
                    {/* Logo placeholder */}
                    <div
                      className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-bold text-white [font-family:'Space_Grotesk',Helvetica]"
                      style={{ backgroundColor: partner.color }}
                    >
                      {partner.initial}
                    </div>

                    {/* Partner name */}
                    <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.2px] text-[#12121266]">
                      {partner.name}
                    </p>

                    {/* Discount */}
                    <div className="mt-2 flex flex-wrap items-baseline gap-1">
                      <span className="[font-family:'Space_Grotesk',Helvetica] text-4xl font-bold leading-none text-[#022082]">
                        {partner.discount}
                      </span>
                      {partner.detail && (
                        <span className="[font-family:'Lato',Helvetica] text-sm font-light text-[#12121299]">
                          {partner.detail}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="mt-3 flex-1 [font-family:'Lato',Helvetica] text-sm font-normal leading-5 text-[#12121299]">
                      {partner.description}
                    </p>

                    {/* CTA */}
                    <a
                      href="/contact"
                      className="mt-5 inline-flex items-center justify-center rounded-full bg-[#6de0c7] px-5 py-2.5 text-center [font-family:'Lato',Helvetica] text-sm font-medium text-[#022082] transition-colors hover:bg-[#6de0c7]/85"
                    >
                      Claim Discount
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="apply" className="w-full bg-[#f2f2f2] px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[680px]">
            <div className="flex flex-col items-center gap-8 text-center">
              <SectionHeading
                label="Apply"
                title="Join the YMF Community"
                subtitle="Fill in your details and we'll get back to you within 48 hours."
                centered
              />
              <div className="w-full rounded-3xl bg-white p-8 shadow-sm">
                <JoinCommunityForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
