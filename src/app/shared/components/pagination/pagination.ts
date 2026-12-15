import { Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'app-pagination',
  template: `
    <nav
      aria-label="Paginación"
      class="flex items-center justify-between gap-4 py-3 text-sm text-zinc-400"
    >
      <p aria-live="polite">
        Página {{ page() }} de {{ totalPages() }} · {{ total() }} registros
      </p>
      <div class="flex gap-2">
        <button type="button" [class]="btn" [disabled]="page() <= 1" (click)="page.set(page() - 1)">
          Anterior
        </button>
        <button
          type="button"
          [class]="btn"
          [disabled]="page() >= totalPages()"
          (click)="page.set(page() + 1)"
        >
          Siguiente
        </button>
      </div>
    </nav>
  `,
})
export class Pagination {
  page = model(1);
  total = input.required<number>();
  pageSize = input(10);

  totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize())));

  protected readonly btn =
    'rounded-lg border border-zinc-600 px-3 py-1.5 text-zinc-200 transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-50';
}
