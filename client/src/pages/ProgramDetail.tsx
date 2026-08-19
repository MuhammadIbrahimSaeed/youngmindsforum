import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, BookOpen, Clock, MapPin, Tag, Users, Share2, Check } from "lucide-react";
import type { Program } from "@shared/schema";

const statusConfig: Record<string, { label: string; className: string }> = {
  upcoming: { label: "Upcoming", className: "bg-[#6de0c7]/20 text-[#022082]" },
  open: { label: "Open", className: "bg-[#6de0c7] text-[#022082]" },
  past: { label: "Past", className: "bg-[#f2f2f2] text-[#12121299]" },
  planned: { label: "Coming Soon", className: "bg-[#022082]/10 text-[#022082]" },
};

function useOgMeta(program: Program | undefined) {
  useEffect(() => {
    if (!program) return;

    const pageUrl = window.location.href;
    const title = `${program.name} — Young Minds Forum`;
    const description = program.description ?? "Explore this program from Young Minds Forum.";

    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [attrName, attrVal] = selector.replace("meta[", "").replace("]", "").split('="');
        el.setAttribute(attrName, attrVal.replace('"', ""));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", pageUrl);
    setMeta('meta[property="og:type"]', "content", "website");

    return () => {
      document.title = "Young Minds Forum — Pakistan's Youth Innovation Ecosystem";
    };
  }, [program]);
}

