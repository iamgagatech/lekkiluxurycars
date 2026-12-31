import { useEffect, useState, type FormEvent } from "react";
import { Reveal } from "../components/Reveal";
import { BUSINESS, GENERIC_ENQUIRY, whatsappUrl } from "../config";
import { Icon, type IconName } from "../lib/icons";
import { setSeo } from "../lib/seo";

const channels: { icon: IconName; label: string; value: string; href?: string; external?: boolean }[] = [
  { icon: "pin", label: "Showroom", value: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}`, href: BUSINESS.mapsDirectionsUrl, external: true },
  { icon: "phone", label: "Phone", value: BUSINESS.phoneDisplay, href: BUSINESS.telHref },
  { icon: "whatsapp", label: "WhatsApp", value: BUSINESS.phoneLocal, href: whatsappUrl(GENERIC_ENQUIRY), external: true },
  { icon: "mail", label: "Email", value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
  { icon: "clock", label: "Opening hours", value: BUSINESS.hours.full },
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

const emptyForm: FormState = { name: "", phone: "", email: "", subject: "", message: "" };

const subjects = [
  "Vehicle enquiry",
  "Schedule a viewing",
  "Finance enquiry",
  "Sell my car",
  "General enquiry",
];

export function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [ready, setReady] = useState<string | null>(null);

  useEffect(() => {
    setSeo({
      title: "Contact Lekki Luxury Cars — Lekki Phase 1, Lagos",
      description:
        "Call, WhatsApp or visit Lekki Luxury Cars at Ikate–Elegushi, opposite Freedom Way, Lekki Phase 1, Lagos. Open daily 9 AM – 8 PM.",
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
      "Hello Lekki Luxury Cars,",
      "",
      form.subject ? `Subject: ${form.subject}` : null,
      "",
      form.message,
      "",
      `— ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = whatsappUrl(buildMessage());
    setReady(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mailtoUrl = () =>
    `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      form.subject || "Enquiry"
    )}&body=${encodeURIComponent(buildMessage())}`;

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
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=50')",
          }}
        />
        <div className="relative container-x py-16 md:py-20">
          <p className="eyebrow mb-4">Reach out</p>
          <h1 className="font-display text-5xl md:text-6xl font-medium text-cream">
            Contact us
          </h1>
          <p className="text-muted text-base mt-4 max-w-lg leading-relaxed">
            Call, WhatsApp or visit the showroom. We respond during showroom hours,
            9 AM – 8 PM daily.
          </p>
        </div>
      </div>

      <div className="container-x py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          {/* Details */}
          <div className="lg:col-span-2 space-y-3">
            <Reveal>
              <p className="eyebrow mb-4">Our details</p>
              <h2 className="font-display text-3xl font-medium text-cream mb-6">
                Let's talk
              </h2>
              <div className="gold-rule mb-7" />
            </Reveal>

            {channels.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 60}>
                <div className="flex gap-4 p-4 card">
                  <Icon name={channel.icon} className="w-5 h-5 text-gold flex-none mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-1">
                      {channel.label}
                    </p>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-cream text-sm break-words hover:text-gold transition-colors"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="text-cream text-sm">{channel.value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={220}>
              <a
                href={whatsappUrl(GENERIC_ENQUIRY)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-wa btn-block mt-4"
              >
                <Icon name="whatsapp" className="w-4 h-4" />
                Chat on WhatsApp now
              </a>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <Reveal>
              {ready ? (
                <div className="card border-gold/25 p-8 md:p-12 text-center h-full flex flex-col items-center justify-center">
                  <span className="icon-tile mx-auto mb-6">
                    <Icon name="check" className="w-6 h-6" />
                  </span>
                  <h2 className="font-display text-3xl font-medium text-cream mb-3">
                    Your message is ready
                  </h2>
                  <p className="text-muted text-sm leading-relaxed max-w-md mx-auto mb-8">
                    We've opened WhatsApp with your message. Send it there to reach our
                    team — or send it by email instead.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <a href={ready} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                      <Icon name="whatsapp" className="w-4 h-4" />
                      Open WhatsApp
                    </a>
                    <a href={mailtoUrl()} className="btn btn-outline">
                      <Icon name="mail" className="w-4 h-4" />
                      Send by email
                    </a>
                    <button type="button" onClick={reset} className="btn btn-ghost">
                      New message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-6 md:p-10 h-full">
                  <h2 className="font-display text-2xl font-medium text-cream mb-2">
                    Send a message
                  </h2>
                  <p className="text-muted text-sm mb-8">
                    This opens WhatsApp with your message ready to send.
                  </p>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="label">Full name *</label>
                        <input id="contact-name" required type="text" value={form.name} onChange={update("name")} placeholder="Your full name" className="input" />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="label">Phone number *</label>
                        <input id="contact-phone" required type="tel" value={form.phone} onChange={update("phone")} placeholder="0814 773 8614" className="input" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="label">Email address</label>
                      <input id="contact-email" type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" className="input" />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="label">Subject *</label>
                      <select id="contact-subject" required value={form.subject} onChange={update("subject")} className="input">
                        <option value="">Select a subject</option>
                        {subjects.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="label">Message *</label>
                      <textarea
                        id="contact-message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={update("message")}
                        placeholder="Tell us how we can help — which vehicle, your budget, or a time to view…"
                        className="input resize-none"
                      />
                    </div>

                    <button type="submit" className="btn btn-gold btn-block">
                      <Icon name="whatsapp" className="w-4 h-4" />
                      Send via WhatsApp
                    </button>

                    <p className="text-center text-muted text-xs">
                      Prefer email?{" "}
                      <a href={mailtoUrl()} className="text-gold hover:underline">
                        Send this message by email
                      </a>
                      . We never share your details.
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>

        {/* Map */}
        <Reveal>
          <p className="eyebrow mb-4">Find us</p>
          <h2 className="font-display text-3xl md:text-4xl font-medium text-cream mb-7">
            Our showroom
          </h2>
          <div className="relative border border-gold/15 overflow-hidden bg-surface h-[360px] md:h-[420px]">
            <iframe
              src={BUSINESS.mapsEmbedUrl}
              title={`Map showing ${BUSINESS.name}, ${BUSINESS.address.short}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
              style={{
                filter: "grayscale(1) invert(0.92) contrast(0.9) brightness(0.85)",
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-ink/90 backdrop-blur-sm border border-gold/20 p-5">
              <p className="text-gold text-sm font-semibold mb-1">{BUSINESS.name}</p>
              <p className="text-muted text-xs leading-relaxed mb-4">
                {BUSINESS.address.line1},<br />
                {BUSINESS.address.line2}
              </p>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                Get directions
                <Icon name="arrowUpRight" className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
