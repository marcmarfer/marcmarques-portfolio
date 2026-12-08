import type { T } from "../i18n/ui";

// Datos personales. Se usan en toda la web — edita aquí.
export const site = {
  nombre: "Marc Marqués",
  // Nombre completo, por si lo quieres en algún sitio
  nombreCompleto: "Marc Marqués Fernández",
  rol: {
    es: "Ingeniero de software",
    en: "Software engineer",
    ca: "Enginyer de programari",
  } as T,
  // Ciudad: se muestra en la barra superior y en "Sobre mí".
  ciudad: "Barcelona",
  // Frase del hero (se parte en dos: la primera en gris, el resto en negro).
  claimLead: {
    es: "Ingeniero de software full-stack.",
    en: "Full-stack software engineer.",
    ca: "Enginyer de programari full-stack.",
  } as T,
  claimMain: {
    es: "Construyo productos web y automatizaciones con IA, de la idea a {producción}.",
    en: "I build web products and AI automations, from idea to {production}.",
    ca: "Construeixo productes web i automatitzacions amb IA, de la idea a {producció}.",
  } as T,
  descripcion: {
    es: "Marc Marqués, ingeniero de software full-stack en Barcelona. Productos web y automatizaciones con IA, de la idea a producción.",
    en: "Marc Marqués, full-stack software engineer in Barcelona. Web products and AI automations, from idea to production.",
    ca: "Marc Marqués, enginyer de programari full-stack a Barcelona. Productes web i automatitzacions amb IA, de la idea a producció.",
  } as T,
  disponible: true,
  experiencia: {
    es: "Más de 3 años de experiencia",
    en: "3+ years of experience",
    ca: "Més de 3 anys d'experiència",
  } as T,
  email: "hola@marcmarques.com",
  redes: {
    github: "https://github.com/marcmarfer",
    linkedin: "https://www.linkedin.com/in/marc-marques-fernandez",
  },
};

export type Site = typeof site;
