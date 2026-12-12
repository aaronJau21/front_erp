import { Directive } from '@angular/core';

@Directive({
  selector: 'button[appButton]',
  host: {
    class:
      'inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 active:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-50',
  },
})
export class AppButton {}
