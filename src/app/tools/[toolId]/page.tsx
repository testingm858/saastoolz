import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { Eye, Wrench, BookOpen } from "lucide-react";
import { getToolById, FREE_TOOLS, CATEGORY_META } from "@/lib/tools";
import { getToolSeo, RELATED_TOOL_OVERRIDES } from "@/lib/toolSeo";
import { isFileTool } from "@/lib/file-tools";
import { BASE_URL } from "@/lib/site";
import prisma from "@/lib/prisma";
import { getVisitorId } from "@/lib/visitor";
import ToolCard from "@/components/ToolCard";
import ToolInterface from "@/components/ToolInterface";
import FileToolInterface from "@/components/FileToolInterface";
import WebhookTesterClient from "@/components/WebhookTesterClient";
import JsonViewerClient from "@/components/JsonViewerClient";
import InvoiceGeneratorClient from "@/components/invoice/InvoiceGeneratorClient";
import InvoiceGuideContent from "@/components/invoice/InvoiceGuideContent";
import ToolGuideContent from "@/components/tools/ToolGuideContent";
import { TOOL_GUIDES } from "@/lib/toolGuides";
import MetaTagGeneratorClient from "@/components/MetaTagGeneratorClient";
import RobotsTxtGeneratorClient from "@/components/RobotsTxtGeneratorClient";
import BmiCalculatorClient from "@/components/BmiCalculatorClient";
import AgeCalculatorClient from "@/components/AgeCalculatorClient";
import ZakatCalculatorClient from "@/components/ZakatCalculatorClient";
import UnitConverterClient from "@/components/UnitConverterClient";
import AdSlot from "@/components/AdSlot";
import { getAdCodes } from "@/lib/ads";
import { adSlotKey } from "@/lib/adPlacements";
import { canShowAds } from "@/lib/ads/policy";
import { isBotOrPrefetchRequest } from "@/lib/bot-detect";
import Disclaimer from "@/components/Disclaimer";
import LikeButton from "@/components/LikeButton";
import HexToRgbClient from "@/components/HexToRgbClient";
import ColorToolLinks from "@/components/ColorToolLinks";
import ShareBookmarkButtons from "@/components/ShareBookmarkButtons";
import ToolTimeTracker from "@/components/analytics/ToolTimeTracker";
import Link from "next/link";

interface Props {
  params: Promise<{ toolId: string }>;
}

// YMYL ("Your Money or Your Life") tools — health, finance, or legal
// calculators/templates — get a disclaimer so a bare number or template
// doesn't read as professional advice.
const DISCLAIMER_TOOLS: Record<string, "medical" | "financial" | "legal"> = {
  "pregnancy-calculator": "medical",
  "bmi-calculator": "medical",
  "calorie-calculator": "medical",
  "bmr-calculator": "medical",
  "loan-calculator": "financial",
  "mortgage-calculator": "financial",
  "roi-calculator": "financial",
  "gst-calculator": "financial",
  "currency-converter": "financial",
  "contract-builder": "legal",
};

// Contextual "Guide:" link to this tool's matching blog deep-dive — only the
// 6 priority pages audited 2026-12-03 have a verified matching post so far;
// add an entry here only once a specific post actually exists for the tool.
// The color tools carry their own schema type and breadcrumb (Home → Tools → tool).
const COLOR_TOOLS = new Set(["hex-to-rgb", "color-picker", "color-palette", "rgb-to-hex"]);

const TOOL_GUIDE_LINKS: Record<string, { href: string; label: string }> = {
  "bmi-calculator": { href: "/blog/bmi-explained-what-it-does-and-does-not-tell-you", label: "BMI Explained: What It Does and Doesn't Tell You" },
  "loan-calculator": { href: "/blog/how-loan-emi-works", label: "How Loan EMI Actually Works" },
  "word-counter": { href: "/blog/word-count-guide-how-long-should-your-text-be", label: "Word Count Guide: How Long Should Your Text Be?" },
  "pdf-merge": { href: "/blog/how-to-merge-pdf-files-online-free", label: "How to Merge PDF Files Online for Free" },
  "pdf-compress": { href: "/blog/compress-pdf-without-losing-quality", label: "How to Compress a PDF Without Losing Quality" },
  "invoice-generator": { href: "/blog/how-to-create-a-free-professional-invoice-online-no-signup-required", label: "Create a Professional Invoice Online Free" },
};

// PRO tools are hidden site-wide — only free tools get a page at all
// (isPremium is still checked below as a hard gate for any tool reached by
// a stale/direct link, e.g. an old bookmark to a Pro tool's URL).
export async function generateStaticParams() {
  return FREE_TOOLS.map((tool) => ({ toolId: tool.id }));
}

// Per-view stats (visits, likes) make this dynamic per request instead of
// statically generated — same tradeoff already made for the blog.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  if (!tool || tool.isPremium) return {};
  const seo = getToolSeo(tool);
  return {
    // `absolute` bypasses the root layout's `"%s | SaaSToolz"` title
    // template — these titles already end in "| SaaSToolz" themselves.
    title: { absolute: seo.title },
    description: seo.metaDescription,
    keywords: tool.tags ?? [],
    alternates: { canonical: `/tools/${tool.id}` },
    openGraph: { title: seo.title, description: seo.metaDescription, type: "website" },
  };
}

