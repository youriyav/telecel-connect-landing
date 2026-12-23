import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { LANDING_CONFIG } from './landing.config';
import { VideoCard } from './video-card';

@Component({
  selector: 'app-tutorials',
  imports: [VideoCard],
  template: `
    <section id="tutoriels" class="container-page py-12 md:py-16" aria-labelledby="tutorials-title">
      <h2 id="tutorials-title" class="text-3xl font-extrabold md:text-4xl">Tutoriels</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-3">
        <app-video-card
          title="Télécharger Telecel Connect"
          description="Installez facilement l'application et créez votre compte avec votre numéro."
          icon="download"
          tone="brand"
          [videoUrl]="config.videos.download"
        />
        <app-video-card
          title="Acheter un forfait"
          description="Choisissez et activez votre forfait Internet, voix ou SMS depuis votre mobile."
          icon="package"
          tone="info"
          [videoUrl]="config.videos.buyPackage"
        />
        <app-video-card
          title="Transférer de l'argent"
          description="Envoyez de l'argent rapidement et simplement depuis votre mobile."
          icon="transfer"
          tone="dark"
          [videoUrl]="config.videos.transfer"
        />
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tutorials {
  protected readonly config = inject(LANDING_CONFIG);
}
