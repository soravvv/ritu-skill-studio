import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navbar from './Navbar';
import { BRAND, NAV_LINKS } from '../../content/siteContent';

describe('Navbar', () => {
  it('opens with the Menu button and closes with Escape, returning focus', async () => {
    const user = userEvent.setup();
    render(<Navbar brand={BRAND} links={NAV_LINKS} />);
    const toggle = screen.getByRole('button', { name: 'Menu' });
    const list = document.getElementById(toggle.getAttribute('aria-controls'));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(list).toHaveAttribute('data-open', 'true');

    await user.tab();
    expect(screen.getByRole('link', { name: 'Benefits' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  it('closes after a link is chosen', async () => {
    const user = userEvent.setup();
    render(<Navbar brand={BRAND} links={NAV_LINKS} />);
    const toggle = screen.getByRole('button', { name: 'Menu' });
    await user.click(toggle);
    await user.click(screen.getByRole('link', { name: 'Register interest' }));
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
