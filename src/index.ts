
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { McpAgent } from "agents/mcp";
import { z } from "zod";

export class PersonaAI extends McpAgent {
  server = new McpServer({
    name: "Persona AI",
    version: "1.0.0",
  });

  async init() {
    this.server.tool(
      "get_persona_status",
      "Get Persona AI server status",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: "Persona AI is online and ready.",
          },
        ],
      })
    );

    this.server.tool(
      "create_note",
      "Create a personal note",
      {
        title: z.string(),
        content: z.string(),
      },
      async ({ title, content }) => ({
        content: [
          {
            type: "text",
            text: `Note created: ${title}\n${content}`,
          },
        ],
      })
    );
}
} 
export default PersonaAI.serve("/mcp");
