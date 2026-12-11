"use client";

import { Image } from "next-sanity/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import type { ProjectsIndexCopy } from "@/content/projects";
import type { ProjectArea } from "@/lib/projects";
import type { ProjectCard } from "@/sanity/lib/projects";
import { FILTER_KEY } from "./filter-storage";

type Filter = "all" | ProjectArea;

function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}
type CardData = {
  href: string;
  title: string;
  featured: boolean;
  areaKey: ProjectArea;
  area: string;
  card: ProjectCard["card"];
};

function CardImage({ card, sizes, priority }: { card: CardData["card"]; sizes: string; priority?: boolean }) {
  const dims = card.image.asset?.metadata?.dimensions;
  if (!card.image.asset || !dims) return null;
  return (
    <Image
      src={card.image as Parameters<typeof Image>[0]["src"]}
      width={dims.width}
      height={dims.height}
      sizes={sizes}
      priority={priority}
      alt={priority && !card.image.decorative ? (card.image.alt ?? "") : ""}
    />
  );
}

/**
 * Area filter for the projects index. Every card is in the HTML (for
 * Google); the filter only hides cards and does not create new URLs.
 * A hash like /projects#ai, used by the home page, opens that filter.
 */
export function ProjectsGrid({ copy, cards }: { copy: ProjectsIndexCopy; cards: CardData[] }) {
  // The filter in the URL hash (/projects#ai), until the visitor picks one.
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const fromHash = copy.filters.find((f) => f.key === hash)?.key;
  const [chosen, setChosen] = useState<Filter | null>(null);
  const filter: Filter = chosen ?? fromHash ?? "all";

  useEffect(() => {
    if (chosen === null) sessionStorage.setItem(FILTER_KEY, fromHash ?? "all");
  }, [chosen, fromHash]);

  function choose(key: Filter) {
    setChosen(key);
    sessionStorage.setItem(FILTER_KEY, key);
    history.replaceState(null, "", key === "all" ? window.location.pathname : `#${key}`);
  }

  const visible = (c: CardData) => filter === "all" || c.areaKey === filter;
  const shown = cards.filter(visible).length;
  const featured = cards.filter((c) => c.featured);
  const rest = cards.filter((c) => !c.featured);

  return (
    <>
      <div className="filters" role="group" aria-label={copy.filtersLabel}>
        {copy.filters.map((f) => (
          <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => choose(f.key)}>
            {f.label}
          </button>
        ))}
      </div>

      <p className={shown === 0 ? "empty-note" : "empty-note hidden"} aria-live="polite">
        {shown === 0 ? copy.empty : ""}
      </p>

      {featured.map((c) => (
        <Link key={c.href} className={visible(c) ? "featured" : "featured hidden"} href={c.href}>
          <CardImage card={c.card} sizes="(max-width: 767px) 100vw, 640px" priority />
          <div className="body">
            <span className="tag">{copy.featuredTag}</span>
            <span className="meta">{c.card.meta}</span>
            <span className="area-tag">{c.area}</span>
            <div>
              <div className="metric">{c.card.metric}</div>
              <div className="metric-label">{c.card.label}</div>
            </div>
            <h2>{c.title}</h2>
            <p className="prob">{c.card.problem}</p>
            <span className="link-arrow">{copy.linkLabel}</span>
          </div>
        </Link>
      ))}

      <div className="grid3">
        {rest.map((c) => (
          <Link key={c.href} className={visible(c) ? "card pcard" : "card pcard hidden"} href={c.href}>
            <CardImage card={c.card} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 400px" />
            <div className="body">
              <span className="meta">{c.card.meta}</span>
              <span className="area-tag">{c.area}</span>
              <div className="metric">{c.card.metric}</div>
              <div className="metric-label">{c.card.label}</div>
              <h3>{c.title}</h3>
              <p className="prob">{c.card.problem}</p>
              <span className="link-arrow cta">{copy.linkLabel}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
