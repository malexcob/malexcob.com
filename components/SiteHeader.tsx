"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { isInSection, routes, type Locale } from "@/lib/i18n";
import { siteCopy, type NavLink } from "@/content/site";
import { projectsIndexCopy } from "@/content/projects";
import { projectIds, projectRoutes } from "@/lib/projects";
import { BackToProjects } from "./projects/BackToProjects";
import { LanguageSwitch } from "./LanguageSwitch";

export function SiteHeader({ locale, items }: { locale: Locale; items: NavLink[] }) {
  const pathname = usePathname();
  const copy = siteCopy[locale];
  const homeHref = routes.home[locale];

  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Line under the header once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll, focus the close button, close with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuButton.current?.focus();
  }

  const onProject = projectIds.some((id) => projectRoutes[id][locale] === pathname);

  const current = (href: string) => (isInSection(pathname, href) ? "page" : undefined);

  return (
    <>
      <header className={stuck ? "site-header is-stuck" : "site-header"}>
        <Link className="logo" href={homeHref}>
          Alexandra<span>.</span>
        </Link>
        <nav className="nav" aria-label={copy.ui.mainNav}>
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="head-right">
          {onProject && (
            <BackToProjects className="back-mobile" href={routes.projects[locale]}>
              <span aria-hidden="true">←</span> <span className="bm-txt">{projectsIndexCopy[locale].labels.backShort}</span>
            </BackToProjects>
          )}
          <LanguageSwitch locale={locale} label={copy.ui.language} />
          <button
            ref={menuButton}
            className="menu-btn"
            type="button"
            aria-label={copy.ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="4" x2="20" y1="6" y2="6" />
              <line x1="4" x2="20" y1="12" y2="12" />
              <line x1="4" x2="20" y1="18" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className="m-menu"
        role="dialog"
        aria-modal="true"
        aria-label={copy.ui.menu}
        hidden={!menuOpen}
      >
        <div className="top">
          <Link className="logo" href={homeHref} onClick={() => setMenuOpen(false)}>
            Alexandra<span>.</span>
          </Link>
          <button ref={closeButton} className="close" type="button" aria-label={copy.ui.closeMenu} onClick={closeMenu}>
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="6" x2="18" y1="6" y2="18" />
              <line x1="18" x2="6" y1="6" y2="18" />
            </svg>
          </button>
        </div>
        <nav aria-label={copy.ui.mainNav}>
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(item.href)} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="bottom">
          <a className="cv" href={copy.cv.href}>
            {copy.cv.label}
          </a>
        </div>
      </div>
    </>
  );
}
