export interface Vacante {
    id: string;
    titulo: string;
    estado: "abierta" | "pausada" | "cerrada";
    fecha_publicacion: string;
    ubicacion: string;
    modalidad: "remoto" | "hibrido" | "presencial";
    postulantes_totales: number;
    postulantes_por_etapa: {
        nuevo: number;
        revision: number;
        entrevista_tecnica: number;
        entrevista_final: number;
        oferta: number;
    };
    descripcion?: string;
    requisitos?: string[];
}

export const MOCK_VACANTES: Vacante[] = [
    {
        id: "vac_8h2k",
        titulo: "Backend Engineer Senior",
        estado: "abierta",
        fecha_publicacion: "2026-04-12",
        ubicacion: "Buenos Aires, Argentina",
        modalidad: "hibrido",
        postulantes_totales: 47,
        postulantes_por_etapa: {
            nuevo: 12,
            revision: 18,
            entrevista_tecnica: 9,
            entrevista_final: 6,
            oferta: 2,
        },
        descripcion:
            "Buscamos un Backend Engineer Senior para liderar el diseño de servicios distribuidos en nuestra plataforma de pagos. Trabajarás con Node.js, PostgreSQL y AWS.",
        requisitos: [
            "5+ años de experiencia con Node.js o similar",
            "Experiencia con bases de datos relacionales",
            "Conocimientos sólidos de arquitectura de microservicios",
            "Inglés intermedio o superior",
        ],
    },
    {
        id: "vac_3p9m",
        titulo: "Product Designer",
        estado: "abierta",
        fecha_publicacion: "2026-04-28",
        ubicacion: "Remoto",
        modalidad: "remoto",
        postulantes_totales: 89,
        postulantes_por_etapa: {
            nuevo: 34,
            revision: 28,
            entrevista_tecnica: 15,
            entrevista_final: 8,
            oferta: 4,
        },
        descripcion:
            "Product Designer para liderar el rediseño de nuestra plataforma de e-commerce. Foco en research, sistemas de diseño y prototipado.",
        requisitos: [
            "Portfolio sólido con casos de producto digital",
            "Experiencia con Figma y sistemas de diseño",
            "Capacidad de investigación de usuarios",
        ],
    },
    {
        id: "vac_5q7t",
        titulo: "Data Analyst",
        estado: "pausada",
        fecha_publicacion: "2026-03-15",
        ubicacion: "Córdoba, Argentina",
        modalidad: "presencial",
        postulantes_totales: 23,
        postulantes_por_etapa: {
            nuevo: 5,
            revision: 8,
            entrevista_tecnica: 6,
            entrevista_final: 3,
            oferta: 1,
        },
        descripcion:
            "Data Analyst para el equipo de Business Intelligence. Análisis de comportamiento de usuarios y construcción de dashboards.",
        requisitos: [
            "SQL avanzado",
            "Experiencia con herramientas de BI (Looker, Tableau)",
            "Python o R para análisis estadístico",
        ],
    },
    {
        id: "vac_2w4r",
        titulo: "DevOps Engineer",
        estado: "cerrada",
        fecha_publicacion: "2026-02-01",
        ubicacion: "Remoto",
        modalidad: "remoto",
        postulantes_totales: 56,
        postulantes_por_etapa: {
            nuevo: 0,
            revision: 0,
            entrevista_tecnica: 0,
            entrevista_final: 0,
            oferta: 1,
        },
        descripcion:
            "Posición cerrada. Vacante de DevOps Engineer para gestión de infraestructura en AWS y Kubernetes.",
        requisitos: [
            "Experiencia con Kubernetes y Docker",
            "Terraform o herramientas IaC similares",
            "AWS o GCP",
        ],
    },
];

export function getVacantes(filtros: {
    estado?: "abierta" | "pausada" | "cerrada";
    desde?: string;
}): Vacante[] {
    let resultado = MOCK_VACANTES;

    if (filtros.estado) {
        resultado = resultado.filter((v) => v.estado === filtros.estado);
    }
    if (filtros.desde) {
        resultado = resultado.filter((v) => v.fecha_publicacion >= filtros.desde!);
    }
    return resultado;
}

export function getVacanteById(id: string): Vacante | null {
    return MOCK_VACANTES.find((v) => v.id === id) ?? null;
}