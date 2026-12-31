import { useEffect, useState } from "react";
import { BUSINESS, whatsappUrl, GENERIC_ENQUIRY } from "../config";
import { Icon } from "../lib/icons";
import { navigate, type Page } from "../lib/router";
import { cn } from "../utils/cn";

const links: { id: Page; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "inventory", label: "Inventory" },
  { id: "sell", label: "Sell Your Car" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ currentPage }: { currentPage: Page }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (page: Page) => {
    setMenuOpen(false);
    navigate(page);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b",
        scrolled || menuOpen
          ? "bg-ink/95 backdrop-blur-md border-gold/10"
          : "bg-transparent border-transparent"
      )}
    >
      {/* Utility strip — verified address, hours and phone */}
      <div className="hidden lg:block border-b border-cream/5">
        <div className="container-x flex items-center justify-between h-9 text-[11px] tracking-wide text-muted">
          <p className="flex items-center gap-2">
            <Icon name="pin" className="w-3.5 h-3.5 text-gold" />
            <span>{BUSINESS.address.line1}, {BUSINESS.address.line2}</span>
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Icon name="clock" className="w-3.5 h-3.5 text-gold" />
              {BUSINESS.hours.short}
            </span>
            <a
              href={BUSINESS.telHref}
              className="flex items-center gap-2 hover:text-gold transition-colors"
            >
              <Icon name="phone" className="w-3.5 h-3.5 text-gold" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="container-x">
        <div className="flex items-center justify-between h-16 lg:h-[4.25rem]">
          <button
            type="button"
            onClick={() => go("home")}
            className="flex flex-col items-start leading-none"
            aria-label="Lekki Luxury Cars — home"
          >
            <span className="font-display text-[1.35rem] font-semibold tracking-[0.08em] text-cream">
              LEKKI&nbsp;LUXURY
            </span>
            <span className="text-[9px] tracking-[0.42em] uppercase text-gold mt-1">
              Cars
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                className="nav-link"
                aria-current={currentPage === link.id ? "page" : undefined}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BUSINESS.telHref}
              className="hidden xl:flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors"
            >
              <Icon name="phone" className="w-4 h-4" />
              {BUSINESS.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => go("contact")}
              className="btn btn-gold btn-sm hidden md:inline-flex"
            >
              Book a Viewing
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            >
              <span
                className={cn(
                  "block h-px w-6 bg-cream transition-all duration-300",
                  menuOpen && "rotate-45 translate-y-1"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-cream transition-all duration-300",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "block h-px w-6 bg-cream transition-all duration-300",
                  menuOpen && "-rotate-45 -translate-y-1"
                )}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-gold/10 bg-ink/98 backdrop-blur-md transition-[max-height,opacity] duration-300",
          menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0 border-t-0"
        )}
      >
        <div className="container-x py-6 flex flex-col gap-5">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => go(link.id)}
              aria-current={currentPage === link.id ? "page" : undefined}
              className={cn(
                "text-left text-sm tracking-[0.18em] uppercase",
                currentPage === link.id ? "text-gold" : "text-muted"
              )}
            >
              {link.label}
            </button>
          ))}
          <div className="h-px bg-cream/8" />
          <a href={BUSINESS.telHref} className="flex items-center gap-3 text-gold text-sm">
            <Icon name="phone" className="w-4 h-4" />
            {BUSINESS.phoneDisplay}
          </a>
          <a
            href={whatsappUrl(GENERIC_ENQUIRY)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-gold text-sm"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            Chat on WhatsApp
          </a>
          <p className="text-[11px] text-muted leading-relaxed flex items-start gap-2">
            <Icon name="pin" className="w-3.5 h-3.5 mt-0.5 flex-none text-gold" />
            {BUSINESS.address.line1}, {BUSINESS.address.line2}
          </p>
        </div>
      </div>
    </header>
  );
}
