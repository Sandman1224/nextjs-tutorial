#!/usr/bin/env node
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerListarVacantes } from "./tools/listar-vacantes.js";
import { registerObtenerVacante } from "./tools/obtener-vacante.js";

// Resolvemos la ruta del .env relativa al archivo compilado (dist/server.js)
// para que funcione sin importar el cwd desde donde el host MCP arranque el proceso.
const __dirname = dirname(fileURLToPath(import.meta.url));
// quiet: true es obligatorio en MCP — stdout está reservado para JSON-RPC.
// Sin esto, dotenv v17 escribe a stdout y corrompe el protocolo.
dotenv.config({ path: join(__dirname, "../.env"), quiet: true });

async function main() {
    const server = new McpServer({
        name: "recruiting-mcp",
        version: "0.1.0",
    });

    registerListarVacantes(server);
    registerObtenerVacante(server);

    const transport = new StdioServerTransport();
    await server.connect(transport);

    // Importante: en stdio, stdout está reservado para el protocolo MCP.
    // Usamos console.error porque va a stderr y no rompe la comunicación.
    console.error("[recruiting-mcp] Server iniciado");
}

main().catch((error) => {
    console.error("[recruiting-mcp] Error fatal:", error);
    process.exit(1);
});