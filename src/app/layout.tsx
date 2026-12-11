import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionProvider from "@/components/SessionProvider";
import PageViewTracker from "@/components/analytics/PageViewTracker";
import { Suspense } from "react";
import AdSenseLoader from "@/components/AdSenseLoader";
import WebMcpTools from "@/components/WebMcpTools";
import { FREE_TOOLS } from "@/lib/tools";
import { BASE_URL } from "@/lib/site";

const TOTAL_TOOLS = FREE_TOOLS.length;

// Organization + WebSite (with a SearchAction so Google can offer a sitelinks
// search box) — the one piece of structured data relevant on every page.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "SaaSToolz",
      url: BASE_URL,
      logo: `${BASE_URL}/logo.jpeg`,
      sameAs: ["https://www.facebook.com/saastoolz"],
      // No public email or phone number exists for the site (an
      // independent/solo project — see /about) — a ContactPoint pointing at
      // the real contact form is the honest machine-readable contact
      // signal; inventing a phone/email/address here would be fabricating
      // facts the site doesn't actually publish.
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        url: `${BASE_URL}/contact`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: "SaaSToolz",
      url: BASE_URL,
      publisher: { "@id": `${BASE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${BASE_URL}/tools?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: `SaaSToolz - ${TOTAL_TOOLS} Free Online Tools`,
    template: "%s | SaaSToolz",
  },
  description: `Free PDF tools, image tools, audio tools, developer tools and calculators. ${TOTAL_TOOLS} tools in one platform. No signup required.`,
  keywords: ["pdf tools", "image tools", "audio tools", "developer tools", "online tools", "free tools"],
  openGraph: {
    type: "website",
    siteName: "SaaSToolz",
    title: `SaaSToolz - ${TOTAL_TOOLS} Free Online Tools`,
    description: "Free PDF, image, audio and developer tools. No signup required.",
  },
  twitter: { card: "summary_large_image" },
  metadataBase: new URL(BASE_URL),
  verification: { google: "7a9nGavijUksW8w5dciWXPvBwRbEh6tHMm5iypLwBkQ" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* google-adsense-account is Google's recommended, framework-agnostic
            site-verification signal — a plain <meta> tag that never mutates
            the DOM itself, so (unlike the loader script below) it can't
            cause a hydration mismatch no matter where it's rendered. */}
        <meta name="google-adsense-account" content="ca-pub-7420276461237909" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="bg-gray-50 text-gray-900 antialiased" style={{ fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
        {/* AdSense loader — deliberately `afterInteractive` in <body>, not a
            raw <head> tag. adsbygoogle.js injects its own extra <script>
            tags into the DOM as soon as it runs; if that happens before or
            during hydration, it shifts whatever siblings React expects to
            find afterward and breaks hydration on them (we hit this with
            both a raw tag and next/script's `beforeInteractive`, in both
            <head> and reordered positions — the DOM mutation itself is the
            problem, not where the tag sits). `afterInteractive` mounts the
            script only once hydration has already finished, so there's
            nothing left for it to conflict with. AdSense's own verification
            crawler executes JavaScript, so it finds the script here fine;
            the <meta> tag above is the primary, hydration-safe verification
            signal either way.
            AdSenseLoader itself decides WHETHER to mount the script at all —
            production only, and only on pages canShowAds() allows — since
            the script's mere presence can trigger Google Auto Ads with no
            <ins> tag or push() call needed. */}
        <AdSenseLoader />
        <WebMcpTools />
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <SessionProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
