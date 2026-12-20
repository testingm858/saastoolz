import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js sends "X-Powered-By: Next.js" on every response by default —
  // pure info leakage about the stack, no functional purpose.
  poweredByHeader: false,
  // src/middleware.ts strips trailing slashes itself.
  skipTrailingSlashRedirect: true,
  // sharp and @napi-rs/canvas ship native .node binaries, and ffmpeg-static
  // ships a standalone .exe/binary — all three need Node to resolve their
  // real on-disk path at runtime. Left to the bundler, it either rewrites
  // that path to a bogus "\ROOT\..." placeholder (ffmpeg-static) or can't
  // locate the native binding at all (sharp, @napi-rs/canvas). tesseract.js
  // hits the same "\ROOT\..." placeholder bug — it spawns a real Node
  // worker_threads Worker from a computed on-disk path
  // (node_modules/tesseract.js/src/worker-script/node/index.js) that
  // Turbopack's tracer mangles the same way it mangled ffmpeg-static's path.
  // jszip's "nanoid" dependency ships a "./non-secure" subpath export —
  // Turbopack's output-file tracer drops that file from the standalone
  // bundle (same tracing gap as the native-binary packages below), so any
  // route reachable through jszip crashed at runtime with "Cannot find
  // module '.../nanoid/non-secure/index.js'" (seen live on /blog, repeatedly,
  // in the Hostinger runtime logs). Marking it external makes Next require it
  // from the real node_modules instead of bundling it — but the tracer still
  // has to be told to physically copy the package into the standalone
  // output, which serverExternalPackages alone does not do (confirmed live:
  // the error moved from "bundling" to "Cannot find module" at the exact
  // same path, under the same external-require machinery). outputFileTracingIncludes
  // force-includes the whole package for every route.
  serverExternalPackages: ["sharp", "ffmpeg-static", "@napi-rs/canvas", "tesseract.js", "tesseract.js-core", "jszip", "nanoid"],
  outputFileTracingIncludes: {
    "/**": ["./node_modules/nanoid/**"],
  },
  // Hostinger's build host kills the child process Turbopack spawns to run
  // PostCSS ("node process exited before we could connect to it"), failing every
  // build. Worker threads avoid spawning a process.
  // Hostinger's build host reports a high CPU count (Next.js tried to spawn
  // 50 static-generation workers) but enforces a much lower OS thread limit
  // for the build container — spawning that many aborted with "OS can't
  // spawn worker thread: Resource temporarily unavailable". Capping worker
  // count directly sidesteps the mismatch between detected CPUs and the
  // container's real ceiling.
  experimental: { turbopackPluginRuntimeStrategy: "workerThreads", cpus: 2 },
  // Next.js only auto-adds long-lived caching to /_next/static — genuinely
  // static files under /public (the logo, blog cover art, uploaded images)
  // were served with no Cache-Control at all. Filenames here either never
  // change (brand assets) or are content-addressed with a timestamp
  // (uploads, see src/lib/blog-images.ts), so a year-long immutable cache is
  // safe; a changed cover image gets a new filename, not a mutated old one.
  // NOTE: on the production Hostinger host, LiteSpeed serves files that
  // physically exist in public_html directly and never reaches the Next.js
  // server for them — so this config has no effect there; public/.htaccess
  // is what actually sets the header in production. This still applies for
  // `next start` setups (and local verification) where Next.js itself
  // serves /public.
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    // Every one of these page routes is `dynamic = "force-dynamic"` (per-page
    // view/like counters), which makes Next.js emit `private, no-cache,
    // no-store, max-age=0, must-revalidate` by default — correct for /admin,
    // /dashboard, /api/*, /auth/* (session- or mutation-bound, and already
    // disallowed in robots.txt), but wrong for pages that are the same HTML
    // for every visitor. A short public max-age plus a long
    // stale-while-revalidate window means a visitor's browser (and any CDN)
    // can reuse the response for an hour without hitting the Node process,
    // while still re-fetching in the background within a day — the view/like
    // counters go stale for at most an hour, which is an acceptable trade for
    // not re-rendering the full page on every single request.
    const pageCache = [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }];
    return [
      { source: "/uploads/:path*", headers: immutable },
      { source: "/auth/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
      // Scoped to the extension, not the whole /blog/ prefix — that prefix
      // is also the live blog post route (/blog/[slug]), which must stay
      // uncached.
      { source: "/blog/:path(.*\\.(?:jpg|jpeg|png|webp|gif))", headers: immutable },
      { source: "/logo.jpeg", headers: immutable },
      { source: "/", headers: pageCache },
      { source: "/tools", headers: pageCache },
      { source: "/tools/:toolId", headers: pageCache },
      { source: "/category/:category", headers: pageCache },
      { source: "/blog", headers: pageCache },
      { source: "/blog/:slug((?!.*\\.(?:jpg|jpeg|png|webp|gif)$).*)", headers: pageCache },
      { source: "/about", headers: pageCache },
      { source: "/changelog", headers: pageCache },
      { source: "/api-docs", headers: pageCache },
      { source: "/pricing", headers: pageCache },
      { source: "/privacy", headers: pageCache },
      { source: "/terms", headers: pageCache },
      // HSTS — force HTTPS on repeat visits. `preload` is left off: that
      // requires submitting the domain to the browser preload list, a
      // one-way decision the owner should make deliberately, not as a side
      // effect of a perf fix.
      { source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }] },
    ];
  },
};

export default nextConfig;
