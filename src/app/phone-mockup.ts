import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Maquette décorative d'un téléphone (aucune donnée réelle : numéro et solde masqués). */
@Component({
  selector: 'app-phone-mockup',
  template: `
    <div
      class="mx-auto flex h-[520px] w-[280px] flex-col rounded-t-[44px] border-[8px] border-b-0 border-surface-dark bg-linear-to-b from-brand via-brand-tint to-surface"
      [class.mini]="mini()"
      role="img"
      aria-label="Aperçu décoratif de l'application Telecel Connect"
    >
      <div class="flex items-center justify-between px-4 pt-4" aria-hidden="true">
        <span class="size-8 rounded-full bg-white/70"></span>
        <span class="rounded-full bg-white px-4 py-1 text-xs font-semibold text-ink">Simple</span>
        <span class="size-8 rounded-full bg-white/70"></span>
      </div>
      @if (!mini()) {
        <p class="mt-3 text-center text-xs font-semibold text-white" aria-hidden="true">
          +236 75 ••• •• 09
        </p>
      }
      <div
        class="mx-3 mt-3 flex items-center justify-between rounded-card bg-ink p-4"
        aria-hidden="true"
      >
        <div class="text-white">
          <p class="text-base font-bold">•••••• F</p>
          @if (mini()) {
            <span class="mt-3 block h-1 w-16 rounded-full bg-brand"></span>
          }
        </div>
        @if (!mini()) {
          <svg
            viewBox="0 0 21 21"
            class="size-[84px] rounded-chip bg-white p-1.5"
            aria-hidden="true"
          >
            <path
              fill="#1a0a0d"
              fill-rule="evenodd"
              d="M1 1h7v7H1zM2 2v5h5V2zM3 3h3v3H3zM13 1h7v7h-7zM14 2v5h5V2zM15 3h3v3h-3zM1 13h7v7H1zM2 14v5h5v-5zM3 15h3v3H3zM10 1h1v2h-1zM9 4h2v1H9zM10 6h1v3h-1zM1 10h2v1H1zM4 9h2v2H4zM7 10h3v1H7zM12 9h2v2h-2zM16 9h1v2h-1zM18 10h2v1h-2zM10 12h2v2h-2zM13 13h1v3h-1zM15 12h3v1h-3zM17 14h3v2h-3zM10 16h1v4h-1zM12 18h3v1h-3zM16 18h1v2h-1zM19 18h1v2h-1z"
            />
          </svg>
        }
      </div>
      <div class="mt-4 grid grid-cols-4 gap-3 px-3" aria-hidden="true">
        @for (i of [1, 2, 3, 4]; track i) {
          <span class="h-14 rounded-control bg-brand-tint"></span>
        }
      </div>
    </div>
  `,
  host: { class: 'block' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhoneMockup {
  readonly mini = input(false);
}
