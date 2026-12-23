import { ChangeDetectionStrategy, Component } from '@angular/core';

import { Icon } from './icon';
import { PhoneMockup } from './phone-mockup';

@Component({
  selector: 'app-feature-cards',
  imports: [Icon, PhoneMockup],
  template: `
    <section
      id="fonctionnalites"
      class="container-page py-12 md:py-16"
      aria-labelledby="features-title"
    >
      <h2 id="features-title" class="sr-only">Fonctionnalités</h2>

      <div class="grid gap-6 lg:grid-cols-[1fr_1.8fr]">
        <!-- a. Navigation -->
        <article class="flex min-h-[400px] flex-col rounded-card bg-page p-8">
          <div class="flex items-start gap-4">
            <span
              class="grid size-14 shrink-0 place-items-center rounded-chip bg-brand text-on-brand"
            >
              <app-icon name="navigation" />
            </span>
            <h3 class="text-2xl leading-8 font-bold">Navigation<br />plus fluide</h3>
          </div>
          <p class="mt-4 text-fg-2">
            Trouvez rapidement ce que vous cherchez grâce à une navigation simple et intuitive.
          </p>
          <div class="mt-auto flex items-end gap-3 pt-8" aria-hidden="true">
            <span
              class="grid size-20 place-items-center rounded-control bg-surface text-brand shadow-1"
            >
              <app-icon name="home" />
            </span>
            <span
              class="mb-6 grid size-20 place-items-center rounded-control bg-surface text-brand shadow-1"
            >
              <app-icon name="grid" />
            </span>
            <span
              class="mb-10 grid size-20 place-items-center rounded-control bg-surface text-brand shadow-1"
            >
              <app-icon name="card" />
            </span>
          </div>
        </article>

        <!-- b. Telecel Money -->
        <article
          class="relative flex min-h-[400px] flex-col overflow-hidden rounded-card bg-page p-8"
        >
          <div class="flex items-start gap-4">
            <span
              class="grid size-14 shrink-0 place-items-center rounded-chip bg-brand text-on-brand"
            >
              <app-icon name="transfer" />
            </span>
            <h3 class="text-2xl leading-8 font-bold">Telecel Money<br />simplifié</h3>
          </div>
          <p class="mt-4 max-w-md text-fg-2">
            Transférez, payez, recevez et suivez toutes vos transactions en quelques clics.
          </p>
          <ul class="mt-auto grid grid-cols-2 gap-3 pt-8 sm:grid-cols-4 md:max-w-[56%]">
            @for (action of moneyActions; track action.label) {
              <li class="flex flex-col items-center gap-2 text-sm font-medium">
                <span
                  class="grid size-[72px] place-items-center rounded-control bg-surface text-brand shadow-1"
                  aria-hidden="true"
                >
                  <app-icon [name]="action.icon" />
                </span>
                {{ action.label }}
              </li>
            }
          </ul>
          <div
            class="pointer-events-none absolute right-8 -bottom-2 hidden h-[300px] w-[280px] overflow-hidden md:block"
          >
            <app-phone-mockup [mini]="true" />
          </div>
        </article>

        <!-- c. Forfaits -->
        <article class="flex flex-col rounded-card bg-page p-8 lg:col-span-1">
          <div class="flex items-start gap-4">
            <span
              class="grid size-14 shrink-0 place-items-center rounded-chip bg-brand text-on-brand"
            >
              <app-icon name="package" />
            </span>
            <h3 class="self-center text-2xl leading-8 font-bold">Boutique de forfaits</h3>
          </div>
          <p class="mt-4 text-fg-2">
            Internet, voix, SMS, mixte, international : choisissez votre forfait, par exemple KODE
            RO WANDE ou KETE NGUERE, et activez-le en un geste. Suivez votre consommation en direct.
          </p>
          <ul class="mt-auto space-y-3 pt-8" aria-hidden="true">
            @for (bar of bars; track bar.label) {
              <li class="flex items-center gap-4 text-sm font-semibold">
                <span class="w-16">{{ bar.label }}</span>
                <span class="h-2 flex-1 rounded-full bg-line">
                  <span class="block h-2 rounded-full bg-brand" [style.width.%]="bar.value"></span>
                </span>
              </li>
            }
          </ul>
        </article>

        <!-- d. Services -->
        <article class="flex flex-col rounded-card bg-page p-8">
          <div class="flex items-start gap-4">
            <span
              class="grid size-14 shrink-0 place-items-center rounded-chip bg-brand text-on-brand"
            >
              <app-icon name="grid" />
            </span>
            <h3 class="text-2xl leading-8 font-bold">Vos services<br />plus proches</h3>
          </div>
          <p class="mt-4 text-fg-2">
            Payez vos factures, vos abonnements et vos achats directement depuis Telecel Connect.
          </p>
          <ul class="mt-6 flex flex-wrap gap-3">
            @for (service of services; track service) {
              <li class="rounded-full bg-surface px-4 py-3 text-sm font-medium shadow-1">
                {{ service }}
              </li>
            }
          </ul>
        </article>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureCards {
  protected readonly moneyActions = [
    { label: 'Transférer', icon: 'transfer' },
    { label: 'Payer', icon: 'card' },
    { label: 'Recevoir', icon: 'download' },
    { label: 'Historique', icon: 'history' },
  ] as const;

  /** Valeurs décoratives (illustration), pas des données réelles. */
  protected readonly bars = [
    { label: 'Internet', value: 65 },
    { label: 'Appels', value: 38 },
    { label: 'SMS', value: 82 },
  ];

  protected readonly services = [
    'Électricité ENERCA',
    'Eau SODECA',
    'Canal+ · StarTimes',
    'Frais scolaires',
    'Paiement en boutique',
    'Assurance',
  ];
}
