
export interface Vacante {
    id: string;
    titulo: string;
    estado: 'Cerrada o cancelada' | 'Activa' | 'Cubierta' | 'Base general' | 'Confidencial';
    fecha_creacion: string;
    fecha_publicacion: string;
    modalidad: string;
    descripcion: string;
    ubicacion: string;
    url: string;
}

interface ListarVacantesResponse {
    vacantes: Vacante[];
    next_cursor: string | null;
}

export interface ListarVacantesResult {
    vacantes: Vacante[];
    next_cursor: string | null;
}

interface ApiErrorResponse {
    error: string;
}

class ApiClient {
    private baseUrl: string;
    private apiKey: string;

    constructor() {
        const baseUrl = process.env.API_BASE_URL;
        const apiKey = process.env.API_KEY;

        if (!baseUrl) {
            throw new Error("Variable de entorno API_BASE_URL no configurada");
        }

        if (!apiKey) {
            throw new Error("Variable de entorno API_KEY no configurada");
        }

        this.baseUrl = baseUrl.replace(/\/$/, "");
        this.apiKey = apiKey;
    }

    async getVacancyList(filters: { estado?: 'abierta' | 'pausada' | 'cerrada'; desde?: string; cursor?: string }): Promise<ListarVacantesResult> {
        const params = new URLSearchParams();
        if (filters.estado) params.set("status", filters.estado);
        if (filters.desde) params.set("fromDate", filters.desde);
        if (filters.cursor) params.set("cursor", filters.cursor);

        const query = params.toString();
        const path = `/agent-api/v0/vacancy${ query ? `?${query}` : "" }`;
        const response = await this.request<ListarVacantesResponse>(path);

        return {
            vacantes: response.vacantes,
            next_cursor: response.next_cursor,
        };
    }

    private async request<T>(path: string): Promise<T> {
        const url = `${this.baseUrl}${path}`;

        const response = await fetch(url, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${this.apiKey}`,
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            // Intentamos extraer el mensaje semántico que devuelve nuestra API
            let mensaje = `Error HTTP ${response.status}`;
            try {
                const body = (await response.json()) as ApiErrorResponse;
                if (body.error) {
                    mensaje = body.error;
                }
            } catch {
                // Si no podemos parsear, dejamos el mensaje genérico
            }

            const error = new Error(mensaje);
            // Adjuntamos el status para que los callers puedan distinguir 404 de 400, etc.
            (error as any).status = response.status;
            throw error;
        }

        return (await response.json()) as T;
    }

    async getVacancy(id: string): Promise<Vacante | null> {
        try {
            return await this.request<Vacante>(`/agent-api/v0/vacancy/${id}`)
        } catch (error: any) {
            // 404 lo convertimos a null para que las tools lo manejen como "no existe"
            if (error.status === 404) {
                return null;
            }
            throw error;
        }
    }
}

let instance: ApiClient | null = null;

// Singleton: una sola instancia para todo el server
export function getApiClient(): ApiClient {
    if (!instance) {
        instance = new ApiClient();
    }
    return instance;
}