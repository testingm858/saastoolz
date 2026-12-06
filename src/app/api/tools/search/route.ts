import { NextResponse } from "next/server";
import { FREE_TOOLS } from "@/lib/tools";

// Server-side search over the same catalog /tools itself filters client-side
// (see ToolsListClient.tsx) — exposed as JSON so the WebMCP "search_tools"
// tool (src/components/WebMcpTools.tsx) doesn't need to ship the whole
// FREE_TOOLS catalog (names, descriptions, tags, icons) into every page's
// client bundle just to search it.
export function GET(req: Request) {
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().toLowerCase();

  const matches = q
    ? FREE_TOOLS.filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.tags?.some((t) => t.toLowerCase().includes(q))
      )
    : FREE_TOOLS;

  return NextResponse.json({
    results: matches.slice(0, 20).map((t) => ({
      name: t.name,
      description: t.description,
      category: t.category,
      url: `/tools/${t.id}`,
    })),
    totalMatches: matches.length,
  });
}
