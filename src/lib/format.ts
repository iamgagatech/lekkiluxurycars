import type { Car } from "../data/cars";

export function carHeading(car: Car): string {
  return `${car.year} ${car.name}`;
}

export function carSummary(car: Car): string {
  return [
    car.engine,
    car.transmission,
    car.mileage,
    car.condition,
  ].join(" · ");
}

export function carSeoDescription(car: Car): string {
  return (
    `${car.year} ${car.name} for sale in Lekki Phase 1, Lagos — ` +
    `${car.engine}, ${car.mileage}, ${car.condition}. ` +
    `Price ${car.priceDisplay}. Inspect at our Lekki showroom or enquire on WhatsApp.`
  );
}

export function shortNumber(n: number): string {
  return n.toLocaleString("en-NG");
}

/** Format a Naira amount, e.g. 185000000 → "₦185,000,000". */
export function formatNaira(n: number): string {
  return `₦${Math.round(n).toLocaleString("en-NG")}`;
}
