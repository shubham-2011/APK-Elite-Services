import { routes } from './app.routes';
import { getServiceBySlug } from './shared/service-catalog';

describe('app routes', () => {
  it('registers about and contact pages for SEO navigation', () => {
    expect(routes.some((route) => route.path === 'about')).toBeTrue();
    expect(routes.some((route) => route.path === 'contact')).toBeTrue();
  });

  it('does not shadow services/:slug with parameterless -pune service routes', () => {
    const shadowed = [
      'services/sofa-cleaning-pune',
      'services/office-cleaning-pune',
      'services/post-construction-cleaning-pune'
    ];
    for (const path of shadowed) {
      expect(routes.some((route) => route.path === path)).toBeFalse();
    }
    expect(routes.some((route) => route.path === 'services/:slug')).toBeTrue();
    expect(getServiceBySlug('sofa-cleaning-pune')?.slug).toBe('sofa-cleaning');
    expect(getServiceBySlug('office-cleaning-pune')?.slug).toBe('office-cleaning');
    expect(getServiceBySlug('post-construction-cleaning-pune')?.slug).toBe('post-construction-cleaning');
  });
});
