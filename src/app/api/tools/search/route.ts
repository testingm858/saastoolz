import { NextResponse } from "next/server";
import { searchTools } from "@/lib/toolSearch";

// JSON search endpoint so the WebMCP "search_tools" tool
// (src/components/WebMcpTools.tsx) doesn't need to ship the whole FREE_TOOLS
// catalog into every page's client bundle just to search it.
export function GET(req: Request) {
  return NextResponse.json(searchTools(new URL(req.url).searchParams.get("q") ?? ""));
}
