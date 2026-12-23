import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName =
  | 'navigation'
  | 'transfer'
  | 'package'
  | 'grid'
  | 'shield'
  | 'home'
  | 'card'
  | 'download'
  | 'history'
  | 'play'
  | 'phone'
  | 'facebook'
  | 'youtube'
  | 'instagram'
  | 'linkedin';

/** Tracés (grille 24, trait 2, coins arrondis), rendus en SVG inline. */
const PATHS: Record<IconName, string> = {
  navigation: 'M3 11 22 2l-9 19-2-8-8-2Z',
  transfer: 'M17 3l4 4-4 4M21 7H8M7 21l-4-4 4-4M3 17h13',
  package: 'M21 8 12 3 3 8v8l9 5 9-5V8ZM3.3 7.7 12 12.5l8.7-4.8M12 22V12.5',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM9 12l2 2 4-4',
  home: 'M4 11 12 4l8 7v9H4v-9Z',
  card: 'M3 6h18v12H3zM3 10h18',
  download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',
  play: 'M8 5v14l11-7L8 5Z',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1ZM11 18h2',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8Z',
  youtube: 'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8ZM10 9l5 3-5 3V9Z',
  instagram:
    'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.5 6.5h.01',
  linkedin:
    'M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h4v2c1-1.5 2.5-2.3 4.3-2.3 3 0 3.7 2 3.7 4.8V20h-4v-6c0-1.5-.3-2.5-1.8-2.5S14 12.6 14 14v6h-4V9Z',
};

@Component({
  selector: 'app-icon',
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      class="size-full"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
  host: { class: 'inline-block size-6 shrink-0' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly path = computed(() => PATHS[this.name()]);
}
