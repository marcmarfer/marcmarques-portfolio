export interface Bloque {
  titulo: string;
  texto: string;
}

export interface Proyecto {
  titulo: string;
  resumen: string;
  bloques: Bloque[];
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
    resumen: "Sistema de gestión de un taller mecánico, en uso diario.",
    bloques: [
      {
        titulo: "Inicio",
        texto:
          "Caja, horas trabajadas, productividad y coches dentro, cada dato con su gráfica, quién está fichado en ese momento y avisos de lo urgente, como un coche listo sin recoger o un trabajo que se pasa de horas.",
      },
      {
        titulo: "Día a día",
        texto:
          "Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación, lo que da las horas reales de cada trabajo. Incluye la gestión de la jornada del equipo y la caja con sus movimientos.",
      },
      {
        titulo: "Estadísticas e IA",
        texto:
          "Estadísticas de caja, reparaciones, clientes, equipo y recambios, comparadas con el periodo anterior. Un chatbot con IA responde a cualquier pregunta sobre el negocio con un mensaje, una tabla o un gráfico, y lee los tickets de gasto a partir de una foto.",
      },
      {
        titulo: "Gestión",
        texto:
          "Clientes, vehículos, órdenes de reparación y albaranes de recambios con su margen.",
      },
    ],
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    resumen:
      "Proyecto profesional. Plataforma de call center para campañas de llamadas, con teléfono en el navegador.",
    bloques: [
      {
        titulo: "Llamadas",
        texto:
          "Flujos diseñados en un editor visual, con reglas por horario, festivos, tipo de cliente o asesor, grupos de operadores, colas con música, buzón y desvío a un bot. Consultas y transferencias entre operadores y grupos durante la llamada.",
      },
      {
        titulo: "IA en directo",
        texto:
          "Transcribe mientras se habla y propone las etiquetas y el resultado de la llamada. Al colgar, la audita según las normas de la campaña, con nota y la frase que la justifica.",
      },
      {
        titulo: "Campañas",
        texto:
          "Importación de leads, guion y normativas generados con IA a partir de un argumentario, encuestas, reparto automático entre operadores y el bot de voz, y rellamadas.",
      },
      {
        titulo: "Informes y más",
        texto:
          "Informes con embudo de conversión, rendimiento por operador y calidad. WhatsApp con bandeja compartida y un panel para administrar varios clientes.",
      },
    ],
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    resumen:
      "Proyecto profesional, en producción. Tandas de llamadas automáticas hechas por un agente de voz con IA.",
    bloques: [
      {
        titulo: "Preparación",
        texto:
          "Importa los números desde CSV o Excel, con detección de duplicados. Se eligen la voz, la línea, el horario, las llamadas simultáneas y los reintentos, o se programa la tanda.",
      },
      {
        titulo: "En marcha",
        texto:
          "La tanda se sigue en directo y se puede pausar, reanudar o parar. De cada llamada guarda el resultado, la grabación, la transcripción y un resumen generado por IA.",
      },
      {
        titulo: "Recados",
        texto:
          "Bots a los que el call center puede desviar llamadas para que tomen el mensaje.",
      },
    ],
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    resumen:
      "Proyecto profesional. Consola central de la telefonía de la empresa, conectada en directo con el operador de telefonía y con Meta.",
    bloques: [
      {
        titulo: "Números",
        texto:
          "Compra de números de cualquier provincia o comerciales, con envío automático de la documentación legal de la empresa. Se asignan a cada aplicación, con el estado, la cuota y el uso de cada línea, y un control impide liberar un número que siga en uso.",
      },
      {
        titulo: "Flujos",
        texto:
          "Editor visual de flujos de llamada, con plantillas de inicio, reglas horarias, grupos que suenan a la vez o por turnos y mensajes grabados con el micrófono o generados a partir de texto. Gestión de operadores y sus conexiones.",
      },
      {
        titulo: "WhatsApp",
        texto:
          "Plantillas con su revisión por Meta y la calidad de cada número.",
      },
      {
        titulo: "Costes",
        texto:
          "Análisis de llamadas y mensajes por línea, país o motivo, con calidad de audio, facturas, alertas y recarga automática del saldo.",
      },
    ],
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    resumen: "App para planificar viajes en grupo sobre un mapa compartido.",
    bloques: [
      {
        titulo: "Ideas",
        texto:
          "Cada miembro planta ideas: sitios, rutas, restaurantes o vídeos de TikTok e Instagram. Con una foto, la idea se sitúa sola donde se hizo.",
      },
      {
        titulo: "Votos",
        texto:
          "El grupo vota y comenta cada idea, que crece como una planta según sus votos, con un ranking por etapa y de todo el viaje.",
      },
      {
        titulo: "Plan",
        texto:
          "El viaje se organiza en etapas, numeradas en el mapa y unidas por la ruta. La app sugiere qué ideas encajan en cada una por cercanía y todo el grupo ve los cambios al momento.",
      },
      {
        titulo: "Grupo",
        texto:
          "Invitaciones por enlace, perfiles de viajero y amigos. En español, portugués e inglés.",
      },
    ],
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    resumen:
      "App de gimnasio para planificar y registrar entrenamientos, pensada para usarse en mitad del entreno.",
    bloques: [
      {
        titulo: "Rutinas",
        texto:
          "Semanales o en rotación. Cada ejercicio se configura al detalle: series por rango, fijas o al fallo, esfuerzo (RPE o RIR), descanso, técnica e incremento de peso.",
      },
      {
        titulo: "Entreno",
        texto:
          "Cada serie se apunta con un toque, con temporizador de descanso, material usado, lastre, tiempo en isométricos o datos de cardio. La app sugiere cuándo subir el peso según las últimas series.",
      },
      {
        titulo: "Progreso",
        texto:
          "Récords, fuerza máxima estimada y series por grupo muscular, con un catálogo de ejercicios por variantes.",
      },
      {
        titulo: "Cuenta",
        texto:
          "Funciona sin conexión y se sincroniza entre dispositivos. Inicio de sesión con Google y verificación en dos pasos.",
      },
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
