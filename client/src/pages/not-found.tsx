import { Link } from "wouter";
import { ArrowLeft, Compass } from "lucide-react";
import { GlobalFooter } from "@/components/GlobalFooter";
import { GlobalHeader } from "@/components/GlobalHeader";
import { Button } from "@/components/ui/button";

export default function NotFound(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <GlobalHeader />
      <main id="main-content" className="flex flex-1 items-center bg-[#f2f2f2] px-6 py-16 sm:px-8 lg:py-24">
        <section className="mx-auto grid w-full max-w-[1100px] items-center gap-10 rounded-[32px] bg-[#022082] p-8 text-white shadow-[0_24px_60px_-24px_rgba(2,32,130,0.45)] md:grid-cols-[0.8fr_1.2fr] md:p-14">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-white/15 bg-white/10 font-display text-6xl font-semibold tracking-[-0.08em] text-[#6de0c7] sm:h-48 sm:w-48 sm:text-7xl">
            404
          </div>
          <div className="flex max-w-[560px] flex-col items-start gap-6">
            <p className="font-body text-xs font-bold uppercase tracking-[0.14em] text-[#6de0c7]">
              Wrong turn, right community
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl">
              This page isn&apos;t part of the forum.
            </h1>
            <p className="font-body text-lg leading-8 text-[#e7edf6]">
              The link may be out of date, or the page may have moved. Head back to the homepage to find upcoming programs, events, and the YMF community.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="h-auto rounded-full bg-[#6de0c7] px-6 py-3 font-body text-sm font-bold text-[#022082] hover:bg-[#6de0c7]/90">
                <Link href="/">
                  <Compass className="h-4 w-4" />
                  Explore YMF
                </Link>
              </Button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex h-auto items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 font-body text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" />
                Go back
              </button>
            </div>
          </div>
        </section>
      </main>
      <GlobalFooter />
    </div>
  );
}