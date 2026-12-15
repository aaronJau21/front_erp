import { Directive } from '@angular/core';

@Directive({
  selector: 'table[appTable]',
  host: { class: 'w-full text-left text-sm text-zinc-300 border-separate border-spacing-0' },
})
export class AppTable {}

@Directive({
  selector: 'thead[appThead]',
  host: { class: 'bg-zinc-900/80 text-[11px] font-medium uppercase tracking-wider text-zinc-500' },
})
export class AppThead {}

@Directive({
  selector: 'tr[appTr]',
  host: { class: 'group transition-colors hover:bg-zinc-800/40' },
})
export class AppTr {}

@Directive({
  selector: 'th[appTh]',
  host: { class: 'border-b border-zinc-800 px-5 py-3 font-medium', scope: 'col' },
})
export class AppTh {}

@Directive({
  selector: 'td[appTd]',
  host: { class: 'border-b border-zinc-800/70 px-5 py-3.5 group-last:border-b-0' },
})
export class AppTd {}


export const TABLE_DIRECTIVES = [AppTable, AppThead, AppTr, AppTh, AppTd] as const;