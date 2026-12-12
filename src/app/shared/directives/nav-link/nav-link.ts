import { Directive, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// Link del sidebar: trae RouterLink y RouterLinkActive "de fábrica" (hostDirectives),
// así en la plantilla solo escribes <a appNavLink [routerLink]="...">.
@Directive({
  selector: 'a[appNavLink]',
  hostDirectives: [
    { directive: RouterLink, inputs: ['routerLink'] },
    { directive: RouterLinkActive, inputs: ['routerLinkActiveOptions'] },
  ],
  host: {
    class:
      'group/link flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-400 transition-colors ' +
      'hover:bg-zinc-800/60 hover:text-zinc-100 ' +
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ' +
      'aria-[current=page]:bg-zinc-800/80 aria-[current=page]:text-white aria-[current=page]:shadow-[inset_2px_0_0_var(--color-indigo-400)]',
  },
})
export class AppNavLink {
  constructor() {
    // con esto RouterLinkActive pone aria-current="page" en el link activo;
    // el estilo activo de arriba se engancha a ese atributo.
    inject(RouterLinkActive).ariaCurrentWhenActive = 'page';
  }
}
