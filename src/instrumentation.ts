// Hostinger stops the app after 300 seconds without a request, so the next
// visitor waits for a cold start. A request to our own public URL every four
// minutes keeps it running.
export function register() {
  // Only on the Node server, and only when serving the real site.
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PUBLIC_URL?.includes("saastoolz.com") !== true) return;

  // The URL must reach Node: the web server answers cacheable files such as
  // /llms.txt itself, which does not count as a request to the app.
  let reported = false;
  setInterval(() => {
    fetch("https://saastoolz.com/api/auth/session", {
      headers: { "user-agent": "saastoolz-keep-warm" },
      signal: AbortSignal.timeout(20_000),
    })
      .then((res) => {
        if (!reported) console.log("keep-warm request answered:", res.status);
        reported = true;
      })
      .catch((err) => console.warn("keep-warm request failed:", String(err)));
  }, 4 * 60_000).unref();
}
