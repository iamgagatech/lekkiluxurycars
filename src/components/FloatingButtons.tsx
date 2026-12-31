import { BUSINESS, GENERIC_ENQUIRY, whatsappUrl } from "../config";
import { Icon } from "../lib/icons";
import { navigate } from "../lib/router";

export function FloatingButtons() {
  return (
    <>
      {/* Floating WhatsApp — sits above the mobile action bar */}
      <a
        href={whatsappUrl(GENERIC_ENQUIRY)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Lekki Luxury Cars on WhatsApp"
        className="fixed right-5 bottom-24 md:bottom-8 z-40 w-14 h-14 bg-wa flex items-center justify-center shadow-2xl shadow-wa/25 hover:bg-[#1eb85a] transition-colors"
      >
        <Icon name="whatsapp" className="w-7 h-7 text-white" />
      </a>

      {/* Mobile sticky action bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-ink/95 backdrop-blur-md border-t border-gold/15">
        <div className="grid grid-cols-3">
          <a
            href={BUSINESS.telHref}
            className="flex flex-col items-center justify-center py-3 gap-1.5 text-muted active:bg-raised"
          >
            <Icon name="phone" className="w-5 h-5" />
            <span className="text-[9px] tracking-[0.18em] uppercase">Call</span>
          </a>
          <a
            href={whatsappUrl(GENERIC_ENQUIRY)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-3 gap-1.5 bg-gold/10 text-gold border-x border-gold/15 active:bg-gold/20"
          >
            <Icon name="whatsapp" className="w-5 h-5" />
            <span className="text-[9px] tracking-[0.18em] uppercase">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => navigate("inventory")}
            className="flex flex-col items-center justify-center py-3 gap-1.5 text-muted active:bg-raised"
          >
            <Icon name="eye" className="w-5 h-5" />
            <span className="text-[9px] tracking-[0.18em] uppercase">Inventory</span>
          </button>
        </div>
      </div>
    </>
  );
}
