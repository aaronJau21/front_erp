import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: 'button[appTogglePassword]',
  exportAs: 'togglePassword',
  host: {
    type: 'button', // que no envíe el formulario
    '(click)': 'toggle()',
    '[attr.aria-pressed]': 'visible()',
    '[attr.aria-label]': "visible() ? 'Ocultar contraseña' : 'Mostrar contraseña'",
  },
})
export class TogglePassword {
  appTogglePassword = input.required<HTMLInputElement>();
  visible = signal(false);

  toggle() {
    this.visible.update((v) => !v);
    this.appTogglePassword().type = this.visible() ? 'text' : 'password';
  }
}
