import { InjectionToken } from '@angular/core';

/**
 * Configuration éditable de la landing. Un lien vide (ou « # ») est considéré comme absent :
 * le bouton ou la vignette correspondante se masque / se désactive proprement.
 */
export interface LandingConfig {
  readonly appStoreUrl: string;
  readonly googlePlayUrl: string;
  readonly social: {
    readonly facebook: string;
    readonly youtube: string;
    readonly instagram: string;
    readonly linkedin: string;
  };
  readonly videos: {
    readonly download: string;
    readonly buyPackage: string;
    readonly transfer: string;
  };
  readonly contactEmail: string;
}

/** À remplir au fil de la publication (liens des stores, réseaux, vidéos). */
export const landingConfig: LandingConfig = {
  appStoreUrl: '',
  googlePlayUrl: '',
  social: { facebook: '', youtube: '', instagram: '', linkedin: '' },
  videos: { download: '', buyPackage: '', transfer: '' },
  contactEmail: '',
};

export const LANDING_CONFIG = new InjectionToken<LandingConfig>('LANDING_CONFIG', {
  providedIn: 'root',
  factory: () => landingConfig,
});

/** Vrai si l'URL est exploitable (non vide, différente du placeholder « # »). */
export function hasLink(url: string | null | undefined): url is string {
  const value = (url ?? '').trim();
  return value !== '' && value !== '#';
}
