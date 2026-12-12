import { Directive } from '@angular/core';

@Directive({
  selector: 'label[appLabel]',
  host: {
    class: 'mb-1.5 block text-sm font-medium text-zinc-300',
  },
})
export class AppLabel {}
