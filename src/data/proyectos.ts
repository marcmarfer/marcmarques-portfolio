export interface Proyecto {
  titulo: string;
  descripcion: string;
  /** Versión extendida, un párrafo por tema. Se despliega con «Ver más». */
  detalle: string[];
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
      "Sistema con el que un taller mecánico lleva su día a día. Los mecánicos fichan y cronometran cada reparación desde el móvil, la página de inicio muestra el estado del taller de un vistazo y un chatbot con IA responde a cualquier pregunta sobre el negocio.",
    detalle: [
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
    descripcion:
      "Proyecto profesional. Call center en el navegador con IA dentro de cada llamada. Mientras el operador habla, la IA transcribe y clasifica la conversación, y al colgar audita la calidad regla por regla. Las campañas se montan a partir de un argumentario, con el guion generado por IA.",
    detalle: [
      "Durante la llamada, el operador tiene delante la ficha del cliente, el guion y la transcripción en directo. La IA va clasificando la llamada (su motivo y su resultado, entre otros datos) para que el operador solo tenga que confirmarlo, y desde la misma pantalla se agenda una cita, se consulta a un compañero o se transfiere la llamada a otra persona o grupo.",
      "Al colgar, la IA audita la calidad: repasa una a una las normas de la campaña, indica cuáles se han cumplido y cuáles no, con la frase de la conversación que lo demuestra y una sugerencia de mejora, y pone una nota sobre 100 a cada llamada, a cada operador y también al bot.",
      "Las campañas, de venta, posventa, calidad o encuesta, se montan a partir de un argumentario: la IA genera el guion y las normas de calidad, los contactos se importan con control de duplicados y se reparten entre los operadores de forma equilibrada o según su rendimiento, con el bot de voz como un operador más. Las rellamadas que vencen pasan al resto del equipo.",
      "Cada cliente tiene su ficha, con un resumen hecho por IA y el historial unificado de llamadas, WhatsApp, SMS y correo, con sus grabaciones. En WhatsApp, cada operador tiene su línea personal y las compartidas de sus grupos.",
      "Hay vistas distintas para agente, supervisor y administrador, con permisos por usuario; informes de conversión, rendimiento, calidad y costes; gestión del equipo, con grupos, vacaciones y bajas; flujos de llamada configurables; e integraciones como la entrada de contactos desde Salesforce.",
    ],
    tags: ["React", "Node.js", "WebRTC", "OpenAI", "Deepgram"],
    url: "",
  },
  {
    periodo: "2026",
    titulo: "Llamadas automáticas con agente de voz",
    descripcion:
      "Proyecto profesional, en producción. Un agente de voz con IA hace una lista de llamadas de principio a fin. Se suben los teléfonos, se eligen la voz y el horario y la tanda se sigue en directo. De cada llamada quedan la grabación, la transcripción y un resumen.",
    detalle: [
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
    descripcion:
      "Proyecto profesional. Consola desde la que se gestiona la telefonía de todas las aplicaciones de la empresa. Aquí se compran y reparten los números, se diseña el recorrido de cada llamada en un editor visual y se controla el coste de cada llamada y mensaje.",
    detalle: [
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
    descripcion:
      "App para planificar viajes en grupo sobre un mapa compartido. Cada persona propone ideas, desde un sitio hasta un vídeo de TikTok, y el grupo las vota y las comenta. El viaje se organiza en etapas unidas por la ruta, y la app sugiere qué ideas encajan en cada una.",
    detalle: [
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
    descripcion:
      "App de gimnasio pensada para ser clara, cómoda y completa al apuntar en mitad del entreno. Cada serie se registra con un toque, con su descanso, su técnica y su material, y la app sugiere el peso según la sesión anterior. Funciona sin conexión y guarda todo el progreso.",
    detalle: [
      "Las rutinas pueden ser semanales o en rotación y cada ejercicio se configura al detalle: series por rango, fijas o al fallo, esfuerzo (RPE o RIR), descanso, técnica e incremento de peso.",
      "Al entrenar, cada serie se apunta con un toque, con temporizador de descanso, material usado, lastre, tiempo en isométricos o datos de cardio, y la app sugiere cuándo subir el peso según las últimas series.",
      "El progreso muestra récords, fuerza máxima estimada y series por grupo muscular, con un catálogo de ejercicios por variantes. Funciona sin conexión, se sincroniza entre dispositivos e incluye inicio de sesión con Google y verificación en dos pasos.",
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
