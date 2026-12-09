"use client";

import { useEffect, useRef, useState } from "react";

export type TocItem = { id: string; label: string };

/**
 * Table of contents, as in the article mockup: marks the section being
 * read (on click and on scroll; the last one at the end of the page), and
 * on phones the dropdown closes when a section is chosen.
 */
export function TocNav({ items, title, label }: { items: TocItem[]; title: string; label: string }) {
  const [current, setCurrent] = useState(items[0]?.id);
  const clicked = useRef<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const targets = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    const spy = () => {
      if (clicked.current || !targets.length) return;
      let active = targets[0];
      for (const t of targets) if (t.getBoundingClientRect().top <= 120) active = t;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = targets[targets.length - 1];
      setCurrent(active.id);
    };
    // First mark after paint: the section in the URL, or the one on screen.
    const frame = requestAnimationFrame(() => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (hash && items.some((item) => item.id === hash)) setCurrent(hash);
      else spy();
    });
    window.addEventListener("scroll", spy, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", spy);
      clearTimeout(timer.current);
    };
  }, [items]);

  const choose = (id: string) => {
    setCurrent(id);
    // While smooth scrolling reaches the section, the click wins over the scroll position.
    clicked.current = id;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => (clicked.current = null), 800);
  };

  return (
    <nav className="toc" aria-label={label}>
      <p className="toc-title">{title}</p>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={item.id === current ? "true" : undefined} onClick={() => choose(item.id)}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TocMobile({ items, title }: { items: TocItem[]; title: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  return (
    <details className="toc-mobile" ref={details}>
      <summary>{title}</summary>
      <ol>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} onClick={() => details.current?.removeAttribute("open")}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
