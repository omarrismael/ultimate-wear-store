import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";
import { PrivacyPolicyClient } from "@/components/legal/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | ULTIMATE",
  description:
    "Privacy Policy for ULTIMATE (www.ultimate-wear.studio): how we collect, use, store, and protect account, Google OAuth, and order data.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: "Privacy Policy | ULTIMATE",
    description:
      "Learn how ULTIMATE handles account registration, Google OAuth sign-in, order fulfillment data, Supabase/Vercel/Resend security, and data deletion requests.",
    url: `${SITE_URL}/privacy`,
    siteName: "ULTIMATE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return <PrivacyPolicyClient />;
}
