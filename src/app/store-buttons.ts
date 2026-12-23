import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { Icon } from './icon';
import { hasLink, LANDING_CONFIG } from './landing.config';

/**
 * Boutons App Store / Google Play. Sans lien configuré, le bouton reste affiché mais désactivé
 * (aria-disabled, pas de navigation) : aucune cassure visuelle, aucun lien mort.
 */
@Component({
  selector: 'app-store-buttons',
  imports: [Icon],
  template: `
    <div class="flex flex-wrap items-center gap-3">
      @for (store of stores(); track store.id) {
        @if (store.url) {
          <a
            [href]="store.url"
            target="_blank"
            rel="noopener noreferrer"
            [class]="store.classes"
            [attr.aria-label]="store.label"
          >
            <app-icon [name]="store.icon" />
            <span class="text-left leading-tight">
              <span class="block text-xs font-medium">{{ store.small }}</span>
              <span class="block text-base font-bold">{{ store.big }}</span>
            </span>
          </a>
        } @else {
          <span
            [class]="store.classes + ' cursor-not-allowed opacity-70'"
            role="link"
            aria-disabled="true"
            [attr.aria-label]="store.label + ' (bientôt disponible)'"
          >
            <app-icon [name]="store.icon" />
            <span class="text-left leading-tight">
              <span class="block text-xs font-medium">{{ store.small }}</span>
              <span class="block text-base font-bold">{{ store.big }}</span>
            </span>
          </span>
        }
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreButtons {
  private readonly config = inject(LANDING_CONFIG);
  /** `banner` : sur fond rouge ; `outline` : sur fond sombre (pied de page). */
  readonly variant = input<'banner' | 'outline'>('banner');

  protected readonly stores = computed(() => {
    const base = 'inline-flex min-h-[56px] items-center gap-3 rounded-control px-5 ';
    const banner = this.variant() === 'banner';
    const light = base + (banner ? 'bg-white text-ink' : 'border border-white/70 text-white');
    const dark = base + (banner ? 'bg-ink text-white' : 'border border-white/70 text-white');
    return [
      {
        id: 'appstore',
        url: hasLink(this.config.appStoreUrl) ? this.config.appStoreUrl : null,
        icon: 'phone' as const,
        small: 'Télécharger dans',
        big: "l'App Store",
        label: "Télécharger dans l'App Store",
        classes: light,
      },
      {
        id: 'googleplay',
        url: hasLink(this.config.googlePlayUrl) ? this.config.googlePlayUrl : null,
        icon: 'play' as const,
        small: 'Disponible sur',
        big: 'Google Play',
        label: 'Disponible sur Google Play',
        classes: dark,
      },
    ];
  });
}
