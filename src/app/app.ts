import { Component, computed, effect, signal } from '@angular/core';
import { Lang, UI } from './i18n';
import { PROJECTS, Project, ProjectStatus } from './projects';

const LANG_KEY = 'portafolio-lang';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly projects = PROJECTS;
  readonly lang = signal<Lang>(this.readStoredLang());
  readonly t = computed(() => UI[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      localStorage.setItem(LANG_KEY, lang);
      document.documentElement.lang = lang;
    });
  }

  setLang(lang: Lang) {
    this.lang.set(lang);
  }

  statusLabel(status: ProjectStatus): string {
    const copy = this.t();
    switch (status) {
      case 'demo':
        return copy.statusDemo;
      case 'github':
        return copy.statusGithub;
      default:
        return copy.statusLocal;
    }
  }

  openProject(project: Project) {
    if (project.href) {
      window.open(project.href, '_blank', 'noopener');
    }
  }

  private readStoredLang(): Lang {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' || saved === 'es' ? saved : 'es';
  }
}
