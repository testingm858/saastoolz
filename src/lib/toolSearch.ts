import { FREE_TOOLS } from "@/lib/tools";

// Server-side search over the same catalog /tools filters client-side (see
// ToolsListClient.tsx). Shared by /api/tools/search (the WebMCP tool) and
// /api/mcp (the remote MCP server) so both return the same results.
export function searchTools(query: string) {
  const q = query.trim().toLowerCase();

  const matches = q
    ? FREE_TOOLS.filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.tags?.some((t) => t.toLowerCase().includes(q))
      )
    : FREE_TOOLS;

  return {
    results: matches.slice(0, 20).map((t) => ({
      name: t.name,
      description: t.description,
      category: t.category,
      url: `/tools/${t.id}`,
    })),
    totalMatches: matches.length,
  };
}
