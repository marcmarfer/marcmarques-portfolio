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
        src: "/experiencia/otio-mwc.webp",
        alt: "Los dos cofundadores de Otio delante del rótulo luminoso de 4YFN en el Mobile World Congress",
        ancho: 600,
        alto: 800,
        titulo: "Mobile World Congress · Barcelona",
        descripcion:
          "En el 4YFN como cofundador de Otio, para dar visibilidad al proyecto y conectar con otros profesionales del sector.",
        encuadre: "50% 74%",
      },
      {
        src: "/experiencia/otio-ceba.webp",
        alt: "Sala llena de asistentes escuchando a dos ponentes en un encuentro de emprendimiento del CEBA",
        ancho: 800,
        alto: 598,
        titulo: "Encuentros de emprendimiento en el CEBA",
        descripcion:
          "Encuentros con fundadores y perfiles sénior del ecosistema, donde presenté Otio y aprendí sobre validación de producto y ventas.",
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
