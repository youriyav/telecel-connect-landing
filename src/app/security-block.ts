import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Icon } from './icon';

@Component({
  selector: 'app-security-block',
  imports: [Icon],
  template: `
    <section class="container-page" aria-labelledby="security-title">
      <div
        class="on-dark grid gap-8 rounded-card bg-ink p-8 text-white lg:grid-cols-2 lg:items-center"
      >
        <div class="flex items-start gap-5">
          <span
            class="grid size-14 shrink-0 place-items-center rounded-chip bg-brand text-on-brand"
          >
            <app-icon name="shield" />
          </span>
          <div>
            <h2 id="security-title" class="text-2xl leading-8 font-bold">Sécurité d'abord</h2>
            <p class="mt-3 leading-7 text-on-dark">
              Votre code secret Telecel Money n'est jamais saisi dans l'application ni enregistré.
              Chaque appareil est lié à votre compte et chaque opération est protégée.
            </p>
          </div>
        </div>
        <ul class="grid gap-3 sm:grid-cols-2">
          @for (item of items; track item.title) {
            <li class="rounded-control bg-surface-dark p-4 first:sm:col-span-1 last:sm:col-span-2">
              <h3 class="font-bold">{{ item.title }}</h3>
              <p class="mt-1 text-sm leading-5 text-on-dark">{{ item.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityBlock {
  protected readonly items = [
    { title: 'Biométrie', text: "Empreinte ou visage pour ouvrir l'application." },
    { title: 'Mode hors ligne', text: 'Vos données essentielles, même sans réseau.' },
    { title: 'Fidélité Gold', text: 'Gagnez des points à chaque usage.' },
  ];
}
