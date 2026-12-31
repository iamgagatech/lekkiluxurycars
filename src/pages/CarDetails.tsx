import { useEffect, useMemo, useState } from "react";
import { CarCard } from "../components/CarCard";
import { Reveal } from "../components/Reveal";
import { BUSINESS, whatsappUrl } from "../config";
import { carImageAlt, cars, getBadgeStyle, getCar } from "../data/cars";
import { Icon, type IconName } from "../lib/icons";
import { navigate } from "../lib/router";
import { injectJsonLd, removeJsonLd, setSeo } from "../lib/seo";
import { carSeoDescription, formatNaira } from "../lib/format";
import { cn } from "../utils/cn";

function FinanceEstimator({ price, name }: { price: number; name: string }) {
  const [depositPct, setDepositPct] = useState(30);
  const [tenor, setTenor] = useState(36);
  const [annualRate, setAnnualRate] = useState(24);

  const { monthly, principal, total } = useMemo(() => {
    const deposit = Math.min(Math.max(depositPct, 0), 90);
    const p = Math.max(price * (1 - deposit / 100), 0);
    const months = Math.min(Math.max(tenor, 6), 72);
    const r = Math.max(annualRate, 0) / 100 / 12;
    const m = r === 0 ? p / months : (p * r) / (1 - Math.pow(1 + r, -months));
    return { monthly: m, principal: p, total: m * months };
  }, [price, depositPct, tenor, annualRate]);

  const enquire = () => {
    const message =
      `Hello, I'd like a finance quote for the ${name}.\n\n` +
      `Vehicle price: ${formatNaira(price)}\n` +
      `Deposit: ${depositPct}% (${formatNaira(price - principal)})\n` +
      `Tenor: ${tenor} months\n` +
      `Assumed annual rate: ${annualRate}%\n` +
      `Estimated monthly: ${formatNaira(monthly)}`;
    window.location.href = whatsappUrl(message);
  };

  return (
    <div className="card p-6 md:p-8">
      <p className="eyebrow mb-3">Finance estimator</p>
      <h3 className="font-display text-2xl font-medium text-cream mb-2">
        Estimate your monthly payment
      </h3>
      <p className="text-muted text-sm leading-relaxed mb-7">
        Adjust the deposit, tenor and rate to see an indicative monthly figure. Our
        finance partners confirm the final terms.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-7">
        <div>
          <label htmlFor="deposit" className="label">
            Deposit — {depositPct}%
          </label>
          <input
            id="deposit"
            type="range"
            min={0}
            max={70}
            step={5}
            value={depositPct}
            onChange={(e) => setDepositPct(Number(e.target.value))}
            className="w-full accent-[#c6a45c]"
          />
        </div>
        <div>
          <label htmlFor="tenor" className="label">
            Tenor — {tenor} months
          </label>
          <input
            id="tenor"
            type="range"
            min={6}
            max={72}
            step={6}
            value={tenor}
            onChange={(e) => setTenor(Number(e.target.value))}
            className="w-full accent-[#c6a45c]"
          />
        </div>
        <div>
          <label htmlFor="rate" className="label">
            Annual rate — {annualRate}%
          </label>
          <input
            id="rate"
            type="range"
            min={0}
            max={40}
            step={1}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="w-full accent-[#c6a45c]"
          />
        </div>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
        <div className="bg-ink border border-cream/8 p-4 text-center">
          <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Amount financed</dt>
          <dd className="font-display text-2xl font-semibold text-cream mt-2">
            {formatNaira(principal)}
          </dd>
        </div>
        <div className="bg-ink border border-gold/25 p-4 text-center">
          <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Est. monthly</dt>
          <dd className="font-display text-2xl font-semibold text-gold mt-2">
            {formatNaira(monthly)}
          </dd>
        </div>
        <div className="bg-ink border border-cream/8 p-4 text-center">
          <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Total payable</dt>
          <dd className="font-display text-2xl font-semibold text-cream mt-2">
            {formatNaira(total)}
          </dd>
        </div>
      </dl>

      <button type="button" onClick={enquire} className="btn btn-gold btn-block">
        <Icon name="whatsapp" className="w-4 h-4" />
        Request a finance quote
      </button>
      <p className="text-[11px] text-muted mt-4 leading-relaxed">
        Indicative estimate only, calculated on a simple amortising loan. It is not a
        quote or an offer of credit.
      </p>
    </div>
  );
}

