import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { navItems } from "@/data/constants";
import { Menu, X } from "lucide-react";

export const GlobalHeader = (): JSX.Element => {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  const focusMainContent = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const mainContent = document.getElementById("main-content");

    if (mainContent instanceof HTMLElement) {
      mainContent.tabIndex = -1;
      mainContent.focus({ preventScroll: true });
      window.history.pushState(null, "", "#main-content");
      mainContent.scrollIntoView({ behavior: "auto", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1212120d] bg-white/95 backdrop-blur-sm">
      <a href="#main-content" className="skip-link" onClick={focusMainContent}>
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/figmaAssets/artboard-white-1.png"
            alt="Young Minds Forum"
            className="h-8 w-auto object-contain invert"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`[font-family:'Lato',Helvetica] rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#022082]/8 text-[#022082] shadow-[inset_0_-2px_0_#022082]"
                    : "text-[#121212] hover:bg-[#f2f2f2] hover:text-[#022082]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/community">
            <Button
              data-testid="button-join-community-header"
              className="hidden h-auto rounded-full bg-[#022082] px-5 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-white hover:bg-[#022082]/90 sm:inline-flex"
            >
              Join Community
            </Button>
          </Link>
          <button
            data-testid="button-mobile-menu"
            ref={menuToggleRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#121212] transition-colors hover:bg-[#f2f2f2] lg:hidden"
            aria-label="Toggle menu"
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1212120d] bg-white lg:hidden">
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="mx-auto flex max-h-[calc(100vh-4rem)] max-w-[1440px] flex-col overflow-y-auto px-4 py-3 sm:px-6"
          >
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`[font-family:'Lato',Helvetica] rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#022082]"
                      : "text-[#121212] hover:text-[#022082]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/community" onClick={() => setMobileOpen(false)}>
              <Button className="mt-3 h-auto w-full rounded-full bg-[#022082] px-5 py-2.5 [font-family:'Lato',Helvetica] text-sm font-medium text-white hover:bg-[#022082]/90">
                Join Community
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
