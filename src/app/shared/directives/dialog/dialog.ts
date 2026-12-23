import { Directive } from '@angular/core';

// Solo estilos: abrir, cerrar con Esc, atrapar el foco y el fondo los da el <dialog> nativo.
@Directive({
  selector: 'dialog[appDialog]',
  host: {
    class:
      'm-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-100 shadow-lg shadow-black/40 ' +
      'backdrop:bg-black/60 backdrop:backdrop-blur-sm',
  },
})
export class Dialog {}
