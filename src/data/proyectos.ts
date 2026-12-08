export interface Proyecto {
  titulo: string;
  descripcion: string;
  puntos?: string[];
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
      "Un taller mecánico real lo usa cada día para llevar todo el negocio, desde que entra un coche hasta que se cobra.",
    puntos: [
      "Página de inicio con el taller de un vistazo: caja, horas trabajadas, productividad y coches dentro, cada dato con su gráfica, y quién está fichado en ese momento.",
      "Avisos de lo urgente: coches listos sin recoger, trabajos que se pasan de horas, reparaciones paradas.",
      "Toda la gestión conectada: clientes, vehículos, órdenes de reparación, albaranes con su margen y caja.",
      "Estadísticas con gráficas de caja, reparaciones, clientes, equipo y recambios, comparadas con el periodo anterior.",
      "Fichaje con QR desde el móvil y cronómetro por coche: se sabe lo que cuesta de verdad cada trabajo.",
      "Asistente con IA que responde preguntas sobre el negocio con gráficas y tablas, y lee los tickets de gasto desde una foto.",
    ],
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Un call center completo en el navegador, con IA que ayuda al agente en cada llamada.",
    puntos: [
      "Flujos de llamada que se dibujan arrastrando cajas: horarios, festivos, grupos, buzón y desvío a un bot.",
      "En la llamada, transcripción en directo, el ánimo del cliente y la IA rellenando la ficha.",
      "Auditoría de calidad con IA: puntúa cada llamada según las reglas de la campaña y cita la frase que lo justifica.",
      "Campañas con guion, encuestas y reparto de llamadas creados con IA, y un bot de voz que trabaja como un operador más.",
      "Gestión de operadores y WhatsApp integrado, con bandeja compartida y plantillas.",
    ],
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Le das una lista de teléfonos y un agente de voz con IA hace las llamadas por ti.",
    puntos: [
      "Números desde un Excel; voz, horario, llamadas a la vez y reintentos a elegir.",
      "Seguimiento en directo, con grabación, transcripción y resumen de cada llamada.",
      "Bots que atienden las llamadas perdidas y toman el recado.",
    ],
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Toda la telefonía de la empresa en un solo sitio: líneas, WhatsApp y costes.",
    puntos: [
      "Compra de números de cualquier provincia, con la documentación de la empresa enviada sola.",
      "Editor visual de lo que pasa cuando alguien llama, con mensajes grabados o creados a partir de texto.",
      "Coste de cada llamada y cada WhatsApp, con recarga automática del saldo.",
      "Plantillas de WhatsApp y reparto de líneas entre las aplicaciones de la empresa.",
    ],
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "De la lluvia de ideas al plan del viaje, todo en un mapa compartido con tu grupo.",
    puntos: [
      "Cada idea crece como una planta con los votos del grupo; la favorita se enciende.",
      "Vídeos de TikTok o Instagram como ideas, y fotos que se colocan solas en el mapa.",
      "Sugiere qué ideas van en cada etapa por cercanía, y los cambios se ven al momento.",
      "Globo en 3D con la ruta, en español, portugués e inglés.",
    ],
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App de gimnasio para planificar rutinas, apuntar series y ver tu progreso.",
    puntos: [
      "Funciona sin cobertura y lo sincroniza todo al volver la conexión.",
      "Te dice cuándo subir el peso según tus últimas series.",
      "Apuntar una serie es un toque, con descanso cronometrado y deshacer.",
      "Progreso con récords, fuerza máxima estimada y series por grupo muscular.",
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
