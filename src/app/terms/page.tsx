import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { TermsClient } from "@/components/legal/TermsClient";

export const metadata: Metadata = {
  title: "Terms of Service | ULTIMATE",
  description:
    "Terms of Service for ULTIMATE (www.ultimate-wear.studio): accounts, orders, payment modes, shipping, and returns.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: "Terms of Service | ULTIMATE",
    description:
      "Terms governing orders, payments, shipping across Egypt, returns, and account usage on ULTIMATE.",
    url: `${SITE_URL}/terms`,
    siteName: "ULTIMATE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return <TermsClient />;
}
