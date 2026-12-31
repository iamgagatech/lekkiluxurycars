import { useEffect, useState, type FormEvent } from "react";
import { Reveal } from "../components/Reveal";
import { BUSINESS, whatsappUrl } from "../config";
import { Icon, type IconName } from "../lib/icons";
import { navigate } from "../lib/router";
import { setSeo } from "../lib/seo";

const brands = [
  "Mercedes-Benz",
  "BMW",
  "Porsche",
  "Land Rover",
  "Lexus",
  "Toyota",
  "Audi",
  "Bentley",
  "Rolls-Royce",
  "Other",
];

const benefits: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "tag",
    title: "Fair market valuation",
    desc: "We price against current Lagos market rates and make a firm offer quickly.",
  },
  {
    icon: "zap",
    title: "Fast payment",
    desc: "Payment by bank transfer once we agree, with the paperwork completed properly.",
  },
  {
    icon: "shield",
    title: "Discreet & private",
    desc: "Your details and the transaction stay confidential from start to finish.",
  },
  {
    icon: "check",
    title: "No obligation",
    desc: "The valuation is free. You are under no obligation to accept our offer.",
  },
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  brand: string;
  model: string;
  year: string;
  mileage: string;
  color: string;
  condition: string;
  price: string;
  description: string;
}

const emptyForm: FormState = {
  name: "",
  phone: "",
  email: "",
  brand: "",
  model: "",
  year: "",
  mileage: "",
  color: "",
  condition: "",
  price: "",
  description: "",
};

