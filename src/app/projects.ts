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
      es: 'API ASP.NET Core en AWS Elastic Beanstalk: tareas, validación, CORS, Bearer y Swagger en vivo.',
      en: 'ASP.NET Core API on AWS Elastic Beanstalk: tasks, validation, CORS, Bearer auth, and live Swagger.',
    },
    stack: ['.NET 9', 'ASP.NET Core', 'Swagger', 'AWS'],
    status: 'demo',
    href: 'http://tareasapi-env.eba-m3zxhbnx.us-east-2.elasticbeanstalk.com/swagger/index.html',
  },
  {
    name: 'TareasWeb',
    blurb: {
      es: 'Cliente Angular en AWS Amplify: lista y crea tareas contra la API, con formulario reactivo e interceptor.',
      en: 'Angular client on AWS Amplify: lists and creates tasks against the API, with reactive forms and an interceptor.',
    },
    stack: ['Angular', 'RxJS', 'HttpClient', 'AWS Amplify'],
    status: 'demo',
    href: 'https://master.d2ho0lrhmqiju2.amplifyapp.com/',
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
