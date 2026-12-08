import type { Metadata } from "next";
import { isIndexable } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexandra Barrero",
  robots: isIndexable
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
