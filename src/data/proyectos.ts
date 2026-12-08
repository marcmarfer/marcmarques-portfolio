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
      "Sistema de gestión de un taller mecánico, en uso diario. La página de inicio reúne la caja, las horas y los coches dentro, con fichaje por QR y cronómetro por reparación. Incluye estadísticas, un chatbot con IA que responde con tablas y gráficos, y la gestión de clientes, vehículos y órdenes de reparación.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Call center en el navegador, con teléfono, WhatsApp, SMS y correo. Durante la llamada la IA transcribe y clasifica la conversación, y al colgar audita la calidad regla por regla. Las campañas, con su guion y sus normas, se generan con IA a partir de un argumentario.",
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Lanza tandas de llamadas hechas por un agente de voz con IA a partir de un Excel de teléfonos. Se siguen en directo y de cada llamada quedan la grabación, la transcripción y un resumen. Sus bots también toman recados de las llamadas que les desvía el call center.",
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Consola central de la telefonía de la empresa para todas sus aplicaciones. Cubre la compra y asignación de números, las plantillas de WhatsApp con Meta, el coste de cada llamada y mensaje, y un editor visual que define el recorrido de las llamadas.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "App para planificar viajes en grupo sobre un mapa compartido. Cada persona propone ideas, desde un sitio hasta un vídeo de TikTok, y el grupo las vota y las comenta. El viaje se organiza en etapas unidas por la ruta, y la app sugiere qué ideas encajan en cada una.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App de gimnasio pensada para ser clara, cómoda y completa al apuntar en mitad del entreno. Rutinas semanales o en rotación, series con un toque, técnica, material y esfuerzo por serie, y sugerencia de peso. Guarda récords y progreso, y funciona sin conexión.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
