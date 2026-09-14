import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "/main — Maulidin Mahdi",
  description:
    "Portfolio of Maulidin Mahdi, a web developer building Shopify storefronts, Laravel applications, WordPress sites and Angular dashboards.",
  metadataBase: new URL("https://maulidinmahdi.vercel.app"),
  openGraph: {
    title: "/main — Maulidin Mahdi",
    description:
      "Shopify, Laravel, WordPress, Angular & Node.js — selected projects and how to get in touch.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
