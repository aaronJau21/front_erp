import { Component, computed, input } from '@angular/core';

// Cada ícono es una lista de trazos sobre una grilla de 24x24 (estilo línea, como Lucide).
const ICONS = {
  dashboard: ['M4 4h6v7H4z', 'M14 4h6v4h-6z', 'M14 12h6v8h-6z', 'M4 15h6v5H4z'],
  reports: ['M4 20h16', 'M7 16v-5', 'M12 16V6', 'M17 16V9'],
  sales: [
    'M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2',
    'M8 20a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
    'M16 20a1 1 0 1 0 2 0a1 1 0 1 0-2 0',
  ],
  purchases: [
    'M3 6h11v10H3z',
    'M14 9h4l3 3v4h-7',
    'M5.5 18.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
    'M15.5 18.5a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
  ],
  inventory: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5', 'M12 12v9'],
  customers: [
    'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7',
    'M2.5 20a6.5 6.5 0 0 1 13 0',
    'M16 4.2a3.5 3.5 0 0 1 0 6.6',
    'M18 14.2a6.5 6.5 0 0 1 3.5 5.8',
  ],
  finance: [
    'M4 6.5A2.5 2.5 0 0 1 6.5 4H18v4',
    'M4 6.5V18a2 2 0 0 0 2 2h14V8H6.5A2.5 2.5 0 0 1 4 6.5',
    'M15.5 14a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0',
  ],
  hr: ['M4 8h16v11H4z', 'M9 8V5h6v3', 'M4 13h16'],
  // credencial: tarjeta con persona y líneas de texto
  roles: [
    'M3 5h18v14H3z',
    'M7 11a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
    'M6 17a3 3 0 0 1 6 0',
    'M14.5 10h4',
    'M14.5 14h3',
  ],
  // llave
  permissions: [
    'M2.5 15.5a5 5 0 1 0 10 0a5 5 0 1 0-10 0',
    'M11 12l9-9',
    'M16 7l3 3',
    'M18.5 4.5l2 2',
  ],
  settings: [
    'M4 6h9',
    'M17 6h3',
    'M15 4v4',
    'M4 12h3',
    'M11 12h9',
    'M9 10v4',
    'M4 18h11',
    'M19 18h1',
    'M17 16v4',
  ],
  search: ['M11 18a7 7 0 1 0 0-14a7 7 0 1 0 0 14', 'M20 20l-4-4'],
  bell: ['M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z', 'M10 20.5a2 2 0 0 0 4 0'],
  sidebar: ['M4 5h16v14H4z', 'M9 5v14'],
  'chevron-down': ['M6 9l6 6 6-6'],
  user: ['M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8', 'M4.5 20a7.5 7.5 0 0 1 15 0'],
  plus: ['M12 5v14', 'M5 12h14'],
  pencil: [
    'M21.17 6.81a1 1 0 0 0-3.98-3.98L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z',
    'M15 5l4 4',
  ],
  trash: [
    'M3 6h18',
    'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6',
    'M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    'M10 11v6',
    'M14 11v6',
  ],
  logout: ['M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3', 'M10 16l-4-4 4-4', 'M6 12h10'],
} as const;

export type IconName = keyof typeof ICONS;

@Component({
  selector: 'app-icon',
  host: { 'aria-hidden': 'true', class: 'inline-flex shrink-0' },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      [attr.width]="size()"
      [attr.height]="size()"
    >
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
})
export class AppIcon {
  name = input.required<IconName>();
  size = input(20);
  protected paths = computed(() => ICONS[this.name()]);
}
