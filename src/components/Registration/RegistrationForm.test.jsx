import {
  afterEach, beforeEach, describe, expect, it, vi,
} from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegistrationForm from './RegistrationForm';
import { REGISTRATION } from '../../content/siteContent';
import { MESSAGES } from '../../features/registration/validation';

function setup() {
  const user = userEvent.setup();
  render(<RegistrationForm content={REGISTRATION} />);
  return {
    user,
    name: screen.getByLabelText('Full name'),
    email: screen.getByLabelText('Email address'),
    goal: screen.getByLabelText('Learning goal'),
    consent: screen.getByLabelText('I agree to use my details for this registration.'),
    submit: screen.getByRole('button', { name: 'Submit registration' }),
    status: screen.getByRole('status'),
  };
}

describe('RegistrationForm', () => {
  let fetchSpy;
  let errorSpy;
  let warnSpy;

  beforeEach(() => {
    fetchSpy = vi.spyOn(globalThis, 'fetch');
    errorSpy = vi.spyOn(console, 'error');
    warnSpy = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    // No console errors/warnings and no network traffic in any scenario.
    expect(errorSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();
  });

  it('renders labelled, empty controls with the three goals', () => {
    const { name, email, goal, consent, status } = setup();
    expect(name).toHaveValue('');
    expect(email).toHaveAttribute('type', 'email');
    expect(goal).toHaveValue('');
    expect([...goal.options].map((o) => o.text))
      .toEqual(['Choose a learning goal', 'Communication', 'Digital skills', 'Career planning']);
    expect(consent).not.toBeChecked();
    expect(status).toBeEmptyDOMElement();
    expect(screen.getByText('No payment required.')).toBeInTheDocument();
  });

  it('shows all required errors on an empty submit and focuses Full name', async () => {
    const { user, name, email, goal, consent, submit, status } = setup();
    await user.click(submit);
    expect(name).toHaveFocus();
    expect(status).toHaveTextContent('Please fix 4 fields.');
    [[name, MESSAGES.fullName], [email, MESSAGES.email], [goal, MESSAGES.goal],
      [consent, MESSAGES.consent]].forEach(([control, message]) => {
      expect(control).toHaveAttribute('aria-invalid', 'true');
      expect(control).toHaveAccessibleDescription(message);
    });
  });

  it('flags only the email when it is invalid', async () => {
    const { user, name, email, goal, consent, submit } = setup();
    await user.type(name, 'Alex Example');
    await user.type(email, 'alex@example');
    await user.selectOptions(goal, 'Digital skills');
    await user.click(consent);
    await user.click(submit);
    expect(email).toHaveFocus();
    expect(email).toHaveAccessibleDescription(MESSAGES.email);
    expect(name).not.toHaveAttribute('aria-invalid');
  });

  it('shows the consent error when only consent is missing', async () => {
    const { user, name, email, goal, consent, submit, status } = setup();
    await user.type(name, 'Alex Example');
    await user.type(email, 'alex@example.com');
    await user.selectOptions(goal, 'Digital skills');
    await user.click(submit);
    expect(consent).toHaveFocus();
    expect(consent).toHaveAccessibleDescription(MESSAGES.consent);
    expect(status).toHaveTextContent('Please fix 1 field.');
  });

  it('clears a field error as soon as it is corrected', async () => {
    const { user, name, submit } = setup();
    await user.click(submit);
    await user.type(name, 'A');
    expect(name).not.toHaveAttribute('aria-invalid');
    expect(screen.queryByText(MESSAGES.fullName)).not.toBeInTheDocument();
  });

  it('confirms the brief sample, trims the name and clears the message on edit', async () => {
    const { user, name, email, goal, consent, submit, status } = setup();
    await user.type(name, '  Alex Example  ');
    await user.type(email, 'alex@example.com');
    await user.selectOptions(goal, 'Digital skills');
    await user.click(consent);
    await user.click(submit);
    expect(status).toHaveTextContent(REGISTRATION.success);
    expect(name).toHaveValue('Alex Example');

    await user.type(name, '!');
    expect(status).toBeEmptyDOMElement();
  });

  it('submits through Enter with the same validation', async () => {
    const { user, name, status } = setup();
    await user.type(name, '   {Enter}');
    expect(status).toHaveTextContent('Please fix 4 fields.');
    expect(window.localStorage).toHaveLength(0);
    expect(window.sessionStorage).toHaveLength(0);
    expect(document.cookie).toBe('');
  });
});
