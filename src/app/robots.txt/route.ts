import { BASE_URL } from "@/lib/site";

// Raw route handler instead of the typed robots.ts metadata file — the
// typed MetadataRoute.Robots shape has no field for Content-Signal (an
// emerging Cloudflare-originated robots.txt extension stating how content
// may be used downstream: search indexing vs. real-time AI answers vs. AI
// training — see contentsignals.org), so this writes the file directly.
// Content-Signal must sit inside a user-agent group, hence one combined
// group rather than Next's separate rules array.
export const dynamic = "force-static";

export function GET() {
  const body = `User-Agent: *
Allow: /
Disallow: /admin
Disallow: /dashboard
Disallow: /api/
Disallow: /auth/
Content-Signal: search=yes, ai-input=yes, ai-train=no

Sitemap: ${BASE_URL}/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
