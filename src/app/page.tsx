import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Star } from "lucide-react";
import { FREE_TOOLS, CATEGORY_META } from "@/lib/tools";
import ColorToolLinks from "@/components/ColorToolLinks";
import prisma from "@/lib/prisma";
import ToolCard from "@/components/ToolCard";
import HeroSearch from "@/components/HeroSearch";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import { getActiveAnnouncement } from "@/lib/announcements";
import AdSlot from "@/components/AdSlot";
import { getAdCodes } from "@/lib/ads";
import { canShowAds, adSlotVisible } from "@/lib/ads/policy";
import { adSlotKey } from "@/lib/adPlacements";
import { BASE_URL } from "@/lib/site";

const HOME_TITLE = "Free Online Tools for PDF, Image & Dev Work | SaaSToolz";
const HOME_DESCRIPTION = `Use ${FREE_TOOLS.length} free online tools for PDF conversion, image editing, developer utilities, SEO, writing, calculators and more. No signup required.`;

export const metadata: Metadata = {
  // `absolute` bypasses the root layout's `"%s | SaaSToolz"` title template —
  // this title already ends in "| SaaSToolz" itself.
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION, type: "website" },
};

// Per-card visit/like stats make this dynamic per request instead of
// statically generated — same tradeoff already made elsewhere for stats.
export const dynamic = "force-dynamic";

const FEATURED_FREE = [
  "pdf-merge", "pdf-compress", "image-compress", "json-formatter",
  "password-generator", "qr-generator", "bmi-calculator", "hex-to-rgb",
  "word-counter", "uuid-generator", "regex-tester", "loan-calculator",
];

