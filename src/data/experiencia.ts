export interface Puesto {
  /** Año o periodo */
  periodo: string;
  puesto: string;
  empresa: string;
  descripcion: string;
  /** Tecnologías separadas visualmente por · */
  tags?: string[];
}

export const experiencia: Puesto[] = [
  {
    periodo: "2026 – hoy",
    puesto: "Ingeniero de software full‑stack",
    empresa: "OLR Software",
    descripcion:
      "Desarrollo las aplicaciones de telefonía e IA de la empresa, del backend a la interfaz. Entre ellas, una plataforma de call center en el navegador con IA que transcribe y audita las llamadas, un sistema de llamadas automáticas con agentes de voz y la consola desde la que se administran las líneas, WhatsApp y los costes.",
    tags: ["React", "TypeScript", "Node.js", "Supabase", "WebRTC"],
  },
  {
    periodo: "2024 – 2025",
    puesto: "Cofundador y desarrollador full‑stack",
    empresa: "Otio",
    descripcion:
      "Plataforma de venta de entradas para experiencias de catas, construida desde cero: un catálogo en el que las empresas del sector podían publicar y gestionar sus propias experiencias y los clientes podían comprarlas. Nos reunimos con empresas del sector para validar la idea y llevamos la startup a eventos de emprendimiento como el CEBA y al Mobile World Congress.",
    tags: ["Laravel", "Vue", "Inertia"],
  },
  {
    periodo: "2023 – 2024",
    puesto: "Desarrollador web",
    empresa: "DigaliX Solutions",
    descripcion:
      "Herramientas internas, como los sistemas de control de actividades con simuladores, y el backoffice a medida de un juego interactivo del Casino de Barcelona, en el que seguí hasta su entrega.",
    tags: ["Angular", "Node.js", "MySQL"],
  },
];