export function CarDetails({ carId }: { carId: number }) {
  const car = getCar(carId);
  const related = cars.filter((c) => c.id !== car.id).slice(0, 3);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
    setSeo({
      title: `${car.year} ${car.name} for sale in Lekki, Lagos | Lekki Luxury Cars`,
      description: carSeoDescription(car),
      image: car.images[0],
    });
    injectJsonLd("vehicle-jsonld", {
      "@context": "https://schema.org",
      "@type": "Vehicle",
      name: `${car.year} ${car.name}`,
      brand: { "@type": "Brand", name: car.brand },
      model: car.name,
      vehicleModelDate: String(car.year),
      mileageFromOdometer: {
        "@type": "QuantitativeValue",
        value: Number(car.mileage.replace(/[^0-9]/g, "")),
        unitCode: "KMT",
      },
      image: car.images,
      vehicleConfiguration: car.engine,
      offers: {
        "@type": "Offer",
        priceCurrency: "NGN",
        price: String(car.price),
        availability: "https://schema.org/InStock",
        seller: {
          "@type": "AutoDealer",
          name: BUSINESS.name,
          telephone: BUSINESS.phoneDisplay,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}`,
            addressLocality: BUSINESS.address.city,
            addressCountry: "NG",
          },
        },
      },
    });
    return () => removeJsonLd("vehicle-jsonld");
  }, [car]);

  const scrollToFinance = () => {
    document.getElementById("finance")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const specs: { label: string; value: string; icon: IconName }[] = [
    { label: "Horsepower", value: car.specs.horsepower, icon: "zap" },
    { label: "Acceleration", value: car.specs.acceleration, icon: "gauge" },
    { label: "Top speed", value: car.specs.topSpeed, icon: "arrowUpRight" },
    { label: "Drivetrain", value: car.specs.drivetrain, icon: "drive" },
    { label: "Seats", value: car.specs.seats, icon: "users" },
    { label: "Fuel type", value: car.specs.fuelType, icon: "fuel" },
    { label: "Engine", value: car.engine, icon: "sliders" },
    { label: "Transmission", value: car.transmission, icon: "sliders" },
    { label: "Exterior", value: car.color, icon: "sparkle" },
    { label: "Mileage", value: car.mileage, icon: "tag" },
    { label: "Year", value: String(car.year), icon: "calendar" },
    { label: "Condition", value: car.condition, icon: "shield" },
    { label: "Category", value: car.category, icon: "tag" },
  ];

  return (
    <div className="bg-ink min-h-screen pt-16 lg:pt-[6.5rem] pb-24 md:pb-12">
      {/* Breadcrumb */}
      <div className="container-x py-5">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <button type="button" onClick={() => navigate("home")} className="hover:text-gold transition-colors">
            Home
          </button>
          <span className="text-gold/60" aria-hidden="true">/</span>
          <button type="button" onClick={() => navigate("inventory")} className="hover:text-gold transition-colors">
            Inventory
          </button>
          <span className="text-gold/60" aria-hidden="true">/</span>
          <span className="text-cream">{car.name}</span>
        </nav>
      </div>

      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mb-16">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-raised border border-cream/8">
              <img
                src={car.images[activeImage]}
                alt={carImageAlt(car, activeImage)}
                className="h-full w-full object-cover"
              />
              {car.badge && (
                <span
                  className={cn(
                    "absolute top-4 left-4 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
                    getBadgeStyle(car.badge)
                  )}
                >
                  {car.badge}
                </span>
              )}
              <span className="absolute bottom-4 right-4 bg-ink/80 backdrop-blur-sm px-3 py-1.5 text-[11px] text-muted tracking-wide">
                {activeImage + 1} / {car.images.length}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3">
              {car.images.map((image, i) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`View photo ${i + 1}`}
                  aria-pressed={activeImage === i}
                  className={cn(
                    "relative aspect-[4/3] overflow-hidden border transition-colors",
                    activeImage === i
                      ? "border-gold"
                      : "border-transparent hover:border-gold/40"
                  )}
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  {activeImage !== i && <span className="absolute inset-0 bg-ink/30" />}
                </button>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-muted mb-2">
              {car.year} · {car.brand} · {car.condition}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-medium text-cream leading-[1.02] mb-5">
              {car.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <p className="font-display text-3xl font-semibold text-gold">
                {car.priceDisplay}
              </p>
              <span className="border border-gold/25 bg-gold/10 text-gold text-[11px] px-3 py-1.5 tracking-[0.16em] uppercase">
                {car.condition}
              </span>
            </div>

            <p className="text-muted text-sm leading-relaxed border-l-2 border-gold pl-4 mb-8">
              {car.description}
            </p>

            <dl className="grid grid-cols-2 gap-2.5 mb-8">
              {[
                { label: "Engine", value: car.engine },
                { label: "Transmission", value: car.transmission },
                { label: "Mileage", value: car.mileage },
                { label: "Fuel", value: car.specs.fuelType },
              ].map((item) => (
                <div key={item.label} className="bg-surface border border-cream/8 px-4 py-3">
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-cream text-sm mt-1.5">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-col gap-3 mb-6">
              <a
                href={whatsappUrl(
                  `Hello, I'm interested in the ${car.year} ${car.name} (${car.priceDisplay}). Is it still available?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-block"
              >
                <Icon name="whatsapp" className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href={BUSINESS.telHref} className="btn btn-outline">
                  <Icon name="phone" className="w-4 h-4" />
                  Call us
                </a>
                <button type="button" onClick={scrollToFinance} className="btn btn-ghost">
                  <Icon name="card" className="w-4 h-4" />
                  Finance this
                </button>
              </div>
            </div>

            <ul className="grid grid-cols-3 gap-2 text-center">
              {[
                { icon: "shield" as IconName, label: "Inspected" },
                { icon: "file" as IconName, label: "Documented" },
                { icon: "truck" as IconName, label: "Delivery" },
              ].map((item) => (
                <li key={item.label} className="bg-surface/70 border border-cream/8 py-3.5">
                  <Icon name={item.icon} className="w-5 h-5 text-gold mx-auto mb-1.5" />
                  <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full specifications */}
        <Reveal className="mb-16">
          <p className="eyebrow mb-3">Technical</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-cream mb-8">
            Full specifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gold/10 border border-gold/10">
            {specs.map((row) => (
              <div
                key={row.label}
                className="bg-surface flex items-center gap-4 px-5 md:px-6 py-4"
              >
                <Icon name={row.icon} className="w-4 h-4 text-gold flex-none" />
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted w-28 flex-none">
                  {row.label}
                </span>
                <span className="text-cream text-sm">{row.value}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Finance */}
        <Reveal className="mb-16" >
          <div id="finance" className="scroll-mt-28">
            <FinanceEstimator price={car.price} name={`${car.year} ${car.name}`} />
          </div>
        </Reveal>

        {/* Related */}
        <Reveal>
          <p className="eyebrow mb-3">Similar vehicles</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-cream mb-8">
            You may also like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((relCar) => (
              <CarCard key={relCar.id} car={relCar} onNavigate={navigate} />
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}
