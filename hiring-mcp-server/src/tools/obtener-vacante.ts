import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getApiClient } from "../api-client.js";

export function registerObtenerVacante(server: McpServer) {
    server.registerTool(
        "obtener_vacante",
        {
            title: "Obtener detalle de vacante",
            description:
                "Devuelve el detalle completo de una vacante específica, incluyendo descripción, " +
                "requisitos, ubicación, modalidad, fecha de publicación, estado actual y url." +
                "Usar cuando:\n" +
                "- El usuario menciona una vacante específica por nombre o ID y quiere más detalles.\n" +
                "- El usuario pregunta por los requisitos o descripción de una posición.\n" +
                "- Necesitás contexto profundo de una vacante para responder otras preguntas.\n\n" +
                "Si no conocés el ID de la vacante, primero usá `listar_vacantes` para encontrarlo.",
            inputSchema: {
                vacante_id: z
                    .string()
                    .describe(
                        "ID único de la vacante (formato: 'vac_xxxx'). Se obtiene de la tool `listar_vacantes`."
                    ),
            },
        },
        async ({ vacante_id }) => {
            try {
                const vacante = await getApiClient().getVacancy(vacante_id);

                if (!vacante) {
                    return {
                        content: [
                            {
                                type: "text",
                                text:
                                    `No se encontró ninguna vacante con ID "${vacante_id}". ` +
                                    `Verificá el ID o usá la tool \`listar_vacantes\` para ver los IDs disponibles.`,
                            },
                        ],
                        isError: true,
                    };
                }

                const texto =
                    `Vacante: ${vacante.titulo}\n` +
                    `ID: ${vacante.id}\n` +
                    `Estado: ${vacante.estado}\n` +
                    `Creada: ${vacante.fecha_creacion}\n` +
                    `Descripción: ${vacante.descripcion}\n` +
                    `Localidad: ${vacante.ubicacion}\n` +
                    `URL: ${vacante.url}\n`;

                return {
                    content: [{ type: "text", text: texto }],
                };
            } catch (error: any) {
                return {
                    content: [
                        {
                            type: "text",
                            text: `Error al consultar la vacante: ${error.message}`,
                        },
                    ],
                    isError: true,
                };
            }
        }
    );
}