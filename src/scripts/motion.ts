import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-copy > *, .hero-figure', {
      y: 12, duration: .68, stagger: .08, ease: 'power2.out', clearProps: 'transform',
    });
    for (const heading of gsap.utils.toArray<HTMLElement>('.section-heading')) {
      gsap.from(heading, {
        y: 15, duration: .62, ease: 'power2.out', clearProps: 'transform',
        scrollTrigger: { trigger: heading, start: 'top 96%', once: true },
      });
    }
  });

  const panel = document.querySelector<HTMLElement>('[data-blueprint]');
  if (!panel) return;
  media.add('(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    let active = true;
    let dispose: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      void import('./blueprint').then(({ mountBlueprint }) => {
        if (active) dispose = mountBlueprint(panel);
      }).catch(() => {
        // The grid and neighborhood reference remain visible if 3D is unavailable.
      });
    }, { rootMargin: '160px' });
    observer.observe(panel);
    return () => {
      active = false;
      observer.disconnect();
      dispose?.();
    };
  });
}
