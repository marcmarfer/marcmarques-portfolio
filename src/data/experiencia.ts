export interface Puesto {
  /** Año o periodo */
  periodo: string;
  puesto: string;
  empresa: string;
  descripcion: string;
}

export const experiencia: Puesto[] = [
  {
    periodo: "2026 – hoy",
    puesto: "Ingeniero de software full‑stack",
    empresa: "OLR Software",
    descripcion:
      "Plataforma de telefonía, CRM e IA en producción. Desarrollador principal del escritorio de call center con teléfono en el navegador, de una API de más de 300 endpoints que comparten varias aplicaciones, de la consola de líneas telefónicas y de la app móvil de telefonía. Agentes de voz y análisis de llamadas con IA.",
  },
  {
    periodo: "2024 – 2025",
    puesto: "Cofundador y desarrollador full‑stack",
    empresa: "Otio",
    descripcion:
      "Plataforma de venta de entradas para catas y experiencias, construida desde cero: usuarios, actividades, pagos y compra completa. Laravel, Vue e Inertia.",
  },
  {
    periodo: "2023 – 2024",
    puesto: "Desarrollador web",
    empresa: "DigaliX",
    descripcion:
      "Backoffice de una experiencia interactiva del Casino de Barcelona y herramientas internas para actividades con simuladores.",
  },
];