export default async function ToolPage({ params }: Props) {
  const { toolId } = await params;
  const tool = getToolById(toolId);
  // PRO tools are fully hidden site-wide — no listing links to them anymore,
  // and any stale/direct link to one 404s instead of showing an upgrade gate.
  if (!tool || tool.isPremium) notFound();

  const catMeta = CATEGORY_META[tool.category];
  // The "pdf" and "calculator" categories now have a dedicated, deeper hub
  // page (built 2026-12-03) in addition to their plain /category listing —
  // point the breadcrumb and the Related block's "see all" link at the hub
  // for those two categories specifically; everything else still goes to
  // its /category page.
  const categoryHref =
    tool.category === "pdf" ? "/tools/pdf-tools" : tool.category === "calculator" ? "/tools/calculators" : `/category/${tool.category}`;
  const relatedOverrideIds = RELATED_TOOL_OVERRIDES[tool.id];
  const relatedTools = relatedOverrideIds
    ? relatedOverrideIds.map((id) => getToolById(id)).filter((t) => t != null)
    : FREE_TOOLS.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, 6);
  const toolUrl = `${BASE_URL}/tools/${tool.id}`;

  // Don't count bot/crawler requests (including AdSense's own crawler) or
  // Next.js route prefetches as real visits — just read the current count
  // for those instead of incrementing it.
  // Stats, usage count and like state are cosmetic (view counts, a filled
  // heart) — don't let a DB hiccup take down the whole tool page.
  const requestIsBot = isBotOrPrefetchRequest(await headers());
  const [statsRaw, usedCount, visitorId] = await Promise.all([
    (requestIsBot
      ? prisma.toolStats.findUnique({ where: { toolId: tool.id }, select: { views: true, likes: true } })
      : prisma.toolStats.upsert({
          where: { toolId: tool.id },
          create: { toolId: tool.id, views: 1 },
          update: { views: { increment: 1 } },
          select: { views: true, likes: true },
        })
    ).catch(() => null),
    prisma.toolUsage.count({ where: { toolId: tool.id } }).catch(() => 0),
    getVisitorId(),
  ]);
  const stats = statsRaw ?? { views: 0, likes: 0 };
  const alreadyLiked = visitorId
    ? (await prisma.like
        .findUnique({
          where: { targetType_targetId_visitorId: { targetType: "tool", targetId: tool.id, visitorId } },
        })
        .catch(() => null)) !== null
    : false;

  const relatedStats = await prisma.toolStats
    .findMany({
      where: { toolId: { in: relatedTools.map((t) => t.id) } },
      select: { toolId: true, views: true, likes: true },
    })
    .catch(() => []);
  const relatedStatsById = new Map(relatedStats.map((s) => [s.toolId, s]));

  const showAds = canShowAds(`/tools/${tool.id}`);
  const adCodes = showAds ? await getAdCodes("tool-action", ["top", "middle", "bottom"]) : {};

  const seo = getToolSeo(tool);
  const { faqs, steps, intro } = seo;

  const isColorTool = COLOR_TOOLS.has(tool.id);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": isColorTool ? "WebApplication" : "SoftwareApplication",
        name: isColorTool ? seo.h1 : tool.name,
        description: seo.metaDescription,
        url: toolUrl,
        applicationCategory: isColorTool ? "DesignApplication" : "UtilitiesApplication",
        operatingSystem: "Any (web-based)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: isColorTool ? "Tools" : (catMeta?.label ?? tool.category), item: `${BASE_URL}${isColorTool ? "/tools" : categoryHref}` },
          { "@type": "ListItem", position: 3, name: tool.name, item: toolUrl },
        ],
      },
      // HowTo only when steps are actually rendered visibly below (same rule
      // as FAQPage) — steps already exist per-tool in toolSeo.ts and are
      // shown in the "How to use" section further down the page.
      ...(steps.length > 0
        ? [
            {
              "@type": "HowTo",
              name: `How to use ${tool.name}`,
              step: steps.map((step, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                text: step,
              })),
            },
          ]
        : []),
      // FAQPage only when the same FAQs are actually rendered visibly below —
      // matching Google's guidance against markup for content users can't see.
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a },
              })),
            },
          ]
        : []),
    ],
  };

  const wide = tool.id === "invoice-generator";

  return (
    <div className={`${wide ? "max-w-7xl" : "max-w-5xl"} mx-auto px-4 py-10`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ToolTimeTracker toolId={tool.id} />

      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <Link href={categoryHref} className="hover:text-gray-600">{catMeta?.label}</Link>
        <span>/</span>
        <span className="text-gray-700">{tool.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{tool.icon}</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{seo.h1 ?? tool.name}</h1>
            <p className="text-gray-500 text-sm mt-0.5">{tool.description}</p>
          </div>
        </div>
        <div className="flex items-center flex-wrap gap-4">
          {stats.views >= 10 && (
            <span className="flex items-center gap-1.5 text-sm text-gray-400">
              <Eye className="w-4 h-4" /> {stats.views.toLocaleString()} visits
            </span>
          )}
          {usedCount >= 10 && (
            <span className="flex items-center gap-1.5 text-sm text-gray-400">
              <Wrench className="w-4 h-4" /> {usedCount.toLocaleString()} uses
            </span>
          )}
          <LikeButton targetType="tool" targetId={tool.id} initialLiked={alreadyLiked} initialLikes={stats.likes} />
          <ShareBookmarkButtons toolId={tool.id} toolName={tool.name} url={toolUrl} />
        </div>
      </div>

      {/* Short explanation of what the tool does */}
      <p className={`text-gray-600 leading-relaxed max-w-3xl ${TOOL_GUIDE_LINKS[tool.id] ? "mb-3" : "mb-8"}`}>{intro}</p>

      {seo.note && <p className="text-sm font-medium text-gray-700 max-w-3xl -mt-5 mb-8">{seo.note}</p>}

      {TOOL_GUIDE_LINKS[tool.id] && (
        <Link
          href={TOOL_GUIDE_LINKS[tool.id].href}
          className="inline-flex items-center gap-1.5 text-sm text-violet-600 hover:text-violet-700 hover:underline mb-8"
        >
          <BookOpen className="w-3.5 h-3.5" /> Guide: {TOOL_GUIDE_LINKS[tool.id].label}
        </Link>
      )}

      {tool.id === "webhook-tester" ? (
        <WebhookTesterClient />
      ) : tool.id === "json-viewer" ? (
        <JsonViewerClient />
      ) : tool.id === "invoice-generator" ? (
        <InvoiceGeneratorClient />
      ) : tool.id === "meta-tag-generator" ? (
        <MetaTagGeneratorClient />
      ) : tool.id === "robots-txt" ? (
        <RobotsTxtGeneratorClient />
      ) : tool.id === "hex-to-rgb" ? (
        <HexToRgbClient />
      ) : tool.id === "bmi-calculator" ? (
        <BmiCalculatorClient />
      ) : tool.id === "age-calculator" ? (
        <AgeCalculatorClient steps={steps} toolName={tool.name} />
      ) : tool.id === "zakat-calculator" ? (
        <ZakatCalculatorClient />
      ) : tool.id === "unit-converter" ? (
        <UnitConverterClient />
      ) : isFileTool(tool.id) ? (
        <FileToolInterface tool={tool} />
      ) : (
        /* Tool interface */
        <ToolInterface tool={tool} />
      )}

      {DISCLAIMER_TOOLS[tool.id] && <Disclaimer type={DISCLAIMER_TOOLS[tool.id]} />}

      {/* Step-by-step usage instructions — age-calculator renders this
          itself, stacked under its Result card, instead of here. */}
      {steps.length > 0 && tool.id !== "age-calculator" && (
        <div className="mt-14 border-t border-gray-100 pt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-6">How to use {tool.name}</h2>
          <ol className="space-y-4">
            {steps.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-100 text-violet-700 text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-gray-600 text-sm leading-relaxed pt-0.5">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Ad placement — after "How to use", before the guide content. Well
          clear of the tool interface (dropzone/Run/Download) above it. */}
      <AdSlot code={adCodes[adSlotKey("tool-action", "top")] ?? null} position="top" />

      {/* Long-form supporting content — reserved for flagship tools, not
          applied to every tool page (see comments in InvoiceGuideContent
          and toolGuides.ts for why). invoice-generator gets a bespoke
          component since its content (invoice vs. receipt, tax invoices)
          doesn't fit the generic section/list/table shape the others share. */}
      {tool.id === "invoice-generator" && <InvoiceGuideContent />}
      {TOOL_GUIDES[tool.id] && <ToolGuideContent guide={TOOL_GUIDES[tool.id]!} />}

      {/* Ad placement — before Related Tools */}
      <AdSlot code={adCodes[adSlotKey("tool-action", "middle")] ?? null} position="middle" />

      {/* Related tools */}
      {relatedTools.length > 0 && (
        <div className="mt-14">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">
              {relatedOverrideIds ? "Related SaaSToolz tools" : `Related ${catMeta?.label}`}
            </h2>
            {(tool.category === "pdf" || tool.category === "calculator") && (
              <Link href={categoryHref} className="text-sm text-violet-600 hover:text-violet-700 font-medium whitespace-nowrap">
                See all {catMeta?.label} →
              </Link>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {relatedTools.map((t) => (
              <ToolCard
                key={t.id}
                tool={t}
                visits={relatedStatsById.get(t.id)?.views ?? 0}
                likes={relatedStatsById.get(t.id)?.likes ?? 0}
              />
            ))}
          </div>
        </div>
      )}

      {isColorTool && <ColorToolLinks current={tool.id} />}

      {/* SEO FAQ — the exact same content is mirrored in the FAQPage schema above */}
      {faqs.length > 0 && (
        <div className="mt-14 border-t border-gray-100 pt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ad placement — after FAQs */}
      <AdSlot code={adCodes[adSlotKey("tool-action", "bottom")] ?? null} position="bottom" />
    </div>
  );
}
