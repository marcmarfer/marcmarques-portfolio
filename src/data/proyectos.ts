import type { T } from "../i18n/ui";

export interface Proyecto {
  titulo: string;
  descripcion: T;
  /** Versión extendida, un párrafo por tema. Se despliega con «Ver más». */
  detalle: T[];
  /** Tecnologías separadas visualmente por · */
  tags: string[];
  /** Año o periodo. «{hoy}» se traduce. */
  periodo: string;
  /** Enlace (repo, caso de estudio, demo...). Vacío = fila sin enlace. */
  url?: string;
}

export const proyectos: Proyecto[] = [
  {
    periodo: "2024 – {hoy}",
    titulo: "NTC DMS",
    descripcion: {
      es: "Sistema de gestión para un taller mecánico, en uso diario. Reúne en un solo sitio el trabajo de los mecánicos, las cuentas del negocio y la gestión de clientes y reparaciones, con un asistente de IA para consultar los datos.",
      en: "Management system for a car repair workshop, in daily use. It brings together the mechanics' work, the business accounts and the management of customers and repairs in one place, with an AI assistant to query the data.",
      ca: "Sistema de gestió per a un taller mecànic, en ús diari. Reuneix en un sol lloc la feina dels mecànics, els comptes del negoci i la gestió de clients i reparacions, amb un assistent d'IA per consultar les dades.",
    },
    detalle: [
      {
        es: "Muestra de un vistazo la caja, las horas trabajadas, la productividad y los coches dentro, cada dato con su gráfica, además de quién está fichado en ese momento y avisos de lo urgente, como un coche listo sin recoger o un trabajo que se pasa de horas.",
        en: "It shows at a glance the cash, hours worked, productivity and cars in the workshop, each figure with its chart, plus who is clocked in at that moment and alerts for anything urgent, such as a car that is ready but not collected or a job running over its hours.",
        ca: "Mostra d'un cop d'ull la caixa, les hores treballades, la productivitat i els cotxes que hi ha a dins, cada dada amb el seu gràfic, a més de qui ha fitxat en aquell moment i avisos del que és urgent, com un cotxe llest sense recollir o una feina que passa d'hores.",
      },
      {
        es: "Los mecánicos fichan con un QR desde el móvil y cronometran cada reparación, lo que da las horas reales de cada trabajo. El panel lleva también la jornada del equipo y la caja con sus movimientos.",
        en: "Mechanics clock in with a QR code from their phone and time each repair, which gives the real hours of every job. The panel also tracks the team's working hours and the cash register with its movements.",
        ca: "Els mecànics fitxen amb un QR des del mòbil i cronometren cada reparació, cosa que dona les hores reals de cada feina. El panell també porta la jornada de l'equip i la caixa amb els seus moviments.",
      },
      {
        es: "Las estadísticas de caja, reparaciones, clientes, equipo y recambios se comparan con el periodo anterior. Un chatbot con IA responde a cualquier pregunta sobre el negocio con un mensaje, una tabla o un gráfico, y lee los tickets de gasto a partir de una foto.",
        en: "Statistics on cash, repairs, customers, team and parts are compared with the previous period. An AI chatbot answers any question about the business with a message, a table or a chart, and reads expense receipts from a photo.",
        ca: "Les estadístiques de caixa, reparacions, clients, equip i recanvis es comparen amb el període anterior. Un xatbot amb IA respon qualsevol pregunta sobre el negoci amb un missatge, una taula o un gràfic, i llegeix els tiquets de despesa a partir d'una foto.",
      },
      {
        es: "Gestiona además clientes, vehículos, órdenes de reparación y albaranes de recambios con su margen.",
        en: "It also manages customers, vehicles, repair orders and parts delivery notes with their margin.",
        ca: "Gestiona, a més, clients, vehicles, ordres de reparació i albarans de recanvis amb el seu marge.",
      },
    ],
    tags: ["Laravel", "Vue", "Claude", "Docker"],
    url: "https://ntc-demo.marcmarques.com",
  },
  {
    periodo: "2026",
    titulo: "GeoRecon",
    descripcion: {
      es: "Juego de geolocalización para aprender a reconocer lugares. Ves una vista de calle, colocas tu pin y una IA analiza el mismo sitio sin saber la respuesta. Después descubres qué pistas acertaron, cuáles engañaron y cuáles se te pasaron.",
      en: "Geolocation game for learning to recognise places. You see a street view, place your pin and an AI analyses the same spot without knowing the answer. Then you find out which clues were right, which were misleading and which you missed.",
      ca: "Joc de geolocalització per aprendre a reconèixer llocs. Veus una vista de carrer, col·loques el teu pin i una IA analitza el mateix lloc sense saber la resposta. Després descobreixes quines pistes van encertar, quines van enganyar i quines et van passar per alt.",
    },
    detalle: [
      {
        es: "La IA señala cada pista en la foto y explica su razonamiento antes de conocer el sitio real. El veredicto llega después y convierte cada pista en una lección que se puede guardar para repasarla.",
        en: "The AI marks each clue on the photo and explains its reasoning before the real place is known. The verdict comes afterwards and turns each clue into a lesson that can be saved to review later.",
        ca: "La IA assenyala cada pista a la foto i explica el seu raonament abans de conèixer el lloc real. El veredicte arriba després i converteix cada pista en una lliçó que es pot desar per repassar-la.",
      },
      {
        es: "Las zonas del mapa no las dibuja la IA. Ella nombra lugares y condiciones, como el relieve, y la forma se calcula con datos geográficos reales.",
        en: "The AI does not draw the areas on the map. It names places and conditions, such as terrain, and the shape is worked out from real geographic data.",
        ca: "Les zones del mapa no les dibuixa la IA. Ella anomena llocs i condicions, com el relleu, i la forma es calcula amb dades geogràfiques reals.",
      },
      {
        es: "También permite crear mapas propios, compartirlos por enlace y jugar duelos contra la IA. Está en español e inglés y tiene demos para probarlo sin cuenta.",
        en: "It also lets you create your own maps, share them by link and play duels against the AI. It is available in Spanish and English, with demos to try without an account.",
        ca: "També permet crear mapes propis, compartir-los per enllaç i jugar duels contra la IA. Està en castellà i anglès i té demos per provar-lo sense compte.",
      },
    ],
    tags: ["Next.js", "Claude", "Supabase", "Three.js"],
    url: "https://app.georecon.es",
  },
  {
    periodo: "2026",
    titulo: "Kurious",
    descripcion: {
      es: "App para planificar viajes en grupo sobre un mapa compartido. Cada persona propone ideas, el grupo las vota y las mejores se organizan en las etapas del viaje.",
      en: "App for planning group trips on a shared map. Everyone suggests ideas, the group votes on them and the best ones are organised into the stages of the trip.",
      ca: "App per planificar viatges en grup sobre un mapa compartit. Cada persona proposa idees, el grup les vota i les millors s'organitzen en les etapes del viatge.",
    },
    detalle: [
      {
        es: "Cada miembro planta ideas, sean sitios, rutas, restaurantes o vídeos de TikTok e Instagram, y con una foto la idea se sitúa sola donde se hizo. El grupo vota y comenta cada idea, que crece como una planta según sus votos, con un ranking por etapa y de todo el viaje.",
        en: "Each member plants ideas, whether places, routes, restaurants or TikTok and Instagram videos, and with a photo the idea places itself where it was taken. The group votes and comments on each idea, which grows like a plant with its votes, with a ranking per stage and for the whole trip.",
        ca: "Cada membre planta idees, siguin llocs, rutes, restaurants o vídeos de TikTok i Instagram, i amb una foto la idea se situa sola on es va fer. El grup vota i comenta cada idea, que creix com una planta segons els vots, amb un rànquing per etapa i de tot el viatge.",
      },
      {
        es: "El viaje se organiza en etapas, numeradas en el mapa y unidas por la ruta. La app sugiere qué ideas encajan en cada una por cercanía y todo el grupo ve los cambios al momento.",
        en: "The trip is organised into stages, numbered on the map and joined by the route. The app suggests which ideas fit each stage by proximity, and the whole group sees changes instantly.",
        ca: "El viatge s'organitza en etapes, numerades al mapa i unides per la ruta. L'app suggereix quines idees encaixen en cada una per proximitat i tot el grup veu els canvis al moment.",
      },
      {
        es: "Incluye invitaciones por enlace, perfiles de viajero y amigos, y está en español, portugués e inglés.",
        en: "It includes invite links, traveller profiles and friends, and it is available in Spanish, Portuguese and English.",
        ca: "Inclou invitacions per enllaç, perfils de viatger i amics, i està en castellà, portuguès i anglès.",
      },
    ],
    tags: ["Next.js", "Supabase", "MapLibre", "PWA"],
    url: "https://kurious.earth",
  },
  {
    periodo: "2026",
    titulo: "SetLift",
    descripcion: {
      es: "App de gimnasio para planificar rutinas y registrar entrenamientos, pensada para ser clara, cómoda y completa al apuntar en mitad del entreno.",
      en: "Gym app for planning routines and logging workouts, designed to be clear, comfortable and complete when logging in the middle of a session.",
      ca: "App de gimnàs per planificar rutines i registrar entrenaments, pensada perquè sigui clara, còmoda i completa a l'hora d'apuntar enmig de l'entrenament.",
    },
    detalle: [
      {
        es: "Las rutinas pueden ser semanales o en rotación y cada ejercicio se configura al detalle: series por rango, fijas o al fallo, esfuerzo (RPE o RIR), descanso, técnica e incremento de peso.",
        en: "Routines can be weekly or rotating, and each exercise is set up in detail: sets by range, fixed or to failure, effort (RPE or RIR), rest, technique and weight increment.",
        ca: "Les rutines poden ser setmanals o en rotació i cada exercici es configura al detall: sèries per rang, fixes o fins a la fallada, esforç (RPE o RIR), descans, tècnica i increment de pes.",
      },
      {
        es: "Al entrenar, cada serie se apunta con un toque, con temporizador de descanso, material usado, lastre, tiempo en isométricos o datos de cardio, y la app sugiere cuándo subir el peso según las últimas series.",
        en: "While training, each set is logged with one tap, with a rest timer, equipment used, added weight, time for isometrics or cardio data, and the app suggests when to increase the weight based on recent sets.",
        ca: "En entrenar, cada sèrie s'apunta amb un toc, amb temporitzador de descans, material utilitzat, llast, temps en isomètrics o dades de cardio, i l'app suggereix quan s'ha de pujar el pes segons les últimes sèries.",
      },
      {
        es: "El progreso muestra récords, fuerza máxima estimada y series por grupo muscular, con un catálogo de ejercicios por variantes. Funciona sin conexión, se sincroniza entre dispositivos e incluye inicio de sesión con Google y verificación en dos pasos.",
        en: "Progress shows personal records, estimated maximum strength and sets per muscle group, with an exercise catalogue organised by variations. It works offline, syncs across devices and includes Google sign-in and two-step verification.",
        ca: "El progrés mostra rècords, força màxima estimada i sèries per grup muscular, amb un catàleg d'exercicis per variants. Funciona sense connexió, se sincronitza entre dispositius i inclou inici de sessió amb Google i verificació en dos passos.",
      },
    ],
    tags: ["Vue", "TypeScript", "Supabase", "PWA"],
    url: "https://setlift.es",
  },
];
