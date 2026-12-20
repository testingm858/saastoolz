import { NextResponse, NextRequest } from "next/server";
import { FREE_TOOLS, CATEGORY_META } from "@/lib/tools";

// Canonical hostname is the bare apex — https://saastoolz.com is the only
// version that currently resolves (www.saastoolz.com 522s at the DNS/CDN
// layer, which this middleware can't fix since a request that never reaches
// the app can't be redirected by it). Once www is attached to the Vercel
// project and actually reaches this app, this guarantees the 301 happens at
// the application layer too — not dependent on a Cloudflare page rule or a
// Vercel dashboard redirect staying configured correctly forever.
const CANONICAL_HOST = "saastoolz.com";

// Content negotiation for agents: an `Accept: text/markdown` request to the
// homepage gets a plain-Markdown rendition instead of the full HTML page —
// a fraction of the tokens for an agent that just wants to know what the
// site is and where to go next (the same facts llms.txt states, just
// content-negotiated at "/" itself rather than only at a fixed path).
function wantsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  // Real Accept headers list several types with q-values, e.g.
  // "text/markdown, text/html;q=0.9" — markdown counts as preferred only
  // when it's listed with an equal-or-higher weight than text/html (or
  // text/html is absent), not merely present somewhere in the header.
  const parse = (type: string) => {
    const entry = acceptHeader.split(",").find((part) => part.trim().startsWith(type));
    if (!entry) return null;
    const match = entry.match(/q=([\d.]+)/);
    return match ? parseFloat(match[1]) : 1;
  };
  const markdownQ = parse("text/markdown");
  if (markdownQ === null) return false;
  const htmlQ = parse("text/html");
  return htmlQ === null || markdownQ >= htmlQ;
}

function homepageMarkdown(): string {
  const categoryLines = Object.entries(CATEGORY_META)
    .filter(([key]) => !key.startsWith("ai-"))
    .map(([key, meta]) => `- [${meta.label}](/category/${key}): ${meta.description}`)
    .join("\n");
  return `# SaaSToolz

> ${FREE_TOOLS.length} free online tools for PDFs, images, audio, text and code — no signup, no account, no watermark.

## Categories

${categoryLines}

## More

- [All tools](/tools)
- [PDF tools](/tools/pdf-tools)
- [Calculators](/tools/calculators)
- [Blog](/blog)
- [About](/about)

Full details for agents: [/llms.txt](/llms.txt)
`;
}

// Old nested tool URLs that still show up in Google, pointed at the live pages.
const MOVED: Record<string, string> = {
  "/tools/color/color-palette-generator": "/tools/color-palette",
  "/tools/color/hex-to-rgb": "/tools/hex-to-rgb",
  "/tools/color/color-picker": "/tools/color-picker",
  "/tools/password/password-generator": "/tools/password-generator",
  "/tools/image/image-compressor": "/tools/image-compress",
  "/tools/color/rgb-to-hex": "/tools/rgb-to-hex",
  "/tools/seo/meta-tag-generator": "/tools/meta-tag-generator",
  "/tools/image-compressor": "/tools/image-compress",
};

export function middleware(request: NextRequest) {
  const hostname = (request.headers.get("host") ?? "").split(":")[0];

  if (hostname === `www.${CANONICAL_HOST}`) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  // Trailing slashes are handled here (skipTrailingSlashRedirect in
  // next.config.ts) so a moved URL gets one 301, not a 308 followed by a 301.
  const { pathname, search } = request.nextUrl;
  const bare = pathname.replace(/\/+$/, "") || "/";
  if (MOVED[bare]) return NextResponse.redirect(`https://${CANONICAL_HOST}${MOVED[bare]}${search}`, 301);
  if (bare !== pathname) return NextResponse.redirect(new URL(`${bare}${search}`, request.url), 308);

  if (request.nextUrl.pathname === "/" && wantsMarkdown(request.headers.get("accept"))) {
    return new NextResponse(homepageMarkdown(), {
      headers: { "Content-Type": "text/markdown; charset=utf-8" },
    });
  }

  return NextResponse.next();
}

// Excludes /api — webhook providers (Stripe, etc.) call fixed URLs and
// generally don't follow redirects, so those routes must respond directly
// regardless of which host they were hit on.
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
