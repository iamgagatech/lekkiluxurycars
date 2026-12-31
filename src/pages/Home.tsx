import { useEffect } from "react";
import { CarCard } from "../components/CarCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { BUSINESS, whatsappUrl } from "../config";
import { cars } from "../data/cars";
import { REVIEWS } from "../data/reviews";
import { Icon, type IconName } from "../lib/icons";
import { navigate } from "../lib/router";
import { setSeo } from "../lib/seo";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&q=80";

const differentiators: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "shield",
    title: "Inspected & documented",
    desc: "Every vehicle is inspected and sold with its documentation reviewed, so you know exactly what you are buying — no surprises.",
  },
  {
    icon: "card",
    title: "Finance & trade-ins",
    desc: "Payment plans through partner banks and straightforward trade-in valuations, arranged around your budget.",
  },
  {
    icon: "eye",
    title: "Private viewings",
    desc: "Inspect any car at our Lekki showroom by appointment, with the time and space to check it properly.",
  },
];

const steps: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "whatsapp",
    title: "Enquire",
    desc: "Call or message us on WhatsApp with what you are looking for, or book a viewing.",
  },
  {
    icon: "search",
    title: "Inspect",
    desc: "View the car at the showroom, or request a walkaround video and paperwork review.",
  },
  {
    icon: "key",
    title: "Drive away",
    desc: "Complete the paperwork, arrange finance if needed, and take delivery in Lagos or nationwide.",
  },
];

