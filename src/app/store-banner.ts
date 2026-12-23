import { ChangeDetectionStrategy, Component } from '@angular/core';

import { StoreButtons } from './store-buttons';

@Component({
  selector: 'app-store-banner',
  imports: [StoreButtons],
  template: `
    <section id="telecharger" class="on-brand bg-brand text-white" aria-labelledby="banner-title">
      <div
        class="container-page flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center"
      >
        <h2
          id="banner-title"
          class="max-w-xl text-2xl leading-8 font-bold md:text-[28px] md:leading-9"
        >
          Simplifiez votre quotidien en téléchargeant l'application Telecel Connect
        </h2>
        <app-store-buttons variant="banner" />
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StoreBanner {}
