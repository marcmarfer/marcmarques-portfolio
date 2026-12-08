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
      "Sistema de gestión de un taller mecánico, en uso diario. Los mecánicos fichan con un QR desde el móvil y cronometran el tiempo de cada coche, y el panel lleva el control de la jornada, con horas trabajadas, horarios y correcciones, y de la caja, con sus cuentas y movimientos. La página de inicio resume el taller con gráficas de caja, horas, productividad y coches dentro, y avisa de lo urgente. Lleva un chatbot con IA que responde a cualquier pregunta sobre el taller con un mensaje, una tabla o un gráfico, y la IA también rellena los gastos a partir de la foto del ticket. Completan el panel las estadísticas comparadas con el periodo anterior y la gestión de clientes, vehículos, órdenes de reparación y albaranes de recambios con su margen.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Call center completo en el navegador. Los agentes atienden llamadas y WhatsApp desde la web, con una bandeja compartida. Los flujos de llamada se diseñan en un editor visual, con horarios, festivos, grupos, buzón y desvío a un bot. La IA transcribe cada llamada en directo, detecta el ánimo del cliente y rellena la ficha; después audita la calidad según las reglas de cada campaña y puntúa al agente. Incluye campañas con guiones y encuestas generados con IA y la gestión de operadores, grupos y vacaciones.",
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Lanza tandas de llamadas hechas por un agente de voz con IA. La lista de teléfonos se sube desde un Excel y se configuran la voz, el horario, las llamadas simultáneas y los reintentos. La tanda se sigue en directo y se puede pausar. Cada llamada guarda su grabación, su transcripción y un resumen hecho por la IA. Los bots también atienden las llamadas que nadie coge y toman el recado.",
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Panel de control de la telefonía de la empresa. Permite comprar números de cualquier provincia, configurar líneas y operadores y repartirlos entre las distintas aplicaciones. Incluye un editor visual para definir qué pasa en cada llamada, mensajes grabados con el micrófono o generados a partir de texto, plantillas de WhatsApp con su revisión por Meta y el coste de cada llamada y mensaje, por línea y por país.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "App para planificar viajes en grupo sobre un mapa compartido. Cada persona propone ideas, desde un sitio en el mapa hasta un vídeo de TikTok o Instagram, y el grupo las vota: cada idea crece como una planta según sus votos y la más votada se destaca. El viaje se divide en etapas y la app sugiere qué ideas encajan en cada una por cercanía. Los cambios se ven al momento. Incluye fotos, invitaciones por enlace, perfiles y amigos, un globo en 3D con la ruta y tres idiomas: español, portugués e inglés.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App para registrar entrenamientos de gimnasio. Permite planificar rutinas semanales o en rotación y apuntar cada serie con un toque, con temporizador de descanso y sugerencia de peso según la sesión anterior. Funciona sin conexión y se sincroniza entre dispositivos. Guarda el progreso por ejercicio, con récords y fuerza máxima estimada, y cubre también cardio, ejercicios por tiempo y semanas de descarga.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