export function Home() {
  useEffect(() => {
    setSeo({
      title:
        "Lekki Luxury Cars — Premium & Tokunbo Cars in Lekki Phase 1, Lagos",
      description:
        "Buy and sell premium and Tokunbo vehicles in Lekki Phase 1, Lagos. Inspected cars, finance options, private viewings and nationwide delivery. Open daily 9 AM – 8 PM.",
      image: HERO_IMAGE,
    });
  }, []);

  const featured = cars.filter((car) => car.featured).slice(0, 3);

  return (
    <div className="bg-ink min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Luxury vehicle at the Lekki Luxury Cars showroom"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/30" />
        </div>

        <div className="relative z-10 container-x pb-24 pt-40 w-full">
          <Reveal>
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-gold" />
              Lekki Phase 1 · Lagos
            </p>
            <h1 className="font-display text-[2.9rem] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-medium text-cream tracking-tight max-w-4xl">
              Premium cars,
              <br />
              honestly sourced.
            </h1>
            <p className="text-muted text-base md:text-lg font-light leading-relaxed max-w-xl mt-7">
              Tokunbo and brand-new luxury vehicles — inspected, documented and
              ready to view at our Lekki showroom.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-9">
              <button
                type="button"
                onClick={() => navigate("inventory")}
                className="btn btn-gold"
              >
                View Inventory
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate("contact")}
                className="btn btn-outline"
              >
                Book a Viewing
              </button>
            </div>

            <a
              href={BUSINESS.googlePlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-9 text-sm text-muted hover:text-gold transition-colors"
            >
              <Icon name="star" className="w-4 h-4 text-gold" />
              Rated {BUSINESS.rating} on Google · {BUSINESS.reviewCount} reviews
            </a>
          </Reveal>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-gold/70">
          <span className="w-px h-10 bg-gradient-to-b from-gold/80 to-transparent" />
          <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        </div>
      </section>

      {/* ── Quick facts ───────────────────────────────────── */}
      <section className="border-y border-gold/10 bg-surface">
        <div className="container-x py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "star" as IconName, value: BUSINESS.rating, label: "Google rating" },
            { icon: "users" as IconName, value: `${BUSINESS.reviewCount}+`, label: "Verified reviews" },
            { icon: "clock" as IconName, value: "9 AM – 8 PM", label: "Open daily" },
            { icon: "pin" as IconName, value: "Lekki Phase 1", label: "Showroom" },
          ].map((fact) => (
            <div key={fact.label} className="flex items-center gap-4">
              <span className="icon-tile">
                <Icon name={fact.icon} className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-cream leading-none">
                  {fact.value}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted mt-1.5">
                  {fact.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured vehicles ─────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Curated collection"
              title="Featured vehicles"
              description="A selection from our current stock. Every listing can be viewed at the showroom or on a video call before you travel."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((car, i) => (
              <Reveal key={car.id} delay={i * 90}>
                <CarCard car={car} onNavigate={navigate} />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <button
              type="button"
              onClick={() => navigate("inventory")}
              className="btn btn-ghost"
            >
              Browse full inventory
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* ── Difference ────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-surface border-y border-gold/10">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="The difference"
              title="Why buyers choose us"
              description="A luxury purchase should feel straightforward. We keep the process transparent from first enquiry to handover."
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="card card-hover p-8 h-full">
                  <span className="icon-tile mb-6">
                    <Icon name={item.icon} className="w-6 h-6" />
                  </span>
                  <h3 className="font-display text-2xl font-medium text-cream mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Three steps to the keys"
            />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 90}>
                <div className="relative p-8 border border-cream/8 bg-ink">
                  <span className="font-display text-5xl font-medium text-gold/25 leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-5 flex items-center gap-3">
                    <Icon name={step.icon} className="w-5 h-5 text-gold" />
                    <h3 className="font-display text-2xl font-medium text-cream">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-muted text-sm leading-relaxed mt-3">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Reviews ───────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-surface border-y border-gold/10">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Client reviews"
              title="What buyers say"
              description="Short excerpts from our Google profile — the full reviews are published there by our customers."
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <Reveal key={review.author} delay={(i % 3) * 90}>
                <figure className="card p-7 h-full flex flex-col">
                  <div className="flex gap-0.5 text-gold mb-4" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Icon key={j} name="star" className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-cream/90 text-sm leading-relaxed flex-1">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="text-muted text-xs tracking-wide mt-5 pt-4 border-t border-cream/8">
                    {review.author} · Google review
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-10">
            <a
              href={BUSINESS.googlePlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Read all reviews on Google
              <Icon name="arrowUpRight" className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── Visit ──────────────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="relative overflow-hidden border border-gold/15">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
                  alt="Luxury cars on display at a Lekki showroom"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[320px] md:h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                <p className="absolute bottom-5 left-5 text-cream/90 text-sm tracking-wide">
                  {BUSINESS.tagline}
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="eyebrow mb-4">Visit the showroom</p>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-cream leading-tight mb-6">
                See it in person before you decide
              </h2>
              <div className="gold-rule mb-7" />
              <ul className="space-y-5 mb-9">
                <li className="flex gap-4">
                  <Icon name="pin" className="w-5 h-5 text-gold flex-none mt-0.5" />
                  <div>
                    <p className="text-cream text-sm font-medium">Address</p>
                    <p className="text-muted text-sm mt-1 leading-relaxed">
                      {BUSINESS.address.line1},
                      <br />
                      {BUSINESS.address.line2}
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Icon name="clock" className="w-5 h-5 text-gold flex-none mt-0.5" />
                  <div>
                    <p className="text-cream text-sm font-medium">Opening hours</p>
                    <p className="text-muted text-sm mt-1">{BUSINESS.hours.full}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Icon name="phone" className="w-5 h-5 text-gold flex-none mt-0.5" />
                  <div>
                    <p className="text-cream text-sm font-medium">Phone & WhatsApp</p>
                    <a
                      href={BUSINESS.telHref}
                      className="text-muted text-sm mt-1 hover:text-gold transition-colors"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Get Directions
                  <Icon name="arrowUpRight" className="w-4 h-4" />
                </a>
                <a
                  href={whatsappUrl("Hello, I'd like to book a viewing at your Lekki showroom.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  <Icon name="whatsapp" className="w-4 h-4" />
                  Book on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────── */}
      <section className="pb-24 md:pb-32 px-1">
        <div className="container-x">
          <Reveal>
            <div className="relative border border-gold/20 bg-surface px-6 py-16 md:p-20 text-center overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
              <p className="eyebrow mb-5">Ready to drive?</p>
              <h2 className="font-display text-4xl md:text-6xl font-medium text-cream leading-[1.02]">
                Your next car is in Lekki.
              </h2>
              <p className="text-muted text-base font-light max-w-xl mx-auto mt-6 mb-10">
                Browse the current stock, or tell us what you are looking for and we
                will source it for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => navigate("inventory")}
                  className="btn btn-gold"
                >
                  Explore inventory
                </button>
                <button
                  type="button"
                  onClick={() => navigate("sell")}
                  className="btn btn-outline"
                >
                  Sell your car
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
