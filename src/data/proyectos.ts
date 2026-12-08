export interface Proyecto {
  titulo: string;
  descripcion: string;
  /** Tecnologías separadas visualmente por · */
  tags: string[];
  /** Año o periodo */
  periodo: string;
  /** Enlace (repo, caso de estudio, demo...). Vacío = fila sin enlace. */
  url?: string;
}

export const proyectos: Proyecto[] = [
  {
    periodo: "2024 – hoy",
    titulo: "NTC DMS",
    descripcion:
      "El sistema con el que un taller mecánico lleva su día a día: órdenes de reparación, caja, fichaje por QR, horas por coche, recambios y estadísticas. Incluye un asistente con IA que responde con tablas y gráficos sobre los datos del negocio y lee los tickets de gasto.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "De la lluvia de ideas al plan del viaje, todo en un mapa. Propuestas, votaciones, etapas e invitaciones en tiempo real, en tres idiomas.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App de gimnasio para planificar rutinas, apuntar series y ver tu progreso. Funciona sin cobertura y se sincroniza entre dispositivos.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
  {
    periodo: "2026",
    titulo: "Telefonía y agentes de voz con IA",
    descripcion:
      "Proyecto profesional: teléfono en el navegador y en el móvil, agentes de voz que llaman y pasan la llamada a una persona, y transcripción y auditoría de llamadas con IA.",
    tags: ["React", "Node.js", "TypeScript", "WebRTC"],
    url: "",
  },
];