function ShareButton({ programName }: { programName: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${programName} — Young Minds Forum`,
          url,
        });
        return;
      } catch {
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement("textarea");
      el.value = url;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Button
      data-testid="button-share-program"
      variant="ghost"
      onClick={handleShare}
      className="inline-flex items-center gap-2 rounded-full px-4 py-2 [font-family:'Lato',Helvetica] text-sm font-medium text-[#6de0c7] hover:bg-white/10 hover:text-[#6de0c7] transition-colors"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" />
          Link copied!
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          Share
        </>
      )}
    </Button>
  );
}

export default function ProgramDetail(): JSX.Element {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "0");

  const { data: program, isLoading, isError } = useQuery<Program>({
    queryKey: ["/api/programs", id],
    queryFn: () => fetch(`/api/programs/${id}`).then((r) => {
      if (!r.ok) throw new Error("Program not found");
      return r.json();
    }),
    enabled: !isNaN(id) && id > 0,
  });

  useOgMeta(program);

  const status = program ? (statusConfig[program.status] ?? { label: program.status, className: "bg-[#f2f2f2] text-[#12121299]" }) : null;
  const canApply = program?.status === "open" || program?.status === "upcoming";

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <GlobalHeader />
        <main className="flex flex-1 items-center justify-center py-32">
          <p className="[font-family:'Lato',Helvetica] text-sm text-[#12121299]">Loading program…</p>
        </main>
        <GlobalFooter />
      </div>
    );
  }

  if (isError || !program) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <GlobalHeader />
        <main className="flex flex-1 flex-col items-center justify-center gap-6 py-32">
          <p className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-semibold text-[#121212]">Program not found</p>
          <Link href="/programs">
            <Button className="rounded-full bg-[#022082] px-6 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-white hover:bg-[#022082]/90">
              Back to Programs
            </Button>
          </Link>
        </main>
        <GlobalFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex-1">
        <section className="w-full bg-[#022082] px-6 py-16 sm:px-8 lg:py-20">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="flex items-center justify-between">
              <Link href="/programs">
                <span
                  data-testid="link-back-programs"
                  className="mb-8 inline-flex items-center gap-2 [font-family:'Lato',Helvetica] text-sm font-medium text-[#6de0c7] transition-opacity hover:opacity-80 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All Programs
                </span>
              </Link>
              <ShareButton programName={program.name} />
            </div>
            <div className="mt-6 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                {status && (
                  <Badge
                    data-testid="badge-program-status"
                    className={`rounded-full border-0 px-3 py-1 text-xs font-bold tracking-[0.5px] ${status.className}`}
                  >
                    {status.label}
                  </Badge>
                )}
                {program.category && (
                  <span className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.6px] text-[#6de0c7]/80">
                    {program.category}
                  </span>
                )}
              </div>
              <h1
                data-testid="heading-program-name"
                className="[font-family:'Space_Grotesk',Helvetica] text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
              >
                {program.name}
              </h1>
              <p className="max-w-2xl [font-family:'Lato',Helvetica] text-base leading-7 text-[#f2f2f299]">
                {program.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#6de0c7]" />
                  <span className="[font-family:'Lato',Helvetica] text-sm text-[#f2f2f2cc]">{program.audience}</span>
                </div>
                {program.date && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[#6de0c7]" />
                    <span className="[font-family:'Lato',Helvetica] text-sm text-[#f2f2f2cc]">{program.date}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full bg-white px-6 py-14 sm:px-8 lg:py-20">
          <div className="mx-auto w-full max-w-[1200px]">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
              <div className="flex flex-col gap-12 lg:col-span-2">
                {program.highlights && program.highlights.length > 0 && (
                  <div className="flex flex-col gap-6">
                    <h2 className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-semibold text-[#121212]">
                      What You'll Get
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {program.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#6de0c7]" />
                          <span className="[font-family:'Lato',Helvetica] text-sm leading-6 text-[#121212]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {program.curriculum && program.curriculum.length > 0 && (
                  <div className="flex flex-col gap-6">
                    <h2 className="[font-family:'Space_Grotesk',Helvetica] text-2xl font-semibold text-[#121212]">
                      Topics Covered
                    </h2>
                    <ul className="flex flex-col gap-3">
                      {program.curriculum.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#022082]" />
                          <span className="[font-family:'Lato',Helvetica] text-sm leading-6 text-[#121212]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(!program.highlights || program.highlights.length === 0) &&
                  (!program.curriculum || program.curriculum.length === 0) && (
                    <div className="rounded-2xl bg-[#f2f2f2] p-8">
                      <p className="[font-family:'Lato',Helvetica] text-sm leading-7 text-[#121212]">
                        {program.description}
                      </p>
                    </div>
                  )}
              </div>

              <div className="flex flex-col gap-6">
                <div className="rounded-2xl border border-[#1212120d] bg-[#f2f2f2] p-6">
                  <h3 className="mb-5 [font-family:'Space_Grotesk',Helvetica] text-base font-semibold text-[#121212]">
                    Program Details
                  </h3>
                  <dl className="flex flex-col gap-4">
                    {program.duration && (
                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                        <div>
                          <dt className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.5px] text-[#12121299]">Duration</dt>
                          <dd className="mt-0.5 [font-family:'Lato',Helvetica] text-sm text-[#121212]">{program.duration}</dd>
                        </div>
                      </div>
                    )}
                    {program.format && (
                      <div className="flex items-start gap-3">
                        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                        <div>
                          <dt className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.5px] text-[#12121299]">Format</dt>
                          <dd className="mt-0.5 [font-family:'Lato',Helvetica] text-sm text-[#121212]">{program.format}</dd>
                        </div>
                      </div>
                    )}
                    {program.location && (
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                        <div>
                          <dt className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.5px] text-[#12121299]">Location</dt>
                          <dd className="mt-0.5 [font-family:'Lato',Helvetica] text-sm text-[#121212]">{program.location}</dd>
                        </div>
                      </div>
                    )}
                    {program.price && (
                      <div className="flex items-start gap-3">
                        <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                        <div>
                          <dt className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.5px] text-[#12121299]">Investment</dt>
                          <dd className="mt-0.5 [font-family:'Lato',Helvetica] text-sm font-semibold text-[#121212]">{program.price}</dd>
                        </div>
                      </div>
                    )}
                    <div className="flex items-start gap-3">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#022082]" />
                      <div>
                        <dt className="[font-family:'Lato',Helvetica] text-xs font-medium uppercase tracking-[0.5px] text-[#12121299]">For</dt>
                        <dd className="mt-0.5 [font-family:'Lato',Helvetica] text-sm text-[#121212]">{program.audience}</dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl bg-[#022082] p-6">
                  <h3 className="mb-2 [font-family:'Space_Grotesk',Helvetica] text-base font-semibold text-white">
                    {canApply ? "Ready to join?" : "Stay updated"}
                  </h3>
                  <p className="mb-5 [font-family:'Lato',Helvetica] text-sm leading-6 text-[#f2f2f299]">
                    {canApply
                      ? "Submit your application and a member of our team will be in touch."
                      : "This program is coming soon. Get in touch to be notified when it opens."}
                  </p>
                  <Link href={`/contact?type=program&program=${encodeURIComponent(program.name)}`}>
                    <Button
                      data-testid="button-apply-program"
                      className="w-full rounded-full bg-[#6de0c7] px-6 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-[#022082] hover:bg-[#6de0c7]/90"
                    >
                      {canApply ? "Apply Now" : "Express Interest"}
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}
