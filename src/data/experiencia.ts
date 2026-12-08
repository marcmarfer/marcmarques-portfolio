import type { T } from "../i18n/ui";

export interface Foto {
  /** Ruta dentro de public/ */
  src: string;
  alt: T;
  ancho: number;
  alto: number;
  titulo: T;
  descripcion: T;
  /** Punto de la foto que se mantiene visible al recortarla a 4:3 (object-position). */
  encuadre?: string;
}

export interface Puesto {
  /** Año o periodo. «{hoy}» se traduce. */
  periodo: string;
  puesto: T;
  empresa: string;
  descripcion: T;
  /** Tecnologías separadas visualmente por · (una etiqueta puede traducirse) */
  tags?: (string | T)[];
  /** Fotos del puesto. Se despliegan con «Ver fotos». */
  fotos?: Foto[];
}

export const experiencia: Puesto[] = [
  {
    periodo: "2026 – {hoy}",
    puesto: {
      es: "Ingeniero de software full‑stack",
      en: "Full‑stack software engineer",
      ca: "Enginyer de programari full‑stack",
    },
    empresa: "OLR Software",
    descripcion: {
      es: "Desarrollo aplicaciones de telefonía e IA, del backend a la interfaz. Entre ellas, una plataforma de call center en el navegador que gestiona campañas y usa IA para transcribir, clasificar y auditar cada conversación, un sistema de llamadas automáticas con agentes de voz y un panel para la gestión completa de las líneas telefónicas de las distintas aplicaciones, desde su compra hasta los flujos de llamada, la mensajería y los costes.",
      en: "I build telephony and AI applications, from the backend to the interface. Among them, a browser-based call center platform that manages campaigns and uses AI to transcribe, classify and audit every conversation, an automated calling system with voice agents, and a panel for the full management of the phone lines across the different applications, from purchasing them to call flows, messaging and costs.",
      ca: "Desenvolupo aplicacions de telefonia i IA, del backend a la interfície. Entre elles, una plataforma de call center al navegador que gestiona campanyes i fa servir IA per transcriure, classificar i auditar cada conversa, un sistema de trucades automàtiques amb agents de veu i un panell per a la gestió completa de les línies telefòniques de les diferents aplicacions, des de la compra fins als fluxos de trucada, la missatgeria i els costos.",
    },
    tags: [
      "React",
      "Node.js",
      "Supabase",
      "WebRTC",
      { es: "IA", en: "AI", ca: "IA" },
    ],
  },
  {
    periodo: "2024 – 2025",
    puesto: {
      es: "Cofundador y desarrollador full‑stack",
      en: "Co-founder and full‑stack developer",
      ca: "Cofundador i desenvolupador full‑stack",
    },
    empresa: "Otio",
    descripcion: {
      es: "Plataforma de venta de entradas para experiencias de catas, construida desde cero: un catálogo en el que las empresas del sector podían publicar y gestionar sus propias experiencias y los clientes podían comprarlas. Nos reunimos con empresas del sector para validar la idea y llevamos la startup al Mobile World Congress y a los encuentros del CEBA, entre otras iniciativas emprendedoras.",
      en: "Ticketing platform for tasting experiences, built from scratch: a catalogue where companies in the sector could publish and manage their own experiences and customers could buy them. We met with companies in the sector to validate the idea and took the startup to Mobile World Congress and the CEBA meetups, among other entrepreneurial initiatives.",
      ca: "Plataforma de venda d'entrades per a experiències de tast, construïda des de zero: un catàleg en què les empreses del sector podien publicar i gestionar les seves pròpies experiències i els clients les podien comprar. Ens vam reunir amb empreses del sector per validar la idea i vam portar l'startup al Mobile World Congress i a les trobades del CEBA, entre altres iniciatives emprenedores.",
    },
    tags: ["Laravel", "Vue", "Inertia", "MySQL"],
    fotos: [
      {
        src: "/experiencia/otio-presentacion.webp",
        alt: {
          es: "Marc y su socio presentan Otio ante una sala de asistentes, junto a dos ponentes sentados",
          en: "Marc and his co-founder presenting Otio to a room of attendees, next to two seated speakers",
          ca: "En Marc i el seu soci presenten Otio davant d'una sala d'assistents, al costat de dos ponents asseguts",
        },
        ancho: 1600,
        alto: 1200,
        titulo: {
          es: "Presentando Otio",
          en: "Presenting Otio",
          ca: "Presentant Otio",
        },
        descripcion: {
          es: "Con mi socio en un encuentro de emprendimiento del CEBA (Centre Empresarial i Bressol de l'Alt Empordà), presentando el proyecto y preguntando al fundador de Haddock por el suyo y por el emprendimiento en general.",
          en: "With my co-founder at an entrepreneurship meetup at CEBA (Centre Empresarial i Bressol de l'Alt Empordà), presenting the project and asking the founder of Haddock about his own and about entrepreneurship in general.",
          ca: "Amb el meu soci en una trobada d'emprenedoria del CEBA (Centre Empresarial i Bressol de l'Alt Empordà), presentant el projecte i preguntant al fundador de Haddock pel seu i per l'emprenedoria en general.",
        },
      },
      {
        src: "/experiencia/otio-mwc.webp",
        alt: {
          es: "Los dos cofundadores de Otio delante del rótulo luminoso de 4YFN en el Mobile World Congress",
          en: "The two Otio co-founders in front of the illuminated 4YFN sign at Mobile World Congress",
          ca: "Els dos cofundadors d'Otio davant del rètol lluminós del 4YFN al Mobile World Congress",
        },
        ancho: 1200,
        alto: 1600,
        titulo: {
          es: "Mobile World Congress · Barcelona",
          en: "Mobile World Congress · Barcelona",
          ca: "Mobile World Congress · Barcelona",
        },
        descripcion: {
          es: "En el 4YFN como cofundador de Otio, para dar visibilidad al proyecto y conectar con otros profesionales del sector.",
          en: "At 4YFN as co-founder of Otio, to give the project visibility and connect with other professionals in the sector.",
          ca: "Al 4YFN com a cofundador d'Otio, per donar visibilitat al projecte i connectar amb altres professionals del sector.",
        },
        encuadre: "50% 76%",
      },
      {
        src: "/experiencia/otio-talent-arena.webp",
        alt: {
          es: "Ponente en el escenario de Talent Arena, con una pantalla grande detrás",
          en: "Speaker on the Talent Arena stage, with a large screen behind him",
          ca: "Ponent a l'escenari del Talent Arena, amb una pantalla gran al darrere",
        },
        ancho: 1200,
        alto: 1600,
        titulo: {
          es: "Talent Arena · Barcelona",
          en: "Talent Arena · Barcelona",
          ca: "Talent Arena · Barcelona",
        },
        descripcion: {
          es: "El mismo día, en la charla de midudev, uno de mis referentes, con quien pudimos hablar personalmente después.",
          en: "The same day, at the talk by midudev, one of my role models, whom we got to speak with in person afterwards.",
          ca: "El mateix dia, a la xerrada del midudev, un dels meus referents, amb qui vam poder parlar personalment després.",
        },
        encuadre: "50% 54%",
      },
      {
        src: "/experiencia/otio-curso-marketing.webp",
        alt: {
          es: "Foto de grupo de los asistentes a un curso de marketing en un aula con ordenadores",
          en: "Group photo of the attendees of a marketing course in a classroom with computers",
          ca: "Foto de grup dels assistents a un curs de màrqueting en una aula amb ordinadors",
        },
        ancho: 900,
        alto: 1600,
        titulo: {
          es: "Curso de marketing",
          en: "Marketing course",
          ca: "Curs de màrqueting",
        },
        descripcion: {
          es: "Formación a la que fuimos durante el proceso, para aprender a dar a conocer el proyecto y trabajar tanto su marca como nuestra marca personal.",
          en: "A course we attended during the process, to learn how to make the project known and to work on both its brand and our personal brands.",
          ca: "Formació a la qual vam anar durant el procés, per aprendre a donar a conèixer el projecte i treballar tant la seva marca com la nostra marca personal.",
        },
        encuadre: "50% 60%",
      },
    ],
  },
  {
    periodo: "2023 – 2024",
    puesto: {
      es: "Desarrollador web",
      en: "Web developer",
      ca: "Desenvolupador web",
    },
    empresa: "DigaliX Solutions",
    descripcion: {
      es: "Herramientas internas, como los sistemas de control de actividades con simuladores de carreras, y el backoffice a medida de un juego interactivo del Casino de Barcelona, en el que seguí hasta su entrega.",
      en: "Internal tools, such as the control systems for racing simulator activities, and the custom back office of an interactive game for Casino de Barcelona, which I stayed on until its delivery.",
      ca: "Eines internes, com els sistemes de control d'activitats amb simuladors de curses, i el backoffice a mida d'un joc interactiu del Casino de Barcelona, en què vaig continuar fins al lliurament.",
    },
    tags: ["Angular", "Node.js", "MySQL"],
  },
];
