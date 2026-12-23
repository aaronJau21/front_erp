import { Directive } from '@angular/core';

// Mismo estilo que appInput. scheme-dark hace que la lista desplegable nativa salga oscura.
@Directive({
  selector: 'select[appSelect]',
  host: {
    class:
      'block w-full cursor-pointer rounded-lg border border-zinc-600 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 scheme-dark transition-colors hover:border-zinc-400 focus:border-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-400 ' +
      'aria-invalid:border-red-400 aria-invalid:hover:border-red-400 aria-invalid:focus:border-red-400 aria-invalid:focus:outline-red-400',
  },
})
export class AppSelect {}
