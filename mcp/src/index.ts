import { createMcpHandler } from "agents/mcp";
import { createFreeServer } from "./free-server.js";

interface Env { REGISTRY_URL?: string }

const LANDING = `Kompz MCP server

Free animated components for React and Next.js, by Mazhar Ansari.
Connect your MCP client (Streamable HTTP) to /mcp on this host.
Tools: list_components, search_components, get_component, get_component_docs,
       get_install_command, get_setup, list_native_components, get_native_component
Docs: https://kompz.pages.dev
`;

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") {
      if (request.method === "GET") {
        return new Response("Use Streamable HTTP POST requests at /mcp.", {
          status: 405,
          headers: { allow: "POST, DELETE, OPTIONS", "access-control-allow-origin": "*" },
        });
      }
      return createMcpHandler(createFreeServer(env), {
        route: "/mcp",
        enableJsonResponse: true,
      })(request, env, ctx);
    }
    return new Response(LANDING, { headers: { "content-type": "text/plain" } });
  },
};
