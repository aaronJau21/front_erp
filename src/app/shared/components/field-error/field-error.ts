import { Component, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

// Muestra el primer error de un campo cuando ya fue tocado.
// El id se pone en la etiqueta para enlazarlo con aria-describedby desde el input.
@Component({
  selector: 'app-field-error',
  template: `
    @if (field()().touched() && field()().invalid()) {
      <p class="mt-1.5 text-xs text-red-400">{{ field()().errors()[0].message }}</p>
    }
  `,
})
export class FieldError {
  field = input.required<FieldTree<string>>();
}
