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
      "La página de inicio reúne de un vistazo caja, horas trabajadas, productividad y coches dentro, cada dato con su gráfica, quién está fichado en ese momento y avisos de lo urgente, como un coche listo sin recoger o un trabajo que se pasa de horas.",
      "Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación, lo que da las horas reales de cada trabajo. El panel lleva también la jornada del equipo y la caja con sus movimientos.",
      "Las estadísticas de caja, reparaciones, clientes, equipo y recambios se comparan con el periodo anterior. Un chatbot con IA responde a cualquier pregunta sobre el negocio con un mensaje, una tabla o un gráfico, y lee los tickets de gasto a partir de una foto.",
      "Gestiona además clientes, vehículos, órdenes de reparación y albaranes de recambios con su margen.",
    ],
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "Call center con IA en tiempo real",
    resumen:
      "Proyecto profesional. Plataforma de call center para campañas de llamadas, con teléfono en el navegador.",
    parrafos: [
      "Durante la llamada, la IA transcribe la conversación en directo y va clasificando la llamada (su motivo y su resultado, entre otros datos), para que el operador solo tenga que confirmarlo. Al colgar, la IA audita también la calidad de la llamada: repasa una a una las normas de la campaña, indica cuáles se han cumplido y cuáles no, con la frase de la conversación que lo demuestra y una sugerencia de mejora, y pone una nota final sobre 100. Los operadores pueden consultar a un compañero o transferir la llamada a otro operador o grupo sin salir de ella.",
      "Cada llamada entra por un flujo que la reparte según el horario, los festivos y el tipo de cliente, con grupos de operadores, colas con música, buzón y desvío a un bot.",
      "Cada campaña se gestiona de principio a fin: carga de los contactos a llamar, guion y normas de calidad generados con IA a partir del argumentario de venta, encuestas, reparto automático de las llamadas entre los operadores y el bot de voz, rellamadas programadas, e informes de conversión, rendimiento por operador y calidad.",
      "Lo completan WhatsApp con bandeja compartida y un panel para administrar varios clientes.",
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
      "Importa los números desde CSV o Excel, con detección de duplicados, y permite elegir la voz, la línea, el horario, las llamadas simultáneas y los reintentos, o programar la tanda.",
      "La tanda se sigue en directo y se puede pausar, reanudar o parar. De cada llamada guarda el resultado, la grabación, la transcripción y un resumen generado por IA.",
      "También gestiona bots de recados, a los que el call center puede desviar llamadas para que tomen el mensaje.",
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
      "Cubre todo el ciclo de una línea: compra de números geográficos o comerciales, con envío automático de la documentación legal y aviso cuando un justificante va a caducar, asignación a cada aplicación, operadores con su estado de conexión, y liberación con un control que impide soltar un número que siga en uso. Todo se lee en directo del operador de telefonía y de Meta.",
      "En WhatsApp gestiona las cuentas de Meta Business, las plantillas con su revisión y la calidad de cada número. En costes, analiza cada llamada y mensaje por línea, país o motivo, con la calidad del audio, el uso por aplicación y las líneas candidatas a liberar, y lleva la facturación: saldo, recarga automática, alertas y facturas.",
      "Incluye el editor visual de flujos de llamada para todas las aplicaciones: se dibuja el recorrido de cada llamada con plantillas de inicio, reglas por horario, fechas y tipo de cliente, grupos que suenan a la vez o por turnos, música de espera, buzón, desvíos a un teléfono, a un operador o a un bot, y mensajes grabados con el micrófono o generados a partir de texto. No deja activar un flujo incompleto. Todos los cambios quedan en un historial auditable.",
    ],
    tags: ["React", "TypeScript", "React Flow", "PWA"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    resumen: "App para planificar viajes en grupo sobre un mapa compartido.",
    parrafos: [
      "Cada miembro planta ideas, sean sitios, rutas, restaurantes o vídeos de TikTok e Instagram, y con una foto la idea se sitúa sola donde se hizo. El grupo vota y comenta cada idea, que crece como una planta según sus votos, con un ranking por etapa y de todo el viaje.",
      "El viaje se organiza en etapas, numeradas en el mapa y unidas por la ruta. La app sugiere qué ideas encajan en cada una por cercanía y todo el grupo ve los cambios al momento.",
      "Incluye invitaciones por enlace, perfiles de viajero y amigos, y está en español, portugués e inglés.",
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
      "Las rutinas pueden ser semanales o en rotación y cada ejercicio se configura al detalle: series por rango, fijas o al fallo, esfuerzo (RPE o RIR), descanso, técnica e incremento de peso.",
      "Al entrenar, cada serie se apunta con un toque, con temporizador de descanso, material usado, lastre, tiempo en isométricos o datos de cardio, y la app sugiere cuándo subir el peso según las últimas series.",
      "El progreso muestra récords, fuerza máxima estimada y series por grupo muscular, con un catálogo de ejercicios por variantes. Funciona sin conexión, se sincroniza entre dispositivos e incluye inicio de sesión con Google y verificación en dos pasos.",
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
