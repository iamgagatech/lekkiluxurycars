import { useEffect, useMemo, useState } from "react";
import { CarCard } from "../components/CarCard";
import { Modal } from "../components/Modal";
import { Reveal } from "../components/Reveal";
import { BUSINESS, whatsappUrl } from "../config";
import { carImageAltSimple, cars, getBadgeStyle, type Car } from "../data/cars";
import { Icon } from "../lib/icons";
import { navigate } from "../lib/router";
import { setSeo } from "../lib/seo";
import { cn } from "../utils/cn";

type SortKey = "featured" | "price-asc" | "price-desc" | "year-desc" | "mileage-asc";

const priceRanges = [
  { label: "All prices", min: 0, max: Number.POSITIVE_INFINITY },
  { label: "Under ₦150M", min: 0, max: 150000000 },
  { label: "₦150M – ₦200M", min: 150000000, max: 200000000 },
  { label: "Above ₦200M", min: 200000000, max: Number.POSITIVE_INFINITY },
];

function mileageToNumber(mileage: string): number {
  const n = Number(mileage.replace(/[^0-9]/g, ""));
  return Number.isFinite(n) ? n : Number.POSITIVE_INFINITY;
}

function QuickView({
  car,
  onClose,
}: {
  car: Car;
  onClose: () => void;
}) {
  return (
    <Modal open onClose={onClose} label={`Quick view: ${car.name}`} wide>
      <div className="relative aspect-[16/10] overflow-hidden bg-raised">
        <img
          src={car.images[0]}
          alt={carImageAltSimple(car)}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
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
      </div>

      <div className="p-6 md:p-8">
        <p className="text-[11px] tracking-[0.2em] uppercase text-muted mb-1.5">
          {car.year} · {car.brand} · {car.condition}
        </p>
        <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
          <h3 className="font-display text-3xl font-medium text-cream">{car.name}</h3>
          <p className="font-display text-2xl font-semibold text-gold">
            {car.priceDisplay}
          </p>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-6">{car.description}</p>

        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-7">
          {[
            { label: "Power", value: car.specs.horsepower },
            { label: "0–100 km/h", value: car.specs.acceleration.split(" ")[0] },
            { label: "Seats", value: car.specs.seats },
            { label: "Mileage", value: car.mileage },
          ].map((spec) => (
            <div key={spec.label} className="bg-ink border border-cream/8 p-3 text-center">
              <dt className="text-[9px] uppercase tracking-[0.18em] text-muted">
                {spec.label}
              </dt>
              <dd className="text-cream text-sm font-medium mt-1.5">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate("car", car.id);
            }}
            className="btn btn-gold flex-1"
          >
            Full details
          </button>
          <a
            href={whatsappUrl(
              `Hello, I'm interested in the ${car.year} ${car.name} (${car.priceDisplay}). Is it still available?`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa flex-1"
          >
            <Icon name="whatsapp" className="w-4 h-4" />
            Enquire
          </a>
        </div>
      </div>
    </Modal>
  );
}

export function Inventory() {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("All");
  const [condition, setCondition] = useState("All");
  const [priceLabel, setPriceLabel] = useState("All prices");
  const [sort, setSort] = useState<SortKey>("featured");
  const [quickView, setQuickView] = useState<Car | null>(null);

  useEffect(() => {
    setSeo({
      title: "Inventory — Premium & Tokunbo Cars in Lekki, Lagos | Lekki Luxury Cars",
      description:
        "Browse our current stock of premium and Tokunbo SUVs in Lekki Phase 1, Lagos — Mercedes-AMG, Range Rover, BMW, Lexus, Porsche and Toyota. Filter by brand, condition and price.",
      image: cars[0].images[0],
    });
  }, []);

  const brands = useMemo(() => ["All", ...Array.from(new Set(cars.map((c) => c.brand)))], []);
  const conditions = ["All", "Brand New", "Tokunbo"];
  const range = priceRanges.find((r) => r.label === priceLabel) ?? priceRanges[0];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = cars.filter((car) => {
      const matchesQuery =
        !q ||
        `${car.name} ${car.brand} ${car.category} ${car.condition} ${car.color}`
          .toLowerCase()
          .includes(q);
      const matchesBrand = brand === "All" || car.brand === brand;
      const matchesCondition = condition === "All" || car.condition === condition;
      const matchesPrice = car.price >= range.min && car.price <= range.max;
      return matchesQuery && matchesBrand && matchesCondition && matchesPrice;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "year-desc":
          return b.year - a.year;
        case "mileage-asc":
          return mileageToNumber(a.mileage) - mileageToNumber(b.mileage);
        default:
          return a.id - b.id;
      }
    });
  }, [query, brand, condition, range, sort]);

  const hasFilters = query !== "" || brand !== "All" || condition !== "All" || priceLabel !== "All prices";

  const clear = () => {
    setQuery("");
    setBrand("All");
    setCondition("All");
    setPriceLabel("All prices");
  };

  return (
    <div className="bg-ink min-h-screen pt-16 lg:pt-[6.5rem] pb-24 md:pb-12">
      {/* Header */}
      <div className="relative bg-surface border-b border-gold/10 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.08]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=50')",
          }}
        />
        <div className="relative container-x py-16 md:py-20">
          <p className="eyebrow mb-4">Our collection</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-cream">
            Vehicle inventory
          </h1>
          <p className="text-muted text-base mt-4">
            {cars.length} premium vehicles · {BUSINESS.address.short}
          </p>
        </div>
      </div>

      <div className="container-x py-10 md:py-14">
        {/* Search + filters */}
        <div className="card p-5 md:p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-5">
            <div className="relative flex-1">
              <Icon
                name="search"
                className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by model, brand or colour…"
                aria-label="Search inventory"
                className="input pl-10"
              />
            </div>
            <label className="flex items-center gap-3 text-xs text-muted">
              <span className="uppercase tracking-[0.18em]">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="input w-auto py-2.5"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="year-desc">Newest first</option>
                <option value="mileage-asc">Lowest mileage</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <fieldset>
              <legend className="label">Brand</legend>
              <div className="flex flex-wrap gap-2">
                {brands.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrand(b)}
                    aria-pressed={brand === b}
                    className={cn(
                      "px-3 py-1.5 text-xs border transition-colors",
                      brand === b
                        ? "bg-gold text-ink border-gold"
                        : "border-cream/12 text-muted hover:border-gold/50 hover:text-cream"
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="label">Condition</legend>
              <div className="flex flex-wrap gap-2">
                {conditions.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCondition(c)}
                    aria-pressed={condition === c}
                    className={cn(
                      "px-3 py-1.5 text-xs border transition-colors",
                      condition === c
                        ? "bg-gold text-ink border-gold"
                        : "border-cream/12 text-muted hover:border-gold/50 hover:text-cream"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="label">Price</legend>
              <div className="flex flex-wrap gap-2">
                {priceRanges.map((r) => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => setPriceLabel(r.label)}
                    aria-pressed={priceLabel === r.label}
                    className={cn(
                      "px-3 py-1.5 text-xs border transition-colors",
                      priceLabel === r.label
                        ? "bg-gold text-ink border-gold"
                        : "border-cream/12 text-muted hover:border-gold/50 hover:text-cream"
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="mt-5 pt-5 border-t border-cream/8 flex items-center justify-between gap-4">
            <p className="text-sm text-muted">
              Showing{" "}
              <span className="text-gold font-semibold">{results.length}</span> of{" "}
              {cars.length} vehicles
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clear}
                className="text-xs uppercase tracking-[0.16em] text-muted hover:text-gold transition-colors"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {results.length === 0 ? (
          <div className="card p-14 text-center">
            <Icon name="search" className="w-10 h-10 text-gold/50 mx-auto mb-5" />
            <h2 className="font-display text-3xl text-cream mb-3">No matching vehicles</h2>
            <p className="text-muted text-sm mb-8 max-w-md mx-auto">
              Nothing in current stock matches those filters. Clear them, or message us —
              we regularly source specific cars for clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button type="button" onClick={clear} className="btn btn-ghost">
                Clear filters
              </button>
              <a
                href={whatsappUrl("Hello, I'm looking for a specific vehicle and would like your help sourcing it.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa"
              >
                <Icon name="whatsapp" className="w-4 h-4" />
                Ask us
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((car, i) => (
              <Reveal key={car.id} delay={Math.min(i, 5) * 60}>
                <CarCard
                  car={car}
                  onNavigate={navigate}
                  onQuickView={setQuickView}
                  eager={i < 3}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {quickView && <QuickView car={quickView} onClose={() => setQuickView(null)} />}
    </div>
  );
}