export default async function HomePage() {
  const featuredFree = FREE_TOOLS.filter((t) => FEATURED_FREE.includes(t.id));
  const categories   = Object.entries(CATEGORY_META).filter(([k]) => !k.startsWith("ai-"));

  // Independent reads — run them concurrently instead of one-by-one so TTFB
  // pays for the slowest of the three, not their sum. Stats are cosmetic
  // (view/like counts on cards) — don't let a DB hiccup take down the whole
  // homepage.
  const [stats, announcement, adCodes] = await Promise.all([
    prisma.toolStats
      .findMany({
        where: { toolId: { in: featuredFree.map((t) => t.id) } },
        select: { toolId: true, views: true, likes: true },
      })
      .catch(() => []),
    getActiveAnnouncement(),
    canShowAds("/") ? getAdCodes("home", ["top", "bottom"]) : Promise.resolve<Record<string, string | null>>({}),
  ]);
  const statsById = new Map(stats.map((s) => [s.toolId, s]));
  // When the slot under "View all" is showing, the section padding below it
  // collapses so the gap above and below the ad card matches.
  const bottomAdShown = adSlotVisible(adCodes[adSlotKey("home", "bottom")] ?? null);

  // Homepage-specific structured data, in addition to the Organization/
  // WebSite graph the root layout already emits on every page — both real,
  // visible content: the category grid actually rendered below, and the
  // same "why SaaSToolz" facts stated in the About section further down.
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "SaaSToolz tool categories",
        itemListElement: categories.map(([key, meta], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: meta.label,
          url: `${BASE_URL}/category/${key}`,
        })),
      },
      {
        // Answer text is copied verbatim from the visible page (the "Why
        // SaaSToolz" cards and the About section below) — matching the same
        // "no markup for content users can't see" rule used on tool pages.
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is SaaSToolz free?",
            acceptedAnswer: { "@type": "Answer", text: `SaaSToolz is free forever, and the free tier is the whole product: all ${FREE_TOOLS.length} tools, no account, no trial that runs out.` },
          },
          {
            "@type": "Question",
            name: "Do I need to sign up to use the tools?",
            acceptedAnswer: { "@type": "Answer", text: `SaaSToolz is a collection of ${FREE_TOOLS.length} free online tools for everyday work with PDFs, images, audio, text, and code — all in one place, with no signup and no account required.` },
          },
          {
            "@type": "Question",
            name: "What happens to the files I upload?",
            acceptedAnswer: { "@type": "Answer", text: "Client-side tools never leave your device. Server-side tools are processed securely and deleted within 1 hour." },
          },
        ],
      },
    ],
  };

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />
      {announcement && <AnnouncementBanner {...announcement} />}

      {/* Hero */}
      <section className="relative overflow-hidden bg-white border-b border-gray-100">
        {/* Decorative gradient blobs — pure CSS, no images/JS */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-32 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl" />
          <div className="absolute -top-16 right-0 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl" />
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-fuchsia-100/30 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6 ring-1 ring-violet-100">
            <Zap className="w-4 h-4" />
            {FREE_TOOLS.length} free tools, no signup required
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            Free Online Tools for{" "}
            <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">PDF, Image, SEO &amp; Developer Work</span>
          </h1>

          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            PDF tools, image converters, audio tools, developer utilities, calculators and more.
            Free forever, no account required.
          </p>

          <HeroSearch toolCount={FREE_TOOLS.length} />

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {categories.slice(0, 6).map(([key, meta]) => (
              <Link
                key={key}
                href={`/category/${key}`}
                className="flex items-center gap-1.5 bg-white border border-gray-200 hover:border-violet-300 hover:bg-violet-50 text-gray-600 hover:text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
              >
                <span>{meta.icon}</span>
                {meta.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Ad slot 1 — floats over the boundary between the hero and the Free Tools
          section (the hero clips its own overflow, so this sits between them). */}
      <AdSlot code={adCodes[adSlotKey("home", "top")] ?? null} position="top" variant="floating" />

      {/* Free Tool Categories */}
      <section className={`max-w-7xl mx-auto px-4 pt-16 ${bottomAdShown ? "pb-0" : "pb-16"}`}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Free Tools</h2>
            <p className="text-gray-500 text-sm mt-1">{FREE_TOOLS.length} tools · No account required</p>
          </div>
          <Link href="/tools" className="hidden sm:flex items-center gap-1.5 text-sm text-violet-600 hover:text-violet-700 font-semibold">
            Browse all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {categories.map(([key, meta]) => (
            <Link
              key={key}
              href={`/category/${key}`}
              className="group flex items-center gap-3 bg-white border border-gray-100 hover:border-violet-200 hover:shadow-md rounded-2xl p-4 transition-all"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gray-50 group-hover:bg-violet-50 text-xl transition-colors shrink-0">
                {meta.icon}
              </span>
              <div className="min-w-0">
                <div className="font-semibold text-gray-900 text-sm group-hover:text-violet-700 transition-colors truncate">{meta.label}</div>
                <div className="text-gray-400 text-xs">{FREE_TOOLS.filter(t => t.category === key).length} tools</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mb-10">
          <ColorToolLinks />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {featuredFree.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              visits={statsById.get(tool.id)?.views ?? 0}
              likes={statsById.get(tool.id)?.likes ?? 0}
            />
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/tools" className="text-sm text-violet-600 hover:text-violet-700 font-medium">
            View all {FREE_TOOLS.length} free tools
          </Link>
        </div>

        {/* Ad slot 2 — directly below the "View all" link. */}
        <AdSlot code={adCodes[adSlotKey("home", "bottom")] ?? null} position="bottom" />
      </section>

      {/* Why SaaSToolz */}
      <section className={`max-w-7xl mx-auto px-4 pb-20 ${bottomAdShown ? "pt-0" : "pt-20"}`}>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why SaaSToolz?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: <Zap className="w-6 h-6 text-white" />, gradient: "from-violet-500 to-purple-500", title: "Lightning Fast", desc: "Get results in seconds - no signup and no waiting in a queue." },
            { icon: <Shield className="w-6 h-6 text-white" />, gradient: "from-emerald-500 to-teal-500", title: "Privacy First", desc: "Client-side tools never leave your device. Server-side tools are processed securely and deleted within 1 hour." },
            { icon: <Star className="w-6 h-6 text-white" />, gradient: "from-amber-500 to-orange-500", title: "Free Forever", desc: `${FREE_TOOLS.length} tools are completely free with no account required. The free tier is genuinely useful.` },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <div className={`w-12 h-12 bg-gradient-to-br ${f.gradient} rounded-xl flex items-center justify-center mb-4 shadow-sm`}>{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About — owner-approved homepage copy (2026-11-09). The privacy
          paragraph mirrors the "Privacy First" card wording; don't reword it. */}
      <section className="max-w-3xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Free online tools, all in one place</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            SaaSToolz is a collection of {FREE_TOOLS.length} free online tools for everyday work with PDFs, images, audio, text, and code — all in one place, with no signup and no account required. Instead of searching for a different website every time you need to merge a PDF, compress an image, or format a block of JSON, you open the tool, do the job, and move on. There is nothing to install, nothing to download, and no credit card to enter.
          </p>
          <p>
            Every tool works the same simple way. You open it in your browser, upload a file or paste your text if the tool needs one, and get your result in seconds. Most tools finish in a single step, and the ones that need a choice — which pages to keep, how much to compress, which format to convert to — ask for it plainly, before they run.
          </p>
          <p>
            The tools fall into a few everyday groups. The <Link href="/tools/pdf-tools" className="text-violet-600 hover:underline">PDF tools</Link> cover the jobs that come up again and again: merging files into one document, splitting out the pages you need, compressing a file that is too large to email, and converting between PDF, Word, JPG, and other formats. The image tools resize, compress, and convert pictures for websites, email, and social media, so a photo that is too large to send becomes a file that is small enough to share without losing the look of it. The developer tools handle the small, fiddly jobs — formatting JSON, generating a password, making a QR code, beautifying code — that would otherwise eat ten minutes of a working day. And the <Link href="/tools/calculators" className="text-violet-600 hover:underline">calculators</Link> and converters answer quick questions: what a loan costs, what a word count is, what a measurement is in another unit.
          </p>
          <p>
            One of the most-used tools on the site is the <Link href="/tools/invoice-generator" className="text-violet-600 hover:underline">Free Invoice Generator</Link>. It builds a professional, print-ready invoice in minutes — your company details, your customer&apos;s details, itemised lines with tax and discounts, and a total in your currency — and exports it as a PDF or PNG, with no signup and no watermark on the invoice itself. It is the tool for freelancers and small businesses who need to bill a client today, not set up an accounting system first.
          </p>
          <p>
            Privacy is built into how the tools work, not added as an afterthought. Tools that run in your browser never send your files anywhere — they never leave your device. Tools that need a server to do the work process your file securely and delete it within one hour. Nothing is kept to sell or share, and because there is no account, there is no profile of you to keep.
          </p>
          <p>
            SaaSToolz is free forever, and the free tier is the whole product: all {FREE_TOOLS.length} tools, no account, no trial that runs out. Start with the tool you need right now and come back whenever the next small job comes up.
          </p>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-gray-900 text-white py-8">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h2 className="text-2xl font-bold mb-1">Ready to get started?</h2>
            <p className="text-gray-400">Jump into any tool right now — no signup, no credit card.</p>
          </div>
          <Link href="/tools" className="shrink-0 inline-flex items-center gap-2 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-violet-900/50 transition-shadow">
            Browse All Tools <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
