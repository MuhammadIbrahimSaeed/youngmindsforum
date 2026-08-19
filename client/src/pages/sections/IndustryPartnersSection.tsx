import { Card, CardContent } from "@/components/ui/card";

const partners = [
  "Zindigi Prize",
  "Elements Interactive",
  "Google",
  "Grey Factor",
  "Islamabad Women Chamber of Commerce and Industries",
];

export const IndustryPartnersSection = (): JSX.Element => {
  return (
    <section
      aria-labelledby="industry-partners-heading"
      className="w-full border-t border-[#1212120d] bg-[#f2f2f2]"
    >
      <div className="mx-auto flex min-h-[195px] w-full max-w-[1100px] items-center justify-center px-4 py-10 sm:px-6">
        <Card className="w-full border-0 bg-transparent shadow-none">
          <CardContent className="p-0">
            <p
              id="industry-partners-heading"
              className="[font-family:'Lato',Helvetica] text-center text-[12px] font-normal leading-[1.35] tracking-[0] text-black sm:text-[18px] md:text-[22px] lg:text-[28px] lg:leading-[38.9px]"
            >
              <span className="font-bold">Industry Partners: </span>
              {partners.map((partner, index) => (
                <span key={partner}>
                  {partner}
                  {index < partners.length - 1 && (
                    <span className="text-[#12121266]"> · </span>
                  )}
                </span>
              ))}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
