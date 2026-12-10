export const idiomas = ["es", "en", "ca"] as const;
export type Idioma = (typeof idiomas)[number];
export const idiomaPorDefecto: Idioma = "es";

/** Texto en los tres idiomas. */
export type T = Record<Idioma, string>;

export const nombreIdioma: Record<Idioma, string> = {
  es: "Español",
  en: "English",
  ca: "Català",
};

export const locale: Record<Idioma, string> = {
  es: "es-ES",
  en: "en-GB",
  ca: "ca-ES",
};

export function idiomaDeUrl(url: URL): Idioma {
  const [, primero] = url.pathname.split("/");
  return (idiomas as readonly string[]).includes(primero)
    ? (primero as Idioma)
    : idiomaPorDefecto;
}

export function rutaIdioma(idioma: Idioma): string {
  return idioma === idiomaPorDefecto ? "/" : `/${idioma}/`;
}

export const ui = {
  saltar: {
    es: "Saltar al contenido",
    en: "Skip to content",
    ca: "Salta al contingut",
  },
  cambiarTema: { es: "Cambiar tema", en: "Toggle theme", ca: "Canvia el tema" },
  cambiarIdioma: { es: "Idioma", en: "Language", ca: "Idioma" },
  hablemos: { es: "Hablemos", en: "Let's talk", ca: "Parlem" },
  disponible: {
    es: "Disponible para nuevos proyectos",
    en: "Available for new projects",
    ca: "Disponible per a nous projectes",
  },
  verProyectos: {
    es: "Ver proyectos",
    en: "See projects",
    ca: "Veure projectes",
  },
  sobreMi: { es: "Sobre mí", en: "About me", ca: "Sobre mi" },
  fotoDe: { es: "Foto de", en: "Photo of", ca: "Foto de" },
  experiencia: { es: "Experiencia", en: "Experience", ca: "Experiència" },
  experienciaTitulo: {
    es: "Dónde he trabajado.",
    en: "Where I've worked.",
    ca: "On he treballat.",
  },
  experienciaSub: {
    es: "Software en producción.",
    en: "Software in production.",
    ca: "Programari en producció.",
  },
  verFotos: { es: "Ver fotos", en: "See photos", ca: "Veure fotos" },
  ocultarFotos: { es: "Ocultar fotos", en: "Hide photos", ca: "Amagar fotos" },
  proyectos: { es: "Proyectos", en: "Projects", ca: "Projectes" },
  proyectosTitulo: {
    es: "Cosas que he construido.",
    en: "Things I've built.",
    ca: "Coses que he construït.",
  },
  proyectosSub: {
    es: "Proyectos propios.",
    en: "Personal projects.",
    ca: "Projectes propis.",
  },
  verMas: { es: "Ver más", en: "See more", ca: "Veure'n més" },
  verMenos: { es: "Ver menos", en: "See less", ca: "Veure'n menys" },
  stackTitulo: {
    es: "Las herramientas del día a día.",
    en: "My everyday tools.",
    ca: "Les eines del dia a dia.",
  },
  stackSub: {
    es: "En evolución constante.",
    en: "Always evolving.",
    ca: "En evolució constant.",
  },
  contacto: { es: "Contacto", en: "Contact", ca: "Contacte" },
  contactoTitulo: { es: "Hablemos.", en: "Let's talk.", ca: "Parlem." },
  contactoSub: {
    es: "¿Tienes un proyecto en mente o quieres saludar?",
    en: "Have a project in mind or just want to say hi?",
    ca: "Tens un projecte en ment o vols saludar?",
  },
  hoy: { es: "hoy", en: "present", ca: "avui" },
  introVideo: {
    es: "Vídeo de presentación: Marc Marqués, ingeniero de software full-stack, y sus proyectos NTC DMS, Kurious y SetLift.",
    en: "Intro video: Marc Marqués, full-stack software engineer, and his projects NTC DMS, Kurious and SetLift.",
    ca: "Vídeo de presentació: Marc Marqués, enginyer de programari full-stack, i els seus projectes NTC DMS, Kurious i SetLift.",
  },
  pausarVideo: { es: "Pausar el vídeo", en: "Pause the video", ca: "Posa en pausa el vídeo" },
  reproducirVideo: { es: "Reproducir el vídeo", en: "Play the video", ca: "Reprodueix el vídeo" },
} satisfies Record<string, T>;
