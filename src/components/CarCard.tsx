import { carImageAlt, carImageAltSimple, getBadgeStyle, type Car } from "../data/cars";
import { Icon } from "../lib/icons";
import type { Page } from "../lib/router";

export function CarCard({
  car,
  onNavigate,
  onQuickView,
  eager = false,
}: {
  car: Car;
  onNavigate: (page: Page, carId?: number) => void;
  onQuickView?: (car: Car) => void;
  eager?: boolean;
}) {
  const openDetails = () => onNavigate("car", car.id);

  return (
    <article className="card card-hover group flex flex-col">
      <button
        type="button"
        onClick={openDetails}
        aria-label={`View ${car.year} ${car.name}`}
        className="relative block w-full overflow-hidden bg-raised text-left"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={car.images[0]}
            alt={carImageAltSimple(car)}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/10 to-transparent" />
          {car.badge && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase ${getBadgeStyle(
                car.badge
              )}`}
            >
              {car.badge}
            </span>
          )}
          <span className="absolute bottom-3 right-3 text-[10px] tracking-[0.2em] uppercase text-cream/70">
            {car.condition}
          </span>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] tracking-[0.2em] uppercase text-muted mb-1.5">
          {car.year} · {car.brand}
        </p>
        <h3 className="font-display text-2xl font-medium text-cream leading-tight">
          <button
            type="button"
            onClick={openDetails}
            className="text-left hover:text-gold transition-colors"
          >
            {car.name}
          </button>
        </h3>

        <dl className="grid grid-cols-2 gap-2 my-5">
          {[
            { label: "Engine", value: car.engine },
            { label: "Mileage", value: car.mileage },
          ].map((spec) => (
            <div key={spec.label} className="bg-ink/70 px-3 py-2.5">
              <dt className="text-[9px] uppercase tracking-[0.2em] text-muted">
                {spec.label}
              </dt>
              <dd className="text-xs text-cream mt-1 truncate">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-cream/8">
          <p className="font-display text-xl font-semibold text-gold">
            {car.priceDisplay}
          </p>
          <div className="flex items-center gap-2">
            {onQuickView && (
              <button
                type="button"
                onClick={() => onQuickView(car)}
                className="btn btn-outline btn-sm"
              >
                Quick view
              </button>
            )}
            <button
              type="button"
              onClick={openDetails}
              className="btn btn-ghost btn-sm"
            >
              Details
              <Icon name="arrowRight" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export { carImageAlt };
