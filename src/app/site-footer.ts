import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';

import { Icon, IconName } from './icon';
import { hasLink, LANDING_CONFIG } from './landing.config';
import { StoreButtons } from './store-buttons';

@Component({
  selector: 'app-site-footer',
  imports: [Icon, StoreButtons],
  template: `
    <footer class="on-dark mt-4 bg-ink text-white">
      <div class="container-page py-10">
        <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div class="flex flex-col gap-4 lg:flex-row lg:items-center">
            <p class="text-lg font-bold">Téléchargez l'application Telecel Connect</p>
            <app-store-buttons variant="outline" />
          </div>

          @if (socials().length) {
            <div class="flex items-center gap-4">
              <p class="text-lg font-bold">Retrouvez-nous sur</p>
              <ul class="flex gap-3">
                @for (s of socials(); track s.label) {
                  <li>
                    <a
                      [href]="s.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="grid size-11 place-items-center rounded-full border border-white/70 text-white"
                      [attr.aria-label]="s.label"
                    >
                      <app-icon [name]="s.icon" class="size-5" />
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <p class="mt-8 border-t border-surface-dark pt-6 text-sm text-on-dark">
          © 2026 Telecel Centrafrique. Application développée par EC-INNOV ·
          <a
            href="https://www.ec-innov.com"
            target="_blank"
            rel="noopener noreferrer"
            class="underline"
            >www.ec-innov.com</a
          >
        </p>
      </div>
    </footer>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  private readonly config = inject(LANDING_CONFIG);

  protected readonly socials = computed(() => {
    const { facebook, youtube, instagram, linkedin } = this.config.social;
    const all: { label: string; url: string; icon: IconName }[] = [
      { label: 'Facebook', url: facebook, icon: 'facebook' },
      { label: 'YouTube', url: youtube, icon: 'youtube' },
      { label: 'Instagram', url: instagram, icon: 'instagram' },
      { label: 'LinkedIn', url: linkedin, icon: 'linkedin' },
    ];
    return all.filter((s) => hasLink(s.url));
  });
}
