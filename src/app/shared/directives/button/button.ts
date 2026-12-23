import { Directive, computed, input } from '@angular/core';

const VARIANTS = {
  primary:
    'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 focus-visible:outline-indigo-400',
  success:
    'bg-green-700 hover:bg-green-600 active:bg-green-800 focus-visible:outline-green-400',
  secondary:
    'bg-zinc-800 hover:bg-zinc-700 active:bg-zinc-800 focus-visible:outline-zinc-400',
} as const;

@Directive({
  selector: 'button[appButton]',
  host: {
    class:
      'cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
    '[class]': 'variantClass()',
  },
})
export class AppButton {
  variant = input<keyof typeof VARIANTS>('primary');
  protected variantClass = computed(() => VARIANTS[this.variant()]);
}
