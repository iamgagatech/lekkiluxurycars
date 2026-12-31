import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "../lib/icons";

/**
 * Lightweight accessible dialog: Escape closes, the page behind is locked,
 * initial focus moves inside and is restored on close.
 */
export function Modal({
  open,
  onClose,
  label,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    const focusable = panelRef.current?.querySelector<HTMLElement>(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
    );
    focusable?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 bg-ink/85 backdrop-blur-sm cursor-default"
      />
      <div
        ref={panelRef}
        className={`relative bg-surface border border-gold/20 w-full ${
          wide ? "max-w-3xl" : "max-w-lg"
        } max-h-[92vh] overflow-y-auto shadow-2xl shadow-black/60`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center border border-cream/15 text-muted hover:text-gold hover:border-gold transition-colors"
        >
          <Icon name="close" className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}
