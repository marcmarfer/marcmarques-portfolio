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
      "Sistema de gestión de un taller mecánico, en uso diario. La página de inicio muestra el estado del taller de un vistazo: caja, horas, productividad y coches dentro con sus gráficas, quién está trabajando y en qué coche, y avisos de lo que hay que atender. Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación, y el panel lleva el control de la jornada y de la caja. Tiene estadísticas comparadas con el periodo anterior y un chatbot con IA que responde a cualquier pregunta sobre el taller con un mensaje, una tabla o un gráfico; la IA también rellena los gastos a partir de la foto del ticket. Gestiona además clientes, vehículos, órdenes de reparación y albaranes de recambios.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Call center completo en el navegador, con llamadas y WhatsApp en una bandeja compartida. Su base es el sistema de flujos de llamada: se diseñan en un editor visual y deciden el recorrido de cada llamada, con horarios, festivos, grupos, transferencias, buzón y desvío a un bot. Durante la llamada, la IA transcribe en directo, etiqueta la conversación y detecta el ánimo del cliente; al terminar, audita la calidad según las reglas de cada campaña y puntúa al agente. Las campañas se gestionan de principio a fin: asignación de operadores, incluido el bot de voz, y guion y normativa generados con IA a partir de un argumentario. Incluye informes y estadísticas, y la gestión de operadores, grupos y vacaciones.",
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Lanza tandas de llamadas hechas por un agente de voz con IA. La lista de teléfonos se sube desde un Excel y se configuran la voz, el horario, las llamadas simultáneas y los reintentos. La tanda se sigue en directo y se puede pausar. Cada llamada guarda su grabación, su transcripción y un resumen hecho por la IA. Conectado al call center, el bot también puede recibir llamadas desviadas y tomar el recado.",
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Panel desde el que se administra toda la telefonía de la empresa. Se compran números de cualquier provincia, con el envío automático de la documentación que exige el alta, se configuran líneas y operadores y se reparten entre las distintas aplicaciones. Tiene un editor visual para definir el recorrido de cada llamada, con mensajes grabados con el micrófono o generados a partir de texto, y la gestión de plantillas de WhatsApp con su revisión por Meta. Lleva también la facturación: saldo, recarga automática, facturas y el coste de cada llamada y mensaje, por línea y por país.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "App para planificar viajes en grupo sobre un mapa compartido. Cada persona propone ideas, desde un sitio, una ruta o un restaurante hasta un vídeo de TikTok o Instagram, con fotos y notas, y el grupo las vota y las comenta. Cada idea crece como una planta según sus votos y hay un ranking por etapa y de todo el viaje. El viaje se divide en etapas con fechas, el mapa dibuja la ruta que las une en orden y la app sugiere qué ideas encajan en cada etapa por cercanía. Los cambios de cualquiera se ven al momento. Incluye invitaciones por enlace, perfiles de viajero, amigos y tres idiomas: español, portugués e inglés.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App para registrar entrenamientos de gimnasio, pensada para usarla durante el entreno. Se planifican rutinas semanales o en rotación y cada serie tiene su objetivo: repeticiones fijas, un rango, al fallo o por esfuerzo (RIR o RPE). Las series se apuntan con un toque, con temporizador de descanso y sugerencia de peso según la sesión anterior, y en cada ejercicio se pueden anotar la técnica y el material usado, como cinturón, straps o magnesio. Guarda el historial en un calendario y el progreso por ejercicio, con récords y fuerza máxima estimada. Cubre también cardio, ejercicios por tiempo y semanas de descarga. Funciona sin conexión, se sincroniza entre dispositivos y permite exportar una copia de los datos.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
