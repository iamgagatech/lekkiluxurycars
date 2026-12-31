import { BUSINESS, GENERIC_ENQUIRY, whatsappUrl } from "../config";
import { cars } from "../data/cars";
import { Icon } from "../lib/icons";
import { navigate, type Page } from "../lib/router";

export function Footer() {
  const year = new Date().getFullYear();

  const explore: { label: string; page: Page }[] = [
    { label: "Home", page: "home" },
    { label: "Inventory", page: "inventory" },
    { label: "Sell Your Car", page: "sell" },
    { label: "Contact Us", page: "contact" },
  ];

  return (
    <footer className="bg-ink border-t border-gold/10">
      <div className="container-x pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] gap-12 mb-14">
          {/* Brand */}
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.06em] text-cream">
              LEKKI&nbsp;LUXURY
            </p>
            <p className="text-[10px] tracking-[0.42em] uppercase text-gold mt-1 mb-5">
              Cars
            </p>
            <p className="text-muted text-sm leading-relaxed mb-6 max-w-xs">
              Premium and Tokunbo vehicles, carefully sourced and inspected, from our
              showroom in Lekki Phase 1, Lagos.
            </p>
            <p className="text-muted text-xs leading-relaxed">
              Directed by {BUSINESS.leader.name}, {BUSINESS.leader.role}.
            </p>
            <div className="flex gap-3">
              {BUSINESS.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lekki Luxury Cars on ${social.label}`}
                  className="w-9 h-9 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-colors"
                >
                  <Icon name={social.icon} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream mb-5">
              Explore
            </h3>
            <ul className="space-y-3">
              {explore.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => navigate(link.page)}
                    className="text-muted hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Vehicles */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream mb-5">
              Featured Vehicles
            </h3>
            <ul className="space-y-3">
              {cars.map((car) => (
                <li key={car.id}>
                  <button
                    type="button"
                    onClick={() => navigate("car", car.id)}
                    className="text-muted hover:text-gold text-sm transition-colors text-left"
                  >
                    {car.year} {car.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold tracking-[0.18em] uppercase text-cream mb-5">
              Visit Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Icon name="pin" className="w-4 h-4 text-gold flex-none mt-0.5" />
                <span className="text-muted leading-relaxed">
                  {BUSINESS.address.line1},
                  <br />
                  {BUSINESS.address.line2}
                </span>
              </li>
              <li>
                <a
                  href={BUSINESS.telHref}
                  className="flex gap-3 text-muted hover:text-gold transition-colors"
                >
                  <Icon name="phone" className="w-4 h-4 text-gold flex-none mt-0.5" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(GENERIC_ENQUIRY)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 text-muted hover:text-gold transition-colors"
                >
                  <Icon name="whatsapp" className="w-4 h-4 text-gold flex-none mt-0.5" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex gap-3 text-muted hover:text-gold transition-colors break-all"
                >
                  <Icon name="mail" className="w-4 h-4 text-gold flex-none mt-0.5" />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="clock" className="w-4 h-4 text-gold flex-none mt-0.5" />
                <span className="text-muted">{BUSINESS.hours.full}</span>
              </li>
            </ul>
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm mt-6"
            >
              Get Directions
              <Icon name="arrowUpRight" className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="border-t border-cream/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted text-xs text-center md:text-left">
            © {year} {BUSINESS.name}. All rights reserved. {BUSINESS.tagline}.
            <span className="block mt-1 md:inline">
              Designed by{" "}
              <a
                href="http://gagatech.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                Gaga Tech
              </a>
            </span>
          </p>
          <a
            href={BUSINESS.googlePlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted hover:text-gold text-xs transition-colors"
          >
            <Icon name="star" className="w-3.5 h-3.5" />
            Rated {BUSINESS.rating} on Google ({BUSINESS.reviewCount} reviews)
          </a>
        </div>
      </div>
    </footer>
  );
}
