export interface Producto {
  titulo: string;
  descripcion: string;
}

export interface Puesto {
  /** Año o periodo */
  periodo: string;
  puesto: string;
  empresa: string;
  descripcion: string;
  /** Productos en los que se ha trabajado en ese puesto, resumidos. */
  productos?: Producto[];
  /** Tecnologías separadas visualmente por · */
  tags?: string[];
}

export const experiencia: Puesto[] = [
  {
    periodo: "2026 – hoy",
    puesto: "Ingeniero de software full‑stack",
    empresa: "OLR Software",
    descripcion:
      "Desarrollo los productos de telefonía e IA de la empresa, del backend a la interfaz, y la API que comparten.",
    productos: [
      {
        titulo: "Call center con IA en tiempo real",
        descripcion:
          "Plataforma de call center en el navegador para campañas de llamadas. La IA transcribe y clasifica cada llamada mientras ocurre y audita su calidad al terminar.",
      },
      {
        titulo: "Llamadas automáticas con agente de voz",
        descripcion:
          "Aplicación en producción para lanzar tandas de llamadas que hace un agente de voz con IA y revisar después el resultado, la grabación y el resumen de cada una.",
      },
      {
        titulo: "Consola de líneas telefónicas",
        descripcion:
          "Consola central para administrar la telefonía de todas las aplicaciones: números, líneas, recorrido de las llamadas, WhatsApp y costes.",
      },
    ],
    tags: ["React", "TypeScript", "Node.js", "Supabase", "WebRTC"],
  },
  {
    periodo: "2024 – 2025",
    puesto: "Cofundador y desarrollador full‑stack",
    empresa: "Otio",
    descripcion:
      "Plataforma de venta de entradas para experiencias de catas, construida desde cero: un catálogo en el que las empresas del sector publicaban sus propias experiencias y los clientes las compraban. Nos reunimos con empresas del sector para validar la idea y llevamos la startup a eventos de emprendimiento como el CEBA y al Mobile World Congress.",
    tags: ["Laravel", "Vue", "Inertia"],
  },
  {
    periodo: "2023 – 2024",
    puesto: "Desarrollador web",
    empresa: "DigaliX Solutions",
    descripcion:
      "Herramientas internas, como los sistemas de control de actividades con simuladores, y el backoffice a medida de un juego interactivo del Casino de Barcelona, en el que seguí hasta su entrega.",
    tags: ["TypeScript", "Node.js", "MySQL"],
  },
];
