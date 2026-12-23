import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PhoneMockup } from './phone-mockup';

@Component({
  selector: 'app-hero',
  imports: [PhoneMockup],
  template: `
    <section class="on-dark overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
      <div class="container-page grid items-end gap-8 pt-12 md:grid-cols-[1.4fr_1fr] md:pt-20">
        <div class="pb-4 md:pb-24">
          <h1
            id="hero-title"
            class="text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span class="block text-brand">Telecel Connect,</span>
            plus fluide, plus rapide, plus simple
          </h1>
          <p class="mt-6 max-w-xl text-lg leading-7 text-on-dark">
            Telecel Money, forfaits, internet et vos services essentiels, réunis au même endroit.
            Biani, biani.
          </p>
        </div>
        <!-- Maquette coupée par le bandeau du dessous. -->
        <div class="h-[360px] overflow-hidden md:h-[480px]">
          <app-phone-mockup />
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
