import type { Metadata } from "next";
import { FREE_TOOLS } from "@/lib/tools";
import { BASE_URL } from "@/lib/site";
import prisma from "@/lib/prisma";
import ToolCard from "@/components/ToolCard";

// Hub page for the 18 calculator tools — built 2026-12-03 because
// /tools/calculators 404'd despite "calculators" being a real, frequently
// searched category grouping with no dedicated landing page of its own.
export const dynamic = "force-dynamic";

const TITLE = "Free Calculators — BMI, Loan EMI, Mortgage | SaaSToolz";
const DESCRIPTION = "Free online calculators: BMI, loan EMI, mortgage, age, GST/VAT, profit margin and more. No signup, instant results.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tools/calculators" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

const GROUPS: { label: string; ids: string[] }[] = [
  { label: "Health & fitness", ids: ["bmi-calculator", "calorie-calculator", "bmr-calculator", "pregnancy-calculator"] },
  { label: "Finance & loans", ids: ["loan-calculator", "mortgage-calculator", "gst-calculator", "profit-calculator", "roi-calculator", "mrr-calculator", "currency-converter", "zakat-calculator"] },
  { label: "Everyday & business", ids: ["age-calculator", "percentage-calculator", "timezone-calculator", "fuel-calculator", "meeting-cost", "unit-converter"] },
];

const FAQS = [
  { q: "Are these calculators free to use?", a: "Yes — every calculator on this page is completely free, with no signup, no account, and no limit on how many times you use them." },
  { q: "Is my data sent to a server?", a: "Most calculators send your numbers to our servers to compute the result and return it to you, without storing the values. Unit Converter is the exception — it runs entirely in your browser. Check the specific calculator's own FAQ for its exact behaviour." },
  { q: "Can I trust these for financial or medical decisions?", a: "Treat every result as general information, not financial or medical advice. The loan, mortgage, and tax calculators give standard-formula estimates; the health calculators (BMI, calorie, BMR) are general screening tools. For anything consequential, confirm with a qualified professional — a lender, accountant, or doctor." },
  { q: "Which calculator should I use for a loan or mortgage?", a: "Loan / EMI Calculator covers any general fixed-rate loan — personal, auto, student. Mortgage Calculator is the same underlying math with home-price and down-payment fields added, specific to home loans." },
  { q: "Do these calculators work on mobile?", a: "Yes — every calculator on this page works the same way in a phone browser as on desktop, with nothing to install." },
];

export default async function CalculatorsHubPage() {
  const toolsById = new Map(FREE_TOOLS.map((t) => [t.id, t]));
  const allIds = GROUPS.flatMap((g) => g.ids);

  const stats = await prisma.toolStats
    .findMany({ where: { toolId: { in: allIds } }, select: { toolId: true, views: true, likes: true } })
    .catch(() => []);
  const statsById = new Map(stats.map((s) => [s.toolId, s]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Free Online Calculators",
        description: DESCRIPTION,
        url: `${BASE_URL}/tools/calculators`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "Calculators", item: `${BASE_URL}/tools/calculators` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mb-10 max-w-3xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-5xl">🧮</span>
          <h1 className="text-3xl font-bold text-gray-900">Free Online Calculators</h1>
        </div>
        <p className="text-gray-500 leading-relaxed">
          {allIds.length} free calculators for health, finance, and everyday numbers — BMI, loan EMI, mortgage
          payments, GST/VAT, age, currency conversion and more. Every calculator runs instantly with no signup,
          no account, and no limit on how many times you use it. Results are general estimates, not financial or
          medical advice — see each calculator&apos;s own FAQ for what it does and doesn&apos;t cover.
        </p>
      </div>

      {GROUPS.map((group) => (
        <div key={group.label} className="mb-12">
          <h2 className="text-lg font-bold text-gray-900 mb-4">{group.label}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {group.ids.map((id) => {
              const tool = toolsById.get(id);
              if (!tool) return null;
              return (
                <ToolCard
                  key={id}
                  tool={tool}
                  visits={statsById.get(id)?.views ?? 0}
                  likes={statsById.get(id)?.likes ?? 0}
                />
              );
            })}
          </div>
        </div>
      ))}

      <div className="max-w-3xl mt-4">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-semibold text-gray-900 mb-2 text-sm">{faq.q}</h3>
              <p className="text-gray-500 text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
