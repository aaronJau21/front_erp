import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AppIcon } from '../../../../components/icon/icon';
import { AuthServices } from '../../../../../modules/auth/services/authservices';
import { toast } from 'ngx-sonner';

// Menú de usuario: Popover API nativa (sin JS para abrir/cerrar).
@Component({
  selector: 'app-user-menu',
  imports: [AppIcon],
  host: { class: 'contents' },
  template: `
    <button
      type="button"
      popovertarget="user-menu"
      class="flex items-center gap-2.5 rounded-lg py-1 pl-1 pr-2 transition-colors hover:bg-zinc-800/60 focus-visible:outline-2 focus-visible:outline-indigo-400"
    >
      <span
        class="grid size-8 place-items-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-200 ring-1 ring-zinc-700"
        aria-hidden="true"
      >
        AD
      </span>
      <span class="text-left max-sm:hidden">
        <span class="block text-sm font-medium leading-tight">Administrador</span>
        <span class="block text-xs leading-tight text-zinc-400">admin</span>
      </span>
      <app-icon name="chevron-down" [size]="16" class="text-zinc-400" />
    </button>

    <div
      id="user-menu"
      popover
      class="inset-auto right-4 top-14 m-0 w-56 rounded-xl border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-100 shadow-2xl shadow-black/50 transition-all transition-discrete duration-150 starting:open:-translate-y-1 starting:open:opacity-0"
    >
      <div class="border-b border-zinc-800 px-3 py-2.5">
        <p class="text-sm font-medium">Administrador</p>
        <p class="text-xs text-zinc-400">Sesión activa</p>
      </div>
      <button
        type="button"
        (click)="logout()"
        class="mt-1.5 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-red-400"
      >
        <app-icon name="logout" [size]="18" />
        Cerrar sesión
      </button>
    </div>
  `,
})
export class UserMenu {
  private readonly router = inject(Router);
  private readonly authservices = inject(AuthServices);

  protected logout() {
    this.authservices.logout().subscribe({
      next: () => {
        localStorage.removeItem('token');
        this.router.navigateByUrl('/auth/login');
      },
      error: () => {
        toast.error('Error al querer cerrar Session');
      },
    });
  }
}
