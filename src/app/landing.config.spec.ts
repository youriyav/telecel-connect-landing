import { hasLink, landingConfig } from './landing.config';

describe('landing.config', () => {
  it('considère vide, espaces, « # », null et undefined comme absents', () => {
    expect(hasLink('')).toBeFalse();
    expect(hasLink('   ')).toBeFalse();
    expect(hasLink('#')).toBeFalse();
    expect(hasLink(null)).toBeFalse();
    expect(hasLink(undefined)).toBeFalse();
  });

  it('accepte une URL renseignée', () => {
    expect(hasLink('https://example.org/app')).toBeTrue();
  });

  it('livre par défaut une config sans aucun lien actif', () => {
    const urls = [
      landingConfig.appStoreUrl,
      landingConfig.googlePlayUrl,
      ...Object.values(landingConfig.social),
      ...Object.values(landingConfig.videos),
    ];
    expect(urls.some((u) => hasLink(u))).toBeFalse();
  });
});
