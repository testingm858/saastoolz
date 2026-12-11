import { searchTools } from "@/lib/toolSearch";
import { BASE_URL } from "@/lib/site";
import {
  MCP_CAPABILITIES,
  MCP_DESCRIPTION,
  MCP_PROTOCOL_VERSIONS,
  MCP_SERVER_INFO,
  MCP_TOOLS,
} from "@/lib/mcp";

// Remote MCP server over Streamable HTTP. Stateless: no sessions, no SSE
// stream, no auth — every POST is answered with a single JSON response. It
// only reads the public tool catalog.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version",
};

type RpcId = string | number | null;

const reply = (id: RpcId, result: unknown) =>
  Response.json({ jsonrpc: "2.0", id, result }, { headers: CORS });

const fail = (id: RpcId, code: number, message: string, status = 200) =>
  Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: CORS });

export async function POST(req: Request) {
  let message;
  try {
    message = await req.json();
  } catch {
    return fail(null, -32700, "Parse error", 400);
  }
  if (!message || typeof message !== "object" || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return fail(null, -32600, "Invalid request", 400);
  }

  const { id, method, params } = message;

  // Notifications carry no id and get no response body.
  if (id === undefined) return new Response(null, { status: 202, headers: CORS });

  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      return reply(id, {
        protocolVersion: MCP_PROTOCOL_VERSIONS.includes(requested) ? requested : MCP_PROTOCOL_VERSIONS[0],
        capabilities: MCP_CAPABILITIES,
        serverInfo: MCP_SERVER_INFO,
        instructions: MCP_DESCRIPTION,
      });
    }
    case "ping":
      return reply(id, {});
    case "tools/list":
      return reply(id, { tools: MCP_TOOLS });
    case "tools/call": {
      if (params?.name !== "search_tools") return fail(id, -32602, "Unknown tool");
      const query = params.arguments?.query;
      if (typeof query !== "string") {
        return reply(id, { content: [{ type: "text", text: "'query' must be a string." }], isError: true });
      }
      const { results, totalMatches } = searchTools(query);
      const payload = {
        results: results.map((r) => ({ ...r, url: `${BASE_URL}${r.url}` })),
        totalMatches,
      };
      return reply(id, {
        content: [{ type: "text", text: JSON.stringify(payload) }],
        structuredContent: payload,
      });
    }
    default:
      return fail(id, -32601, "Method not found");
  }
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}
