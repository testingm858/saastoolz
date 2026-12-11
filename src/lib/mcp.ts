import { BASE_URL } from "@/lib/site";

// Facts shared by the MCP server (/api/mcp) and its Server Card
// (/.well-known/mcp/server-card.json), so the card can't drift from what the
// server actually does.
export const MCP_ENDPOINT = `${BASE_URL}/api/mcp`;

export const MCP_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18"];

export const MCP_SERVER_INFO = { name: "saastoolz", title: "SaaSToolz", version: "1.0.0" };

export const MCP_DESCRIPTION =
  "Search the SaaSToolz catalog of free online PDF, image, audio, text, developer and calculator tools. Returns links to the tools; it does not run them.";

export const MCP_CAPABILITIES = { tools: {} };

export const MCP_TOOLS = [
  {
    name: "search_tools",
    title: "Search SaaSToolz tools",
    description:
      "Find free SaaSToolz tools by name, description or tag. Returns up to 20 matches with their page URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keyword such as 'merge pdf' or 'bmi'. Empty lists tools." },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true },
  },
];
