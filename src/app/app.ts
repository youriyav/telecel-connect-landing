import { ChangeDetectionStrategy, Component } from '@angular/core';

import { FeatureCards } from './feature-cards';
import { Hero } from './hero';
import { SecurityBlock } from './security-block';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';
import { StoreBanner } from './store-banner';
import { Tutorials } from './tutorials';

@Component({
  selector: 'app-root',
  imports: [SiteHeader, Hero, StoreBanner, FeatureCards, SecurityBlock, Tutorials, SiteFooter],
  template: `
    <a
      href="#contenu"
      class="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:p-3 focus:text-ink"
    >
      Aller au contenu
    </a>
    <div id="top"></div>
    <app-site-header />
    <main id="contenu">
      <app-hero />
      <app-store-banner />
      <app-feature-cards />
      <app-security-block />
      <app-tutorials />
    </main>
    <app-site-footer />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
