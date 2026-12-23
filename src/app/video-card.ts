import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Icon, IconName } from './icon';
import { hasLink } from './landing.config';

export type VideoTone = 'brand' | 'info' | 'dark';

const TONES: Record<VideoTone, { thumb: string; icon: string }> = {
  brand: { thumb: 'bg-brand-tint', icon: 'bg-white text-brand' },
  info: { thumb: 'bg-info-tint', icon: 'bg-white text-info' },
  dark: { thumb: 'bg-surface-dark', icon: 'bg-brand text-on-brand' },
};

/** Carte vidéo : sans URL, affiche « Bientôt disponible » et désactive le bouton de lecture. */
@Component({
  selector: 'app-video-card',
  imports: [Icon],
  template: `
    <article class="on-dark overflow-hidden rounded-card bg-ink text-white">
      <div class="relative grid h-[200px] place-items-center" [class]="classes().thumb">
        <span
          class="grid size-[88px] place-items-center rounded-card"
          [class]="classes().icon"
          aria-hidden="true"
        >
          <app-icon [name]="icon()" class="size-9" />
        </span>

        @if (available()) {
          <a
            [href]="videoUrl()"
            target="_blank"
            rel="noopener noreferrer"
            class="absolute bottom-4 left-4 grid size-14 place-items-center rounded-full bg-ink text-white"
            [attr.aria-label]="'Lire la vidéo : ' + title()"
          >
            <app-icon name="play" class="size-6" />
          </a>
        } @else {
          <button
            type="button"
            disabled
            class="absolute bottom-4 left-4 grid size-14 cursor-not-allowed place-items-center rounded-full bg-ink text-white"
            [attr.aria-label]="'Lecture indisponible : ' + title()"
          >
            <app-icon name="play" class="size-6" />
          </button>
          <span
            class="absolute right-4 bottom-4 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white"
          >
            Bientôt disponible
          </span>
        }
      </div>
      <div class="p-6">
        <h3 class="text-xl leading-7 font-bold">{{ title() }}</h3>
        <p class="mt-2 text-sm leading-5 text-on-dark">{{ description() }}</p>
      </div>
    </article>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoCard {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly icon = input.required<IconName>();
  readonly tone = input<VideoTone>('brand');
  /** URL de la vidéo ; vide ou « # » : carte « Bientôt disponible ». */
  readonly videoUrl = input('');

  protected readonly classes = computed(() => TONES[this.tone()]);
  protected readonly available = computed(() => hasLink(this.videoUrl()));
}
