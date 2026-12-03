import type { Metadata } from "next";
import { FREE_TOOLS } from "@/lib/tools";
import { BASE_URL } from "@/lib/site";
import prisma from "@/lib/prisma";
import ToolCard from "@/components/ToolCard";

// Hub page for the 18 PDF tools — built 2026-12-03 because /tools/pdf-tools
// 404'd despite "PDF tools" being a real, frequently searched grouping with
// no dedicated landing page of its own (the /category/pdf page covers the
// same tools but under a different URL and without this page's own copy).
export const dynamic = "force-dynamic";

const TITLE = "Free PDF Tools — Merge, Compress, Split, Convert | SaaSToolz";
const DESCRIPTION = "Free PDF tools online: merge, compress, split, convert and sign PDFs. No signup, no watermark, files deleted within 1 hour.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/tools/pdf-tools" },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
};

const GROUPS: { label: string; ids: string[] }[] = [
  { label: "Combine & organize", ids: ["pdf-merge", "pdf-split", "pdf-organize", "pdf-remove-pages", "pdf-extract-pages"] },
  { label: "Convert", ids: ["pdf-to-word", "word-to-pdf", "pdf-to-jpg", "jpg-to-pdf", "pdf-ocr"] },
  { label: "Edit & secure", ids: ["pdf-compress", "pdf-rotate", "pdf-unlock", "pdf-protect", "pdf-watermark", "pdf-page-numbers", "pdf-metadata", "pdf-sign"] },
];

const FAQS = [
  { q: "Are these PDF tools free to use?", a: "Yes — every tool on this page is completely free, with no signup, no watermark on the output, and no limit on how many times you use them." },
  { q: "Is there a file size limit?", a: "Up to 20 MB per file without signing in; higher limits apply for signed-in and paid accounts." },
  { q: "What happens to my files after I upload them?", a: "Files are processed securely and deleted from our servers within 1 hour. Nothing is kept long-term." },
  { q: "Which tool do I need to make a PDF smaller for email?", a: "Compress PDF. If the file is still too large after compressing, try Split PDF to send it in parts instead." },
  { q: "Can I use these tools on my phone?", a: "Yes — every tool here works the same way in a phone's browser as on desktop, with nothing to install." },
];

export default async function PdfToolsHubPage() {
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
        name: "Free PDF Tools Online",
        description: DESCRIPTION,
        url: `${BASE_URL}/tools/pdf-tools`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name: "PDF Tools", item: `${BASE_URL}/tools/pdf-tools` },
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
          <span className="text-5xl">📄</span>
          <h1 className="text-3xl font-bold text-gray-900">Free PDF Tools Online</h1>
        </div>
        <p className="text-gray-500 leading-relaxed">
          {allIds.length} free PDF tools for every common document task — merge, split, compress, convert to and
          from Word or images, make a scan searchable with OCR, add a password, watermark, or signature. No signup,
          no watermark added to your output, and files are deleted from our servers within 1 hour.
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
