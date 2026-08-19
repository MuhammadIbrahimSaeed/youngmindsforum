import { useQuery } from "@tanstack/react-query";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HeroBlock } from "@/components/HeroBlock";
import { ProgramCard } from "@/components/ProgramCard";
import { CTABanner } from "@/components/CTABanner";
import { SectionHeading } from "@/components/SectionHeading";
import type { Program } from "@shared/schema";

export default function Programs(): JSX.Element {
  const { data: programs = [], isLoading } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const studentPrograms = programs.filter((p) => p.category === "students");
  const professionalPrograms = programs.filter((p) => p.category === "professionals" || p.category === "all");
  const founderPrograms = programs.filter((p) => p.category === "founders");
  const corporatePrograms = programs.filter((p) => p.category === "corporate");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <HeroBlock
          label="Programs"
          heading="Learn, Build, and"
          accentText="Grow with YMF."
          subtext="Hands-on programs, bootcamps, and training initiatives designed for students, professionals, freelancers, founders, and organisations."
          buttons={[
            { label: "Apply Now", href: "/contact", variant: "primary" },
          ]}
          backgroundImage="/figmaAssets/image.png"
        />

        <section className="w-full bg-white px-6 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-16">
            {isLoading ? (
              <div className="flex items-center justify-center py-20 text-[#12121299] [font-family:'Lato',Helvetica]">Loading programs...</div>
            ) : (
              <>
                {studentPrograms.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <SectionHeading
                      label="For Students"
                      title="Start Your Journey in AI"
                      subtitle="Programs designed to give students a head start in AI, technology, and entrepreneurship."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {studentPrograms.map((p) => (
                        <ProgramCard key={p.id} program={p} />
                      ))}
                    </div>
                  </div>
                )}

                {studentPrograms.length > 0 && professionalPrograms.length > 0 && (
                  <div className="h-px w-full bg-[#1212120d]" />
                )}

                {professionalPrograms.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <SectionHeading
                      label="For Professionals & Freelancers"
                      title="Upskill and Grow Your Career"
                      subtitle="Practical AI and automation programs for working professionals and freelancers looking to level up."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {professionalPrograms.map((p) => (
                        <ProgramCard key={p.id} program={p} />
                      ))}
                    </div>
                  </div>
                )}

                {professionalPrograms.length > 0 && founderPrograms.length > 0 && (
                  <div className="h-px w-full bg-[#1212120d]" />
                )}

                {founderPrograms.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <SectionHeading
                      label="For Founders"
                      title="Build and Launch Your Ideas"
                      subtitle="Programs and support for early-stage founders moving from idea to execution."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {founderPrograms.map((p) => (
                        <ProgramCard key={p.id} program={p} />
                      ))}
                    </div>
                  </div>
                )}

                {founderPrograms.length > 0 && corporatePrograms.length > 0 && (
                  <div className="h-px w-full bg-[#1212120d]" />
                )}

                {corporatePrograms.length > 0 && (
                  <div className="flex flex-col gap-8">
                    <SectionHeading
                      label="For Organisations"
                      title="AI Training for Teams"
                      subtitle="Corporate and institutional programs to upskill teams and engage young talent."
                    />
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {corporatePrograms.map((p) => (
                        <ProgramCard key={p.id} program={p} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        <CTABanner
          heading="Ready to apply?"
          subtext="Join thousands of students, professionals, and founders building with AI through YMF programs."
          buttons={[
            { label: "Apply Now", href: "/contact", variant: "primary" },
            { label: "Book Training", href: "/for-organisations", variant: "outline" },
          ]}
        />
      </main>
      <GlobalFooter />
    </div>
  );
}
