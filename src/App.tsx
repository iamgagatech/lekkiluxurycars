import { Footer } from "./components/Footer";
import { FloatingButtons } from "./components/FloatingButtons";
import { Navbar } from "./components/Navbar";
import { CarDetails } from "./pages/CarDetails";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Inventory } from "./pages/Inventory";
import { Sell } from "./pages/Sell";
import { useRoute } from "./lib/router";

export function App() {
  const route = useRoute();
  // A vehicle detail page belongs under the Inventory section for nav highlighting.
  const currentPage = route.page === "car" ? "inventory" : route.page;

  return (
    <div className="min-h-screen bg-ink text-cream font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:text-ink focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar currentPage={currentPage} />

      <main id="main-content">
        {route.page === "home" && <Home />}
        {route.page === "inventory" && <Inventory />}
        {route.page === "car" && <CarDetails carId={route.carId ?? 1} />}
        {route.page === "sell" && <Sell />}
        {route.page === "contact" && <Contact />}
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
