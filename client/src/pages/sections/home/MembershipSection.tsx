import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { membershipBenefits, membershipFee } from "@/data/constants";
import { CheckCircle } from "lucide-react";

const audienceGroups = [
  "Students",
  "Freelancers",
  "Working Professionals",
  "Founders",
  "Builders",
];

export const MembershipSection = (): JSX.Element => {
  return (
    <section className="w-full bg-[#f2f2f2] px-6 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#022082]">
                Community
              </p>
              <h2 className="[font-family:'Lato',Helvetica] text-4xl font-medium leading-tight tracking-[-1.2px] text-[#121212] md:text-5xl">
                Join the YMF Community
              </h2>
              <p className="[font-family:'Lato',Helvetica] text-lg font-light leading-7 text-[#12121299]">
                Become part of a growing network of students, professionals,
                freelancers, founders, and builders working at the intersection
                of AI, entrepreneurship, and emerging technology.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="[font-family:'Lato',Helvetica] text-sm font-bold uppercase tracking-[1.4px] text-[#121212]">
                Who can join?
              </p>
              <div className="flex flex-wrap gap-2">
                {audienceGroups.map((group) => (
                  <span
                    key={group}
                    className="rounded-full border border-[#1212121a] bg-white px-4 py-1.5 [font-family:'Lato',Helvetica] text-sm font-medium text-[#121212]"
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <p className="[font-family:'Lato',Helvetica] text-sm font-bold uppercase tracking-[1.4px] text-[#121212]">
                Membership Benefits
              </p>
              <div className="flex flex-col gap-2.5">
                {membershipBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                    <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-6 text-[#12121299]">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="h-fit rounded-3xl border-0 bg-[#022082] shadow-[0px_25px_50px_-12px_#02208240]">
            <CardContent className="flex flex-col gap-8 p-10">
              <div className="flex flex-col gap-4">
                <p className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
                  Membership
                </p>
                <div className="grid grid-cols-2 gap-3">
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
                    <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 text-[#f2f2f2]">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>

              <Link href="/community">
                <Button
                  data-testid="button-apply-membership"
                  className="h-auto w-full rounded-full bg-[#6de0c7] px-8 py-4 [font-family:'Lato',Helvetica] text-base font-medium text-[#022082] hover:bg-[#6de0c7]/90"
                >
                  Apply for Membership
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
