import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoCard } from './video-card';

describe('VideoCard', () => {
  let fixture: ComponentFixture<VideoCard>;
  const el = () => fixture.nativeElement as HTMLElement;

  function create(videoUrl?: string): void {
    fixture = TestBed.createComponent(VideoCard);
    fixture.componentRef.setInput('title', 'Acheter un forfait');
    fixture.componentRef.setInput('description', 'Description');
    fixture.componentRef.setInput('icon', 'package');
    if (videoUrl !== undefined) fixture.componentRef.setInput('videoUrl', videoUrl);
    fixture.detectChanges();
  }

  it('sans URL : badge « Bientôt disponible » et bouton de lecture désactivé', () => {
    create();
    expect(el().textContent).toContain('Bientôt disponible');
    expect(el().querySelector('button')?.disabled).toBeTrue();
    expect(el().querySelector('a')).toBeNull();
  });

  it('avec « # » : traité comme absent', () => {
    create('#');
    expect(el().textContent).toContain('Bientôt disponible');
  });

  it('avec URL : lien de lecture actif, sans badge', () => {
    create('https://example.org/video');
    const link = el().querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://example.org/video');
    expect(el().querySelector('button')).toBeNull();
    expect(el().textContent).not.toContain('Bientôt disponible');
  });
});
