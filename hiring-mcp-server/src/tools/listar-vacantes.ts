import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {getApiClient} from "../api-client.js";

export function registerListarVacantes(server: McpServer) {
    server.registerTool(
        "listar_vacantes",
        {
            title: "Listar vacantes",
            description:
                "Devuelve un resumen paginado de las vacantes publicadas por el reclutador autenticado. " +
                "Cada vacante incluye su ID, título, estado, fecha de publicación, ubicación, y modalidad de trabajo." +
                "PAGINACIÓN: la respuesta puede incluir un cursor al final si hay más resultados disponibles. " +
                "Para obtener la siguiente página, llamá a esta tool de nuevo pasando ese cursor en el parámetro " +
                "`cursor`, manteniendo los mismos filtros. Si la respuesta no incluye cursor, no hay más resultados.\n\n" +
                "Usar cuando:\n" +
                "- El usuario pregunta qué vacantes tiene activas o publicadas.\n" +
                "- El usuario quiere un resumen general del estado de su reclutamiento.\n" +
                "- El usuario busca una vacante específica por título y necesita su ID para usarlo en otras tools.\n" +
                "- El usuario consulta métricas agregadas (en este caso puede ser necesario paginar hasta el final).\n\n" +
                "No usar para obtener el detalle completo de una vacante: usar `obtener_vacante` con el ID.",
            inputSchema: {
                estado: z
                    .enum(["abierta", "pausada", "cerrada"])
                    .optional()
                    .describe(
                        "Filtra por estado de la vacante. Si se omite, devuelve todas las vacantes sin filtrar por estado."
                    ),
                desde: z
                    .string()
                    .optional()
                    .describe(
                        "Fecha ISO 8601 (formato YYYY-MM-DD). Devuelve solo vacantes publicadas desde esa fecha inclusive."
                    ),
                cursor: z
                    .string()
                    .optional()
                    .describe(
                        "Cursor opaco para obtener la siguiente página de resultados. " +
                        "Se obtiene de la respuesta de una llamada previa a esta misma tool. " +
                        "Si se pasa cursor, los filtros estado y desde deben coincidir con los de la llamada original."
                    ),
            },
        },
        async ({ estado, desde, cursor }) => {
            const { vacantes, next_cursor } = await getApiClient().getVacancyList({ estado, desde, cursor });

            if (vacantes.length === 0) {
                return {
                    content: [
                        {
                            type: "text",
                            text: "No se encontraron vacantes con los filtros especificados.",
                        },
                    ],
                };
            }

            const lineas = vacantes.map((v) => {
                return (
                    `• [${v.id}] "${v.titulo}" — ${v.estado}\n` +
                    `  Publicada: ${v.fecha_publicacion} | ${v.ubicacion} (${v.modalidad})\n` +
                    `  Modalidad: ${v.modalidad}\n` +
                    `  Ubicación: ${v.ubicacion}\n`
                );
            });

            // Indicación de paginación al final, clara para el LLM
            const sufijo_paginacion = next_cursor
                ? `\n\n📄 Hay más resultados. Para obtenerlos, llamá a listar_vacantes con cursor="${next_cursor}" y los mismos filtros.`
                : `\n\n(Fin de los resultados.)`;

            const texto =
                `Encontradas ${vacantes.length} vacante(s) en esta página:\n\n` +
                lineas.join("\n\n") +
                sufijo_paginacion;

            return {
                content: [{ type: "text", text: texto }],
            };
        }
    );
}
