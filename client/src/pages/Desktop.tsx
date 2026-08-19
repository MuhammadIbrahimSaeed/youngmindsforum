import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { HomepageHeroSection } from "./sections/home/HomepageHeroSection";
import { WhatIsYMFSection } from "./sections/home/WhatIsYMFSection";
import { WhatWeOfferSection } from "./sections/home/WhatWeOfferSection";
import { UpcomingProgramsSection } from "./sections/home/UpcomingProgramsSection";
import { ImpactSection } from "./sections/home/ImpactSection";
import { HomepagePartnersSection } from "./sections/home/HomepagePartnersSection";
import { MembershipSection } from "./sections/home/MembershipSection";
import { ForOrganisationsSection } from "./sections/home/ForOrganisationsSection";
import { HomepageCTABanner } from "./sections/home/HomepageCTABanner";

export const Desktop = (): JSX.Element => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1 w-full bg-white">
        <HomepageHeroSection />
        <WhatIsYMFSection />
        <WhatWeOfferSection />
        <UpcomingProgramsSection />
        <ImpactSection />
        <HomepagePartnersSection />
        <MembershipSection />
        <ForOrganisationsSection />
        <HomepageCTABanner />
      </main>
      <GlobalFooter />
    </div>
  );
};