export function Sell() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [ready, setReady] = useState<string | null>(null);

  useEffect(() => {
    setSeo({
      title: "Sell Your Car in Lagos — Free Valuation | Lekki Luxury Cars",
      description:
        "Sell your luxury car to Lekki Luxury Cars. Free, no-obligation valuation, fast bank-transfer payment and a discreet process. Based in Lekki Phase 1, Lagos.",
    });
  }, []);

  const update =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const buildMessage = () =>
    [
      "Hello, I'd like a valuation for my vehicle.",
      "",
      `Owner: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      "",
      `Brand: ${form.brand}`,
      `Model: ${form.model}`,
      `Year: ${form.year}`,
      `Mileage: ${form.mileage}`,
      `Colour: ${form.color}`,
      `Condition: ${form.condition}`,
      `Asking price: ${form.price}`,
      form.description ? `Details: ${form.description}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = whatsappUrl(buildMessage());
    setReady(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const reset = () => {
    setForm(emptyForm);
    setReady(null);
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
          <p className="eyebrow mb-4">Premium car acquisition</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-cream">
            Sell your vehicle
          </h1>
          <p className="text-muted text-base mt-4 max-w-xl leading-relaxed">
            Get a fair, no-obligation valuation. Send us the details and our
            acquisition team will come back with an offer.
          </p>
        </div>
      </div>

      <div className="container-x py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Benefits */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-32 space-y-4">
              <Reveal>
                <p className="eyebrow mb-4">Why sell with us</p>
                <h2 className="font-display text-3xl font-medium text-cream mb-6">
                  The straightforward way to sell
                </h2>
                <div className="gold-rule" />
              </Reveal>

              {benefits.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <div className="flex gap-4 p-4 card">
                    <Icon name={item.icon} className="w-5 h-5 text-gold flex-none mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-cream">{item.title}</h3>
                      <p className="text-muted text-xs leading-relaxed mt-1">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal delay={200}>
                <div className="card p-6">
                  <p className="text-cream text-sm font-semibold mb-1">Prefer to talk?</p>
                  <p className="text-muted text-xs leading-relaxed mb-4">
                    Our acquisition team is available during showroom hours.
                  </p>
                  <a
                    href={BUSINESS.telHref}
                    className="flex items-center gap-2 text-gold text-sm font-semibold hover:underline"
                  >
                    <Icon name="phone" className="w-4 h-4" />
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Reveal>
              {ready ? (
                <div className="card border-gold/25 p-8 md:p-12 text-center">
                  <span className="icon-tile mx-auto mb-6">
                    <Icon name="check" className="w-6 h-6" />
                  </span>
                  <h2 className="font-display text-3xl font-medium text-cream mb-3">
                    Your valuation request is ready
                  </h2>
                  <p className="text-muted text-sm leading-relaxed max-w-md mx-auto mb-2">
                    We've opened WhatsApp with your vehicle details. Send the message
                    there and our team will respond with a valuation.
                  </p>
                  <p className="text-muted/70 text-xs mb-8">
                    If WhatsApp didn't open, use the button below. We'll ask for photos
                    once we receive your details.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href={ready} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                      <Icon name="whatsapp" className="w-4 h-4" />
                      Open WhatsApp
                    </a>
                    <button type="button" onClick={reset} className="btn btn-outline">
                      Start another valuation
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("home")}
                      className="btn btn-ghost"
                    >
                      Back to home
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-6 md:p-10">
                  <h2 className="font-display text-2xl font-medium text-cream mb-2">
                    Vehicle valuation form
                  </h2>
                  <p className="text-muted text-sm mb-8">
                    Fill in what you know — we'll confirm the rest on WhatsApp.
                  </p>

                  <fieldset className="mb-8">
                    <legend className="eyebrow mb-4 pb-3 border-b border-gold/10">
                      Your information
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sell-name" className="label">Full name *</label>
                        <input id="sell-name" name="name" required type="text" value={form.name} onChange={update("name")} placeholder="e.g. Udealor Nonso" className="input" />
                      </div>
                      <div>
                        <label htmlFor="sell-phone" className="label">Phone number *</label>
                        <input id="sell-phone" name="phone" required type="tel" value={form.phone} onChange={update("phone")} placeholder="0814 773 8614" className="input" />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="sell-email" className="label">Email address</label>
                        <input id="sell-email" name="email" type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" className="input" />
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="mb-8">
                    <legend className="eyebrow mb-4 pb-3 border-b border-gold/10">
                      Vehicle details
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="sell-brand" className="label">Brand *</label>
                        <select id="sell-brand" required value={form.brand} onChange={update("brand")} className="input">
                          <option value="">Select brand</option>
                          {brands.map((b) => (
                            <option key={b} value={b}>{b}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="sell-model" className="label">Model *</label>
                        <input id="sell-model" required type="text" value={form.model} onChange={update("model")} placeholder="e.g. G63 AMG" className="input" />
                      </div>
                      <div>
                        <label htmlFor="sell-year" className="label">Year *</label>
                        <select id="sell-year" required value={form.year} onChange={update("year")} className="input">
                          <option value="">Select year</option>
                          {Array.from({ length: 12 }, (_, i) => 2025 - i).map((y) => (
                            <option key={y} value={y}>{y}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="sell-mileage" className="label">Mileage *</label>
                        <input id="sell-mileage" required type="text" value={form.mileage} onChange={update("mileage")} placeholder="e.g. 25,000 km" className="input" />
                      </div>
                      <div>
                        <label htmlFor="sell-color" className="label">Colour *</label>
                        <input id="sell-color" required type="text" value={form.color} onChange={update("color")} placeholder="e.g. Obsidian Black" className="input" />
                      </div>
                      <div>
                        <label htmlFor="sell-condition" className="label">Condition *</label>
                        <select id="sell-condition" required value={form.condition} onChange={update("condition")} className="input">
                          <option value="">Select condition</option>
                          <option>Brand New</option>
                          <option>Tokunbo (foreign used)</option>
                          <option>Nigerian used</option>
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="sell-price" className="label">Your asking price (₦) *</label>
                        <input id="sell-price" required type="text" value={form.price} onChange={update("price")} placeholder="e.g. ₦85,000,000" className="input" />
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="mb-8">
                    <legend className="eyebrow mb-4 pb-3 border-b border-gold/10">
                      Additional information
                    </legend>
                    <label htmlFor="sell-description" className="label">Vehicle description</label>
                    <textarea
                      id="sell-description"
                      rows={4}
                      value={form.description}
                      onChange={update("description")}
                      placeholder="Options, service history, accident history, modifications…"
                      className="input resize-none"
                    />
                  </fieldset>

                  <button type="submit" className="btn btn-gold btn-block">
                    <Icon name="whatsapp" className="w-4 h-4" />
                    Send valuation request
                  </button>
                  <p className="text-center text-muted text-xs mt-4 leading-relaxed">
                    This opens WhatsApp with your details ready to send. We respect your
                    privacy and never share your information.
                  </p>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
