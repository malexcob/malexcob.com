"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { FILTER_KEY } from "./filter-storage";

const noSubscribe = () => () => {};

/** Link back to the projects index, with the filter that was last chosen. */
export function BackToProjects({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const filter = useSyncExternalStore(
    noSubscribe,
    () => sessionStorage.getItem(FILTER_KEY),
    () => null,
  );
  const target = filter && filter !== "all" ? `${href}#${filter}` : href;
  return (
    <Link className={className} href={target}>
      {children}
    </Link>
  );
}
