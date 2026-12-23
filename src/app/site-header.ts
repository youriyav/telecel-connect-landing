import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-site-header',
  template: `
    <header class="on-dark sticky top-0 z-20 bg-ink text-white">
      <div class="container-page flex min-h-[72px] items-center justify-between gap-2">
        <a href="#top" class="flex min-h-[44px] items-center gap-3 font-bold text-white">
          <span
            class="grid size-10 place-items-center rounded-chip bg-brand text-xl font-extrabold text-on-brand"
            aria-hidden="true"
            >t</span
          >
          <span class="text-base whitespace-nowrap">Telecel Connect</span>
        </a>

        <nav aria-label="Navigation principale" class="flex items-center gap-2 sm:gap-6">
          <a
            href="#fonctionnalites"
            class="hidden min-h-[44px] items-center text-sm font-medium sm:flex"
          >
            Fonctionnalités
          </a>
          <a href="#tutoriels" class="hidden min-h-[44px] items-center text-sm font-medium sm:flex">
            Tutoriels
          </a>
          <a href="#telecharger" class="btn px-4 bg-brand text-on-brand hover:bg-brand-pressed">
            Télécharger
          </a>
          <button
            type="button"
            class="grid size-11 place-items-center rounded-chip text-white sm:hidden"
            aria-controls="menu-mobile"
            [attr.aria-expanded]="open()"
            aria-label="Menu"
            (click)="open.set(!open())"
          >
            <svg
              viewBox="0 0 24 24"
              class="size-6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>
      </div>

      @if (open()) {
        <div id="menu-mobile" class="border-t border-surface-dark sm:hidden">
          <div class="container-page flex flex-col py-2">
            <a
              href="#fonctionnalites"
              class="flex min-h-[48px] items-center font-medium"
              (click)="open.set(false)"
              >Fonctionnalités</a
            >
            <a
              href="#tutoriels"
              class="flex min-h-[48px] items-center font-medium"
              (click)="open.set(false)"
              >Tutoriels</a
            >
          </div>
        </div>
      }
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteHeader {
  protected readonly open = signal(false);
}
