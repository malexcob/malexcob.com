"use client";

import { useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

const labels = {
  en: { open: "Enlarge image", close: "Close" },
  es: { open: "Ampliar imagen", close: "Cerrar" },
} as const;

/**
 * Wraps a project image so a click (or Enter) opens it full size in a
 * native <dialog>. The dialog closes with a click anywhere, the ✕ button,
 * or Escape. The full-size file loads only when the dialog opens.
 */
export function ZoomableImage({
  src,
  alt,
  locale,
  children,
}: {
  src: string;
  alt: string;
  locale: Locale;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const t = labels[locale];

  function show() {
    setOpen(true);
    dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button type="button" className="zoom-trigger" onClick={show} aria-label={`${t.open}: ${alt}`}>
        {children}
      </button>
      <dialog ref={dialog} className="lightbox" aria-label={alt} onClick={close} onClose={() => setOpen(false)}>
        <button type="button" className="lightbox-close" aria-label={t.close} onClick={close}>
          ✕
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element -- full-size original, loaded only on open */}
        {open && <img src={src} alt={alt} />}
      </dialog>
    </>
  );
}
