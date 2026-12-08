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
      "Sistema de gestión de un taller mecánico, en uso diario. La página de inicio reúne de un vistazo lo que el taller necesita cada día: caja, horas trabajadas, productividad y coches dentro, cada dato con su gráfica, quién está fichado en ese momento y avisos de lo urgente, como un coche listo sin recoger o un trabajo que se pasa de horas. Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación, lo que da las horas reales de cada trabajo y permite gestionar la jornada del equipo, junto con la caja y sus movimientos. Las estadísticas de caja, reparaciones, clientes, equipo y recambios se comparan con el periodo anterior, y un chatbot con IA responde a cualquier pregunta sobre el negocio con un mensaje, una tabla o un gráfico, además de leer los tickets de gasto a partir de una foto. Gestiona también clientes, vehículos, órdenes de reparación y albaranes de recambios con su margen.",
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    descripcion:
      "Proyecto profesional. Plataforma de call center para campañas de llamadas, con teléfono en el navegador. Su núcleo es el sistema de llamadas: flujos que se diseñan en un editor visual con reglas por horario, festivos, tipo de cliente o asesor, grupos de operadores, colas con música, buzón y desvío a un bot, además de consultas y transferencias entre operadores y grupos durante la llamada. Mientras se habla, la IA transcribe en directo, propone las etiquetas y el resultado de la llamada y, al colgar, la audita según las normas de la campaña, con nota y la frase que la justifica. Cada campaña se gestiona de principio a fin: importación de leads, guion y normativas generados con IA a partir de un argumentario, encuestas, reparto automático entre operadores y el bot de voz, rellamadas, e informes con embudo de conversión, rendimiento por operador y calidad. Lo completan WhatsApp con bandeja compartida y un panel para administrar varios clientes.",
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Lanza tandas de llamadas automáticas con un agente de voz de IA. Importa los números desde CSV o Excel, con detección de duplicados, y permite elegir voz, línea, horario, llamadas simultáneas y reintentos, o programar la tanda. Se sigue en directo, se puede pausar, reanudar o parar, y de cada llamada guarda el resultado, la grabación, la transcripción y un resumen generado por IA. También gestiona bots de recados, a los que el call center puede desviar llamadas para que tomen el mensaje.",
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    descripcion:
      "Proyecto profesional. Consola central de la telefonía de la empresa, conectada en directo con el operador de telefonía y con Meta. Permite comprar números de cualquier provincia o comerciales, enviando automáticamente la documentación legal de la empresa, y asignarlos a cada aplicación del grupo, con el estado, la cuota y el uso de cada línea, y un control que impide liberar un número que siga en uso. Incluye un editor visual de flujos de llamada, con plantillas de inicio, reglas horarias, grupos que suenan a la vez o por turnos y mensajes grabados con el micrófono o generados a partir de texto; la gestión de operadores y sus conexiones; plantillas de WhatsApp con su revisión por Meta y la calidad de cada número; y el análisis de costes de llamadas y mensajes por línea, país o motivo, con calidad de audio, facturas, alertas y recarga automática del saldo.",
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion:
      "App para planificar viajes en grupo sobre un mapa compartido. Cada miembro planta ideas, sean sitios, rutas, restaurantes o vídeos de TikTok e Instagram, y con una foto la idea se sitúa sola donde se hizo. El grupo vota y comenta cada idea, que crece como una planta según sus votos, con un ranking por etapa y de todo el viaje. El viaje se organiza en etapas que aparecen numeradas en el mapa y unidas por la ruta, en el orden del viaje; la app sugiere qué ideas encajan en cada una por cercanía y todo el grupo ve los cambios al momento. Incluye invitaciones por enlace, perfiles de viajero y amigos, y está en español, portugués e inglés.",
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion:
      "App de gimnasio para planificar y registrar entrenamientos, pensada para usarse en mitad del entreno. Las rutinas pueden ser semanales o en rotación y cada ejercicio se configura al detalle: series por rango, fijas o al fallo, esfuerzo (RPE o RIR), descanso, técnica, como una pausa o una bajada lenta, e incremento de peso. Al entrenar, cada serie se apunta con un toque, con temporizador de descanso, el material usado, como cinturón o straps, lastre, tiempo en isométricos o datos de cardio, y la app sugiere cuándo subir el peso según las últimas series. El progreso muestra récords, fuerza máxima estimada y series por grupo muscular, con un catálogo de ejercicios por variantes. Funciona sin conexión, se sincroniza entre dispositivos e incluye inicio de sesión con Google y verificación en dos pasos.",
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
