/**
 * Dev-only content QA: render every route and assert the presence / absence of
 * key content. Run with `node scripts/content-check.mjs`.
 */
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

global.window = {
  location: { hash: "" },
  addEventListener() {},
  removeEventListener() {},
  scrollTo() {},
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
};
global.document = {
  querySelector: () => null,
  getElementById: () => null,
  createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }),
  head: { appendChild() {} },
  body: { style: {} },
  addEventListener() {},
  removeEventListener() {},
  title: "",
};
global.IntersectionObserver = class {
  observe() {}
  disconnect() {}
  unobserve() {}
};
global.HTMLElement = class {};

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });

const results = [];
const check = (label, html, mustHave, mustNotHave = []) => {
  const missing = mustHave.filter((s) => !html.includes(s));
  const present = mustNotHave.filter((s) => html.includes(s));
  const ok = !missing.length && !present.length;
  results.push({ ok, label, missing, present });
};

try {
  const { App } = await vite.ssrLoadModule("/src/App.tsx");
  const home = renderToString(React.createElement(App));
  window.location.hash = "#/inventory";
  const inventory = renderToString(React.createElement(App));
  window.location.hash = "#/car/1";
  const car = renderToString(React.createElement(App));
  window.location.hash = "#/sell";
  const sell = renderToString(React.createElement(App));
  window.location.hash = "#/contact";
  const contact = renderToString(React.createElement(App));

  const emoji = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;

  // Only match numbers in rendered text, never SVG path coordinates.
  const stripSvg = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, "");

  for (const [label, html] of Object.entries({ home, inventory, car, sell, contact })) {
    const text = stripSvg(html);
    // Nothing fabricated, placeholder or broken, anywhere:
    check(label + " fabrication", text, [], [
      "Emeka Okafor",
      "+2348012345678",
      "500+",
      "₦50B",
      "4.9",
      "href=\"#\"",
      "text-2xl emoji",
      ":)) ",
    ]);
    if (emoji.test(html)) results.push({ ok: false, label: label + " emoji", missing: [], present: ["emoji glyph found"] });
  }

  check("home content", home, [
    "+234 814 773 8614",
    "Former Konga Building",
    "Freedom Way",
    "9 AM – 8 PM",
    "Inventory",
  ]);
  check("inventory content", inventory, [
    "Vehicle inventory",
    "All prices",
    "Mercedes",
    "Range Rover",
  ]);
  check("car content", car, [
    "Full specifications",
    "Finance estimator",
    "Similar vehicles",
  ]);
  check("sell content", sell, ["Vehicle valuation form", "Fair market valuation", "0814 773 8614"]);
  check("contact content", contact, [
    "Send a message",
    "Former Konga Building",
    "Get directions",
    "9 AM – 8 PM",
  ]);

  // WhatsApp link must use the correct, verified number.
  const waMatches = home.match(/wa\.me\/\d+/g) ?? [];
  check("whatsapp link", home, waMatches.length > 0 ? ["wa.me/2348147738614"] : [], waMatches.filter((m) => m !== "wa.me/2348147738614"));
} finally {
  await vite.close();
}

let failed = 0;
for (const r of results) {
  if (r.ok) continue;
  failed++;
  console.error(`FAIL ${r.label}: missing=[${r.missing}] present=[${r.present}]`);
}
if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log(`All ${results.length} content checks passed.`);
