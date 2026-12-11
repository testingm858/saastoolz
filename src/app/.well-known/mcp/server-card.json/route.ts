import { BASE_URL } from "@/lib/site";
import {
  MCP_CAPABILITIES,
  MCP_DESCRIPTION,
  MCP_ENDPOINT,
  MCP_PROTOCOL_VERSIONS,
  MCP_SERVER_INFO,
  MCP_TOOLS,
} from "@/lib/mcp";

// MCP Server Card (SEP-1649, still a draft) — lets an agent discover the
// remote server at /api/mcp without connecting first.
export const dynamic = "force-static";

export function GET() {
  return Response.json(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
      version: "1.0",
      protocolVersion: MCP_PROTOCOL_VERSIONS[0],
      name: MCP_SERVER_INFO.name,
      serverInfo: MCP_SERVER_INFO,
      description: MCP_DESCRIPTION,
      documentationUrl: `${BASE_URL}/llms.txt`,
      transport: { type: "streamable-http", endpoint: MCP_ENDPOINT },
      capabilities: MCP_CAPABILITIES,
      authentication: { required: false },
      tools: MCP_TOOLS,
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
