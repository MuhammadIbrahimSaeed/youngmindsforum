import { Link } from "wouter";
import { navItems } from "@/data/constants";

const socialIcons = [
  { alt: "Facebook", src: "/figmaAssets/ic-baseline-facebook.svg" },
  { alt: "Twitter", src: "/figmaAssets/mdi-twitter.svg" },
  { alt: "Instagram", src: "/figmaAssets/vector-1.svg" },
];

const getInvolvedLinks = [
  { label: "Join Community", href: "/community" },
  { label: "Apply for a Program", href: "/programs" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Book Training", href: "/for-organisations" },
];

export const GlobalFooter = (): JSX.Element => {
  return (
    <footer className="w-full border-t border-[#1212120d] bg-[#022082]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto_auto_auto]">
          <div className="flex flex-col gap-6">
            <img
              src="/figmaAssets/artboard-white-1.png"
              alt="Young Minds Forum"
              className="h-10 w-auto object-contain object-left"
            />
            <p className="max-w-[320px] [font-family:'Lato',Helvetica] text-sm font-normal leading-6 text-[#e7edf6]">
              Young Minds Forum is a youth innovation ecosystem helping
              students, freelancers, professionals, and founders access
              opportunities in AI, entrepreneurship, and emerging technology.
            </p>
            <div className="flex flex-col gap-2">
              <div aria-hidden="true" className="flex items-center gap-2">
                {socialIcons.map((icon) => (
                  <span
                    key={icon.alt}
                    title={`${icon.alt} updates coming soon`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"
                  >
                    <img
                      src={icon.src}
                      alt={icon.alt}
                      className="h-4 w-4 object-contain"
                    />
                  </span>
                ))}
              </div>
              <p className="[font-family:'Lato',Helvetica] text-xs font-normal leading-5 text-[#c9d4e4]">
                Follow updates on @YoungMindsForum
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
              Navigation
            </h3>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#e7edf6] transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
              Get Involved
            </h3>
            <nav aria-label="Get involved" className="flex flex-col gap-2">
              {getInvolvedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#e7edf6] transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="[font-family:'Lato',Helvetica] text-xs font-bold uppercase tracking-[1.4px] text-[#6de0c7]">
              Contact
            </h3>
            <div className="flex flex-col gap-3">
              <div>
                <p className="[font-family:'Lato',Helvetica] text-xs font-normal text-[#c9d4e4]">
                  Email
                </p>
                <a
                  href="mailto:info@ymforum.org"
                  className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#e7edf6] transition-colors hover:text-white"
                >
                  info@ymforum.org
                </a>
              </div>
              <div>
                <p className="[font-family:'Lato',Helvetica] text-xs font-normal text-[#c9d4e4]">
                  Location
                </p>
                <p className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#e7edf6]">
                  DHA-2, Islamabad
                  <br />
                  Pakistan
                </p>
              </div>
              <div>
                <p className="[font-family:'Lato',Helvetica] text-xs font-normal text-[#c9d4e4]">
                  WhatsApp
                </p>
                <a
                  href="/contact"
                  className="[font-family:'Lato',Helvetica] text-sm font-normal text-[#e7edf6] transition-colors hover:text-white"
                >
                  Send us a message
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 border-t border-[#f2f2f21a] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="[font-family:'Lato',Helvetica] text-xs font-normal text-[#c9d4e4]">
            © {new Date().getFullYear()} Young Minds Forum. Islamabad,
            Pakistan.
          </p>
        </div>
      </div>
    </footer>
  );
};
