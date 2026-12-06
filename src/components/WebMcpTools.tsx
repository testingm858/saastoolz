"use client";

import { useEffect } from "react";

// WebMCP (https://github.com/webmachinelearning/webmcp) — an experimental,
// flag-gated Chrome API (as of writing) letting a page register tools an
// in-browser AI agent can call directly, instead of the agent screen-scraping
// the DOM. No browser ships it unflagged yet, so this is a no-op everywhere
// except an agent-enabled browser that opts in — hence the feature-detect
// and the try/catch (the API is explicitly "under active discussion and
// subject to change").
//
// One real, working tool: search the actual tool catalog via the same
// endpoint /tools' own search box would hit (src/app/api/tools/search) —
// not a stub. Google/Bing-reachable HTML already serves non-agent visitors;
// this is purely an additional surface for agents that support it.
export default function WebMcpTools() {
  useEffect(() => {
    const modelContext = (navigator as unknown as { modelContext?: ModelContextLike }).modelContext
      ?? (document as unknown as { modelContext?: ModelContextLike }).modelContext;
    if (!modelContext || typeof modelContext.registerTool !== "function") return;

    const controller = new AbortController();
    try {
      modelContext.registerTool({
        name: "search_tools",
        description: "Search SaaSToolz's catalog of free online tools (PDF, image, audio, developer, SEO, writing, calculators) by keyword and get back matching tool names, descriptions and URLs.",
        inputSchema: {
          type: "object",
          properties: {
            query: { type: "string", description: "Keyword to search for, e.g. 'merge pdf', 'bmi', 'json'." },
          },
          required: ["query"],
        },
        signal: controller.signal,
        execute: async (args: Record<string, unknown>) => {
          const query = typeof args.query === "string" ? args.query : "";
          const res = await fetch(`/api/tools/search?q=${encodeURIComponent(query)}`);
          if (!res.ok) throw new Error(`search failed: ${res.status}`);
          return res.json();
        },
      });
    } catch {
      // Experimental API, shape may differ by browser version — never let
      // this break the page for visitors without it.
    }

    return () => controller.abort();
  }, []);

  return null;
}

interface ModelContextLike {
  registerTool: (tool: {
    name: string;
    description: string;
    inputSchema: unknown;
    execute: (args: Record<string, unknown>) => Promise<unknown>;
    signal?: AbortSignal;
  }) => unknown;
}
