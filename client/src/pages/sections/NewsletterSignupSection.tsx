import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const contactItems = [
  {
    title: "Still have questions?",
    content: "Contact us on WhatsApp",
  },
  {
    title: "For inquiries:",
    content: "info@ymforum.org",
    href: "mailto:info@ymforum.org",
  },
];

const socialIcons = [
  {
    alt: "Ic baseline facebook",
    src: "/figmaAssets/ic-baseline-facebook.svg",
    className: "w-[29px] h-[29px]",
  },
  {
    alt: "Mdi twitter",
    src: "/figmaAssets/mdi-twitter.svg",
    className: "w-7 h-7",
  },
  {
    alt: "Vector",
    src: "/figmaAssets/vector-1.svg",
    className: "w-[22px] h-[22px]",
  },
];

export const NewsletterSignupSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#022082]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-12 sm:px-10 lg:px-[108px] lg:py-[100px]">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_431px] lg:gap-12">
          <div className="flex min-w-0 flex-col">
            <div className="mb-6 flex h-[116px] items-start">
              <img
                className="h-[116px] w-[231px] object-contain"
                alt="Artboard white"
                src="/figmaAssets/artboard-white-1.png"
              />
            </div>
            <div className="flex max-w-md flex-col items-start">
              <p className="mt-[-1.00px] [font-family:'Lato',Helvetica] text-lg font-light leading-7 tracking-[0] text-[#f2f2f2]">
                Young Minds Forum is a global youth platform building the next
                generation of AI leaders, entrepreneurs, and decision-makers.
              </p>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:items-start">
              {contactItems.map((item) => (
                <div key={item.title} className="min-w-0">
                  <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#f2f2f2]">
                    <span className="font-bold">
                      {item.title}
                      <br />
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span className="[font-family:'Inter',Helvetica] underline">
                          {item.content}
                        </span>
                      </a>
                    ) : (
                      <span className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#f2f2f2]">
                        {item.content}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-start">
              <Button
                type="button"
                className="h-auto w-full rounded-lg bg-[#f2f2f2] px-6 py-3 [font-family:'Lato',Helvetica] text-sm font-bold leading-5 tracking-[0] text-[#022082] hover:bg-[#f2f2f2]/90 sm:w-[173px]"
              >
                Contact Us
              </Button>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-[3px]">
                  {socialIcons.map((icon) => (
                    <img
                      key={icon.alt}
                      className={icon.className}
                      alt={icon.alt}
                      src={icon.src}
                    />
                  ))}
                </div>
                <p className="[font-family:'Lato',Helvetica] text-[11px] font-normal leading-5 tracking-[0] whitespace-nowrap text-white">
                  @YoungMindsForum
                </p>
              </div>
            </div>
          </div>
          <Card className="border-0 bg-[#d9d9d933] rounded-[32px] shadow-none">
            <CardContent className="rounded-[32px] bg-[#f2f2f21a] px-8 py-[52px] shadow-[0px_25px_50px_-12px_#ff4f0033]">
              <div className="flex flex-col items-center text-center">
                <h2 className="flex min-h-[85px] max-w-[256px] items-center justify-center [font-family:'Lato',Helvetica] text-2xl font-bold leading-[30px] tracking-[0] text-white">
                  Get exclusive updates straight to your inbox!
                </h2>
                <form className="mt-[75px] flex w-full flex-col gap-3">
                  <Input
                    type="email"
                    defaultValue="Email *"
                    aria-label="Email"
                    className="h-auto rounded-lg border-0 bg-white px-4 py-3 text-center [font-family:'Inter',Helvetica] text-sm font-bold leading-5 tracking-[0] text-[#022082] placeholder:text-[#022082] focus-visible:ring-0"
                  />
                  <Button
                    type="submit"
                    className="h-auto rounded-lg bg-[#022082] px-4 py-3 [font-family:'Inter',Helvetica] text-sm font-bold leading-5 tracking-[0] text-white hover:bg-[#022082]/90"
                  >
                    Subscribe
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>
        <address className="not-italic">
          <p className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#f2f2f2]">
            <span className="font-bold">Location: </span>
            <span className="[font-family:'Lato',Helvetica] text-sm font-normal leading-5 tracking-[0] text-[#f2f2f2]">
              DHA-2, Islamabad, Pakistan.
            </span>
          </p>
        </address>
      </div>
    </section>
  );
};
