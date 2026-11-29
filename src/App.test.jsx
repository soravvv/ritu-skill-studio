import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';
import { BENEFITS, HERO, REGISTRATION } from './content/siteContent';

describe('App', () => {
  it('uses semantic landmarks and one h1', () => {
    const { container } = render(<App />);
    expect(container.querySelector('header')).not.toBeNull();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(container.querySelector('main section#benefits')).not.toBeNull();
    expect(container.querySelector('main section#registration')).not.toBeNull();
    expect(container.querySelector('footer')).not.toBeNull();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('links only to anchors that exist, and the hero CTA targets #registration', () => {
    const { container } = render(<App />);
    container.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      expect(href).toMatch(/^#.+/);
      expect(container.querySelector(href)).not.toBeNull();
    });
    const heroCta = container.querySelector('#hero-heading').parentElement.querySelector('a');
    expect(heroCta).toHaveAttribute('href', '#registration');
  });

  it('renders the supplied copy and image alt text with no inline styles', () => {
    const { container } = render(<App />);
    [HERO.eyebrow, HERO.heading, HERO.body, BENEFITS.heading, REGISTRATION.heading,
      REGISTRATION.intro, REGISTRATION.detail, REGISTRATION.formHeading,
      ...BENEFITS.items.flatMap((b) => [b.title, b.body])].forEach((text) => {
      expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    });
    expect(screen.getByAltText(HERO.image.alt)).toHaveAttribute('src', '/assets/hero.svg');
    expect(container.querySelectorAll('[style]')).toHaveLength(0);
  });
});
