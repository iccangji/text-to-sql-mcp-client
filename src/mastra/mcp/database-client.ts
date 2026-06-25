import { MCPClient } from "@mastra/mcp";

export const databaseMCPClient = new MCPClient({
  id: "database-client",
  servers: {
    database: {
      command: "npx",
      args: ["mcp-remote", process.env.MCP_SERVER_URL || "http://localhost:3000/mcp"],
    },
  },
});
