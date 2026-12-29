import { useEffect, useEffectEvent, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [tabindex="0"]';

/** Open dialogs, topmost last. Only the topmost one reacts to keys. */
const openDialogs: symbol[] = [];

interface DialogOptions {
  /** Whether it's open; pass an id if its content can change while open */
  open?: boolean | string;
  onClose: () => void;
  /** Keep Tab inside. Turn off for panels that sit beside usable content. */
  trapFocus?: boolean;
}

/**
 * Keyboard behaviour for popups and panels: moves focus in when opened, closes
 * on Escape, and returns focus to whatever opened it. Put the returned ref on
 * an element with tabIndex={-1}.
 */
export function useDialog<T extends HTMLElement>({
  open = true,
  onClose,
  trapFocus = true,
}: DialogOptions) {
  const ref = useRef<T>(null);

  const handleKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }

    const dialog = ref.current;
    if (e.key !== "Tab" || !trapFocus || !dialog) return;
    const items = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => el.getClientRects().length > 0,
    );
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    const outside = !dialog.contains(active);
    if (e.shiftKey && (outside || active === dialog || active === first)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (outside || active === last)) {
      e.preventDefault();
      first.focus();
    }
  });

  useEffect(() => {
    if (!open) return;
    const id = Symbol();
    const dialog = ref.current;
    const opener = document.activeElement;
    openDialogs.push(id);
    dialog?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (openDialogs.at(-1) === id) handleKey(e);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      openDialogs.splice(openDialogs.indexOf(id), 1);
      // Leave focus alone if the visitor has already moved on
      const active = document.activeElement;
      const focusWasInside =
        !active || active === document.body || dialog?.contains(active);
      if (focusWasInside && opener instanceof HTMLElement) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open]);

  return ref;
}
