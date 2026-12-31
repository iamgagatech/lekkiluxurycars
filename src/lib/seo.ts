/**
 * Per-page document metadata. The app is a single HTML file, so titles, meta
 * descriptions and Open Graph tags are updated as the visitor moves between
 * pages, and vehicle structured data is injected on detail pages.
 */

export const SITE_URL = "https://iamgagatech.github.io/lekkiluxurycars/";
export const SITE_NAME = "Lekki Luxury Cars";

export interface SeoMeta {
  title: string;
  description: string;
  image?: string;
}

function metaEl(attr: "name" | "property", key: string): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
}

function setMeta(attr: "name" | "property", key: string, content: string) {
  const el = metaEl(attr, key);
  if (el) el.setAttribute("content", content);
}

export function setSeo(meta: SeoMeta): void {
  document.title = meta.title;
  setMeta("name", "description", meta.description);
  setMeta("property", "og:title", meta.title);
  setMeta("property", "og:description", meta.description);
  setMeta("property", "og:type", "website");
  if (meta.image) setMeta("property", "og:image", meta.image);
}

export function injectJsonLd(id: string, data: Record<string, unknown>): void {
  document.getElementById(id)?.remove();
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.id = id;
  script.text = JSON.stringify(data);
  document.head.appendChild(script);
}

export function removeJsonLd(id: string): void {
  document.getElementById(id)?.remove();
}
