export interface Foto {
  /** Ruta dentro de public/ */
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  titulo: string;
  descripcion: string;
  /** Punto de la foto que se mantiene visible al recortarla a 4:3 (object-position). */
  encuadre?: string;
}

export interface Puesto {
  /** Año o periodo */
  periodo: string;
  puesto: string;
  empresa: string;
  descripcion: string;
  /** Tecnologías separadas visualmente por · */
  tags?: string[];
  /** Fotos del puesto. Se despliegan con «Ver fotos». */
  fotos?: Foto[];
}

export const experiencia: Puesto[] = [
  {
    periodo: "2026 – hoy",
    puesto: "Ingeniero de software full‑stack",
    empresa: "OLR Software",
    descripcion:
      "Desarrollo aplicaciones de telefonía e IA, del backend a la interfaz. Entre ellas, una plataforma de call center en el navegador que gestiona campañas y usa IA para transcribir, clasificar y auditar cada conversación, un sistema de llamadas automáticas con agentes de voz y un panel para la gestión completa de las líneas telefónicas de las distintas aplicaciones, desde su compra hasta los flujos de llamada, la mensajería y los costes.",
    tags: ["React", "Node.js", "Supabase", "WebRTC", "IA"],
  },
  {
    periodo: "2024 – 2025",
    puesto: "Cofundador y desarrollador full‑stack",
    empresa: "Otio",
    descripcion:
      "Plataforma de venta de entradas para experiencias de catas, construida desde cero: un catálogo en el que las empresas del sector podían publicar y gestionar sus propias experiencias y los clientes podían comprarlas. Nos reunimos con empresas del sector para validar la idea y llevamos la startup al Mobile World Congress y a los encuentros del CEBA, entre otras iniciativas emprendedoras.",
    tags: ["Laravel", "Vue", "Inertia", "MySQL"],
    fotos: [
      {
        src: "/experiencia/otio-presentacion.webp",
        alt: "Marc y su socio presentan Otio ante una sala de asistentes, junto a dos ponentes sentados",
        ancho: 1600,
        alto: 1200,
        titulo: "Presentando Otio",
        descripcion:
          "Con mi socio en un encuentro de emprendimiento, presentando el proyecto y preguntando al fundador de Haddock por el suyo y por el emprendimiento en general.",
      },
      {
        src: "/experiencia/otio-mwc.webp",
        alt: "Los dos cofundadores de Otio delante del rótulo luminoso de 4YFN en el Mobile World Congress",
        ancho: 1200,
        alto: 1600,
        titulo: "Mobile World Congress · Barcelona",
        descripcion:
          "En el 4YFN como cofundador de Otio, para dar visibilidad al proyecto y conectar con otros profesionales del sector.",
        encuadre: "50% 76%",
      },
      {
        src: "/experiencia/otio-talent-arena.webp",
        alt: "Ponente en el escenario de Talent Arena, con una pantalla grande detrás",
        ancho: 1200,
        alto: 1600,
        titulo: "Talent Arena · Barcelona",
        descripcion:
          "El mismo día, en la charla de midudev, uno de mis referentes, con quien pudimos hablar personalmente después.",
        encuadre: "50% 54%",
      },
      {
        src: "/experiencia/otio-curso-marketing.webp",
        alt: "Foto de grupo de los asistentes a un curso de marketing en un aula con ordenadores",
        ancho: 900,
        alto: 1600,
        titulo: "Curso de marketing",
        descripcion:
          "Formación a la que fuimos durante el proceso, para aprender a dar a conocer el proyecto y trabajar tanto su marca como nuestra marca personal.",
        encuadre: "50% 60%",
      },
    ],
  },
  {
    periodo: "2023 – 2024",
    puesto: "Desarrollador web",
    empresa: "DigaliX Solutions",
    descripcion:
      "Herramientas internas, como los sistemas de control de actividades con simuladores de carreras, y el backoffice a medida de un juego interactivo del Casino de Barcelona, en el que seguí hasta su entrega.",
    tags: ["Angular", "Node.js", "MySQL"],
  },
];
