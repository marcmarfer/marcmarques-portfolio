export interface Proyecto {
  titulo: string;
  resumen: string;
  parrafos: string[];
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
    parrafos: [
      "La página de inicio muestra de un vistazo la caja, las horas, la productividad y los coches dentro, con sus gráficas, quién está fichado y avisos de lo urgente.",
      "Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación; el panel lleva la jornada del equipo y la caja.",
      "Incluye estadísticas comparadas con el periodo anterior y un chatbot con IA que responde sobre el negocio con un mensaje, una tabla o un gráfico y lee los tickets de gasto desde una foto. Gestiona además clientes, vehículos, órdenes de reparación y albaranes.",
    ],
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    resumen:
      "Proyecto profesional. Plataforma de call center para campañas de llamadas, con teléfono, WhatsApp, SMS y correo en el navegador.",
    parrafos: [
      "Durante la llamada, el operador ve la ficha del cliente, el guion y la transcripción en directo, mientras la IA clasifica la llamada para que él solo confirme. Puede agendar una cita, consultar a un compañero o transferir la llamada.",
      "Al colgar, la IA audita la calidad regla por regla: cuáles se han cumplido y cuáles no, con la frase que lo demuestra, una sugerencia de mejora y una nota sobre 100.",
      "Las campañas se montan a partir de un argumentario, del que la IA genera el guion y las normas de calidad, y los contactos se reparten entre los operadores y el bot de voz.",
      "Incluye fichas de cliente con el historial de llamadas, WhatsApp, SMS y correo, líneas de WhatsApp personales y de grupo, vistas por rol, informes e integración con Salesforce.",
    ],
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    resumen:
      "Proyecto profesional, en producción. Tandas de llamadas automáticas hechas por un agente de voz con IA.",
    parrafos: [
      "Los números se importan desde CSV o Excel y se eligen la voz, el horario, las llamadas simultáneas y los reintentos.",
      "La tanda se sigue en directo y se puede pausar o parar. De cada llamada quedan el resultado, la grabación, la transcripción y un resumen hecho por IA.",
      "También gestiona bots de recados, a los que el call center puede desviar llamadas.",
    ],
    tags: ["React", "TypeScript", "Supabase", "Telnyx AI"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Consola de líneas telefónicas",
    resumen:
      "Proyecto profesional. Consola central de la telefonía de la empresa, desde la que se gestionan las líneas, WhatsApp y los costes de todas sus aplicaciones.",
    parrafos: [
      "Cubre el ciclo completo de una línea: compra de números con envío automático de la documentación legal, asignación a cada aplicación, operadores y liberación, con un control que impide soltar un número en uso.",
      "Gestiona las cuentas y plantillas de WhatsApp con su revisión por Meta, y analiza el coste de cada llamada y mensaje, con saldo, recarga automática, alertas y facturas.",
      "Incluye el editor visual de flujos de llamada de todas las aplicaciones, con reglas por horario, grupos, buzón, desvíos y mensajes grabados o generados a partir de texto, y un historial de cambios.",
    ],
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    resumen: "App para planificar viajes en grupo sobre un mapa compartido.",
    parrafos: [
      "Cada miembro planta ideas, sean sitios, rutas, restaurantes o vídeos de TikTok e Instagram, y el grupo las vota y las comenta. Cada idea crece como una planta según sus votos.",
      "El viaje se organiza en etapas, numeradas y unidas por la ruta en el mapa, y la app sugiere qué ideas encajan en cada una por cercanía. Todo el grupo ve los cambios al momento.",
      "Con invitaciones por enlace, perfiles de viajero y amigos, en español, portugués e inglés.",
    ],
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    resumen:
      "App de gimnasio para planificar y registrar entrenamientos, pensada para ser clara, cómoda y completa a la hora de apuntar en mitad del entreno.",
    parrafos: [
      "Las rutinas son semanales o en rotación y cada ejercicio se configura al detalle: series, esfuerzo (RPE o RIR), descanso, técnica e incremento de peso.",
      "Cada serie se apunta con un toque, con temporizador de descanso y el material usado, y la app sugiere cuándo subir el peso.",
      "Guarda récords, fuerza máxima estimada y series por grupo muscular. Funciona sin conexión y se sincroniza entre dispositivos.",
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
