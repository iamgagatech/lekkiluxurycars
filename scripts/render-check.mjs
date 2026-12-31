/**
 * Dev-only smoke test: server-render every route and report failures.
 * Not shipped — run with `node scripts/render-check.mjs`.
 */
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

global.window = {
  location: { hash: "" },
  addEventListener() {},
  removeEventListener() {},
  scrollTo() {},
  matchMedia: () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }),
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

const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

let failures = 0;
try {
  const { App } = await vite.ssrLoadModule("/src/App.tsx");
  const routes = ["", "#/inventory", "#/car/3", "#/sell", "#/contact", "#/car/999"];
  for (const hash of routes) {
    try {
      window.location.hash = hash;
      const html = renderToString(React.createElement(App));
      const label = hash === "" ? "(home)" : hash;
      if (html.length < 500) throw new Error(`suspiciously small output (${html.length} chars)`);
      console.log(`OK   ${label.padEnd(14)} ${html.length} chars`);
    } catch (error) {
      failures++;
      console.error(`FAIL ${hash}:`, error);
    }
  }
} finally {
  await vite.close();
}

if (failures) {
  console.error(`\n${failures} route(s) failed`);
  process.exit(1);
}
console.log("\nAll routes rendered.");
