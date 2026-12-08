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
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Escritorio del agente con teléfono en el navegador, colas de leads, campañas e informes. Durante la llamada, transcripción en directo e IA que sugiere el resultado; después, auditoría de calidad. Hice casi todo el front y el backend de telefonía: enrutado por horarios, desbordamiento, grupos y buzón de voz.",
    tags: ["React", "TypeScript", "Node.js", "WebRTC"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, hecho entero por mí y en producción. Lanza tandas de llamadas con un agente de voz de IA: importa los números desde CSV o Excel, las programa y las sigue en vivo con grabación y transcripción. Los bots también atienden las llamadas perdidas y toman el recado.",
    tags: ["React", "TypeScript", "Supabase", "IA de voz"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Consola para comprar y configurar líneas, conexiones SIP, operadores y plantillas de WhatsApp, con costes y facturación. Incluye un editor visual de flujos de llamada con deshacer y grabación de audio en el navegador.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "De la lluvia de ideas al plan del viaje, todo en un mapa. Cada idea crece como una planta según los votos del grupo, con etapas, fotos, invitaciones y un globo en 3D. En tres idiomas.",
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
];
