import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { SectionHeading } from "@/components/SectionHeading";
import { CTABanner } from "@/components/CTABanner";
import { organisationServices } from "@/data/constants";
import { CheckCircle } from "lucide-react";
import { BookTrainingForm } from "@/components/forms/BookTrainingForm";

const offerings = [
  {
    title: "AI Training for Teams",
    description: "From awareness sessions to deep-dive bootcamps — we design and deliver AI training programs that meet your team where they are.",
  },
  {
    title: "University Collaboration",
    description: "Partner with YMF to run innovation programs, workshops, and buildathons at your institution, bridging academia and industry.",
  },
  {
    title: "Buildathon & Event Execution",
    description: "Let YMF design and run a custom hackathon or buildathon for your organisation, complete with mentors, judges, and community reach.",
  },
  {
    title: "Youth Engagement Programs",
    description: "Tap into Pakistan's young talent pool through custom engagement campaigns, campus programs, and community initiatives.",
  },
  {
    title: "Corporate Consultancy",
    description: "Strategic guidance on AI adoption, workflow automation, and building internal AI capabilities within your organisation.",
  },
];

export default function ForOrganisations(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="For Organisations"
          heading="AI Training & Innovation"
          accentText="for Your Team."
          subtext="YMF helps companies, universities, and public-sector organisations build AI awareness, upskill teams, engage young talent, and design innovation programs."
          buttons={[
            { label: "Book Training", href: "#book", variant: "primary" },
            { label: "Request Proposal", href: "/contact", variant: "secondary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[1200px] flex flex-col gap-16">
            <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
              <div className="flex flex-col gap-12">
                {offerings.map((item) => (
                  <div key={item.title} className="flex flex-col gap-3">
                    <h3 className="[font-family:'Lato',Helvetica] text-2xl font-medium text-[#121212]">{item.title}</h3>
                    <p className="max-w-[560px] [font-family:'Lato',Helvetica] text-base font-light leading-7 text-[#12121299]">{item.description}</p>
                    <div className="mt-1 h-px w-full bg-[#1212120d]" />
                  </div>
                ))}
              </div>

              <div className="w-full max-w-[360px]">
                <div className="sticky top-24 flex flex-col gap-6 rounded-3xl bg-[#022082] p-8">
                  <div>
                    <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">What We Offer</p>
                    <h3 className="mt-3 [font-family:'Lato',Helvetica] text-xl font-medium text-[#f2f2f2]">Our Services</h3>
                  </div>
                  <div className="flex flex-col gap-3">
                    {organisationServices.map((service) => (
                      <div key={service} className="flex items-start gap-3">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6de0c7]" />
                        <p className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#f2f2f2]">{service}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-3">
                    <a
                      href="#book"
                      data-testid="button-book-training-sidebar"
                      className="inline-flex h-auto items-center justify-center rounded-full bg-[#6de0c7] px-6 py-3 text-center [font-family:'Lato',Helvetica] text-sm font-medium text-[#022082] hover:bg-[#6de0c7]/90 transition-colors"
                    >
                      Book Training
                    </a>
                    <a
                      href="/contact"
                      data-testid="button-request-proposal"
                      className="inline-flex h-auto items-center justify-center rounded-full border border-[#f2f2f233] bg-transparent px-6 py-3 text-center [font-family:'Lato',Helvetica] text-sm font-medium text-[#f2f2f2] hover:bg-white/10 transition-colors"
                    >
                      Request Proposal
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="book" className="w-full bg-[#f2f2f2] px-6 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto w-full max-w-[680px]">
            <div className="flex flex-col items-center gap-8 text-center">
              <SectionHeading
                label="Get Started"
                title="Book a Training Session"
                subtitle="Tell us about your team and we'll design the right program for you."
                centered
              />
              <div className="w-full rounded-3xl bg-white p-8 shadow-sm">
                <BookTrainingForm />
              </div>
            </div>
          </div>
        </section>

        <CTABanner
          heading="Ready to build AI capability in your organisation?"
          subtext="From single sessions to multi-month programs — YMF delivers results."
          buttons={[
            { label: "Book Training", href: "#book", variant: "primary" },
            { label: "Partner With Us", href: "/partners", variant: "outline" },
          ]}
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
