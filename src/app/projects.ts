import { Lang } from './i18n';

export type ProjectStatus = 'local' | 'demo' | 'github';

export interface Project {
  name: string;
  blurb: Record<Lang, string>;
  stack: string[];
  status: ProjectStatus;
  href?: string;
}

/** Add projects here. When you have GitHub, set status to 'github' and add href. */
export const PROJECTS: Project[] = [
  {
    name: 'MacreStore',
    blurb: {
      es: 'Tienda en línea de gorras y playeras. Sitio web público hecho con Angular 22.',
      en: 'Online store for caps and tees. Public website built with Angular 22.',
    },
    stack: ['Angular 22', 'TypeScript', 'E‑commerce'],
    status: 'demo',
    href: 'https://www.macrestore.com.mx',
  },
  {
    name: 'TareasApi',
    blurb: {
      es: 'API ASP.NET Core con listado y alta de tareas, validación, CORS, autenticación Bearer y Swagger.',
      en: 'ASP.NET Core API for listing and creating tasks, with validation, CORS, Bearer auth, and Swagger.',
    },
    stack: ['.NET 9', 'ASP.NET Core', 'Swagger'],
    status: 'github',
    href: 'https://github.com/macreforever/TareasApi',
  },
  {
    name: 'TareasWeb',
    blurb: {
      es: 'Cliente Angular que lista y crea tareas contra la API, con formulario reactivo e interceptor de auth.',
      en: 'Angular client that lists and creates tasks against the API, with reactive forms and an auth interceptor.',
    },
    stack: ['Angular', 'RxJS', 'HttpClient'],
    status: 'github',
    href: 'https://github.com/macreforever/TareasWeb',
  },
  {
    name: 'TareasMaui',
    blurb: {
      es: 'App de escritorio .NET MAUI con ViewModel, binding y la misma API para cargar y crear tareas.',
      en: '.NET MAUI desktop app with a ViewModel, bindings, and the same API to load and create tasks.',
    },
    stack: ['.NET MAUI', 'MVVM', 'HttpClient'],
    status: 'github',
    href: 'https://github.com/macreforever/TareasMaui',
  },
];
