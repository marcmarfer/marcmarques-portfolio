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
      "Un taller mecánico real lo usa cada día para llevar todo el negocio. Gestiona clientes, vehículos, órdenes de reparación, albaranes de recambios con su margen y la caja, y los mecánicos fichan con un QR desde el móvil y cronometran cada coche. El dueño abre la página de inicio y ve el taller de un vistazo, con gráficas de caja, horas, productividad y coches dentro, avisos de lo urgente y estadísticas comparadas con el periodo anterior. Un asistente con IA responde a sus preguntas con tablas y gráficos, y rellena los gastos a partir de una foto del ticket.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Un call center completo en el navegador: los agentes llaman y atienden desde la web, por teléfono y por WhatsApp, con una bandeja compartida. Las llamadas siguen flujos que se dibujan arrastrando cajas, con horarios, festivos, grupos, buzón y desvío a un bot. Durante la llamada, la IA transcribe en directo, detecta el ánimo del cliente y rellena la ficha; después audita la calidad según las reglas de cada campaña y puntúa al agente. Incluye campañas con guiones y encuestas creados con IA, y la gestión de operadores, grupos y vacaciones.",
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Le das una lista de teléfonos y un agente de voz con IA hace las llamadas por ti. Subes los números desde un Excel, eliges la voz, el horario, cuántas llamadas van a la vez y los reintentos, y sigues la tanda en directo, con opción de pausarla. De cada llamada quedan la grabación, la transcripción y un resumen hecho por la IA. Los bots también atienden las llamadas que nadie coge y toman el recado.",
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. El centro de control de la telefonía de la empresa: desde aquí se compran números de cualquier provincia, se configuran las líneas y los operadores, y se reparten entre las distintas aplicaciones. Tiene un editor visual para diseñar qué pasa cuando alguien llama, con mensajes grabados con el micrófono o creados a partir de texto, plantillas de WhatsApp con su revisión por Meta, y el coste de cada llamada y cada mensaje, por línea y por país.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "De la lluvia de ideas al plan del viaje, todo en un mapa compartido con tu grupo. Cada persona propone ideas, desde un sitio en el mapa hasta un vídeo de TikTok o Instagram, y el grupo las vota: cada idea crece como una planta, de semilla a árbol, y la favorita se enciende. El viaje se organiza por etapas, la app sugiere qué ideas encajan en cada una por cercanía y todos ven los cambios al momento. Con fotos, invitaciones por enlace, perfiles y amigos, un globo en 3D con la ruta, y en español, portugués e inglés.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App de gimnasio pensada para usarla en mitad del entreno. Planificas tus rutinas, semanales o en rotación, y apuntas cada serie con un toque, con temporizador de descanso y una sugerencia de peso según cómo te fue la última vez. Funciona sin cobertura y se sincroniza entre dispositivos cuando vuelve la conexión. Guarda tu progreso por ejercicio, con récords y fuerza máxima estimada, y cubre también cardio, ejercicios por tiempo y semanas de descarga.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
