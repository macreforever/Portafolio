export type Lang = 'es' | 'en';

export interface UiCopy {
  brand: string;
  navProjects: string;
  navStack: string;
  navContact: string;
  heroTitle: string;
  heroLead: string;
  ctaProjects: string;
  ctaContact: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsLead: string;
  openLink: string;
  noPublicLink: string;
  statusLocal: string;
  statusDemo: string;
  statusGithub: string;
  stackEyebrow: string;
  stackTitle: string;
  stackLead: string;
  stackNet: string;
  stackAngular: string;
  stackMaui: string;
  stackAws: string;
  contactEyebrow: string;
  contactTitle: string;
  contactLead: string;
  writeEmail: string;
  githubSoon: string;
  footerNote: string;
  langEs: string;
  langEn: string;
}

export const UI: Record<Lang, UiCopy> = {
  es: {
    brand: 'Miguel Castañeda',
    navProjects: 'Proyectos',
    navStack: 'Stack',
    navContact: 'Contacto',
    heroTitle: 'Código que conecta API, web y escritorio.',
    heroLead:
      'Portafolio full stack: .NET, Angular y MAUI, más productos web reales en producción.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contacto',
    projectsEyebrow: 'Proyectos',
    projectsTitle: 'Lo que estoy construyendo',
    projectsLead:
      'Sitios en producción y demos locales. Cuando publique más repos, cada fila tendrá su enlace.',
    openLink: 'Abrir →',
    noPublicLink: 'Sin enlace público',
    statusLocal: 'Local',
    statusDemo: 'Demo',
    statusGithub: 'GitHub',
    stackEyebrow: 'Stack',
    stackTitle: 'Con qué trabajo',
    stackLead:
      'El mismo problema resuelto en varias capas: API, interfaz web y app de escritorio.',
    stackNet: 'APIs, validación, auth y Swagger',
    stackAngular: 'Apps web, formularios reactivos, HTTP e interceptores',
    stackMaui: 'MVVM y consumo de APIs en escritorio',
    stackAws: 'Diseño de despliegue: API, RDS, secretos y CORS',
    contactEyebrow: 'Contacto',
    contactTitle: 'Hablemos',
    contactLead: 'Escríbeme o revisa MacreStore. GitHub público llega pronto.',
    writeEmail: 'Escribir correo',
    githubSoon: 'GitHub (próximamente)',
    footerNote: 'Portafolio en Angular',
    langEs: 'Español',
    langEn: 'English',
  },
  en: {
    brand: 'Miguel Castaneda',
    navProjects: 'Projects',
    navStack: 'Stack',
    navContact: 'Contact',
    heroTitle: 'Code that connects API, web, and desktop.',
    heroLead:
      'Full-stack portfolio: .NET, Angular, and MAUI, plus real web products in production.',
    ctaProjects: 'View projects',
    ctaContact: 'Contact',
    projectsEyebrow: 'Projects',
    projectsTitle: 'What I’m building',
    projectsLead:
      'Live sites and local demos. As more repos go public, each row will get its link.',
    openLink: 'Open →',
    noPublicLink: 'No public link',
    statusLocal: 'Local',
    statusDemo: 'Demo',
    statusGithub: 'GitHub',
    stackEyebrow: 'Stack',
    stackTitle: 'What I work with',
    stackLead:
      'The same problem solved across layers: API, web UI, and desktop app.',
    stackNet: 'APIs, validation, auth, and Swagger',
    stackAngular: 'Web apps, reactive forms, HTTP, and interceptors',
    stackMaui: 'MVVM and API consumption on desktop',
    stackAws: 'Deployment design: API, RDS, secrets, and CORS',
    contactEyebrow: 'Contact',
    contactTitle: 'Let’s talk',
    contactLead: 'Email me or check MacreStore. Public GitHub is coming soon.',
    writeEmail: 'Send email',
    githubSoon: 'GitHub (coming soon)',
    footerNote: 'Portfolio in Angular',
    langEs: 'Español',
    langEn: 'English',
  },
};
