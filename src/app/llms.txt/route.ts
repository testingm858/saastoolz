import { FREE_TOOLS, CATEGORY_META } from "@/lib/tools";
import { BASE_URL } from "@/lib/site";

// llms.txt (https://llmstxt.org) — a plain-Markdown summary of the site for
// LLMs and AI agents to read instead of crawling/rendering full HTML pages.
export const dynamic = "force-static";

export function GET() {
  const categoryLines = Object.entries(CATEGORY_META)
    .filter(([key]) => !key.startsWith("ai-"))
    .map(([key, meta]) => {
      const count = FREE_TOOLS.filter((t) => t.category === key).length;
      return `- [${meta.label}](${BASE_URL}/category/${key}): ${meta.description} (${count} tools)`;
    })
    .join("\n");

  const body = `# SaaSToolz

> ${FREE_TOOLS.length} free online tools for PDFs, images, audio, text and code — no signup, no account, no watermark. Server-processed files are deleted within 1 hour; a couple of tools (Invoice Generator, JSON Viewer) do their work in the browser. The Invoice Generator records the invoice number, company and customer contact details, currency and total on export; the invoice document is never uploaded.

## Tools by category

${categoryLines}

## Hub pages

- [All tools](${BASE_URL}/tools): browse all ${FREE_TOOLS.length} tools in one list, with search.
- [PDF tools](${BASE_URL}/tools/pdf-tools): all 18 PDF tools — merge, split, compress, convert, OCR, sign.
- [Calculators](${BASE_URL}/tools/calculators): all 18 calculators — BMI, loan EMI, mortgage, GST/VAT, currency and more.

## Other pages

- [About](${BASE_URL}/about): who runs the site and why.
- [Contact](${BASE_URL}/contact): a contact form for support, bug reports, feature requests and partnership questions — there is no public email or phone number.
- [Privacy Policy](${BASE_URL}/privacy)
- [Terms of Service](${BASE_URL}/terms)
- [Pricing](${BASE_URL}/pricing)
- [Blog](${BASE_URL}/blog): guides and how-tos for the tools above.
- [Sitemap](${BASE_URL}/sitemap.xml): full machine-readable URL list.

## Notes for agents

- MCP server (Streamable HTTP, no auth): ${BASE_URL}/api/mcp offers a search_tools tool. Server card: ${BASE_URL}/.well-known/mcp/server-card.json
- Every tool page states its own file-size limit, processing location (client vs. server), and data-retention policy in its FAQ — read the specific tool's page rather than assuming one tool's limits apply to another.
- Tool IDs match their URL slug, e.g. ${BASE_URL}/tools/${FREE_TOOLS[0]?.id ?? "pdf-merge"}.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
