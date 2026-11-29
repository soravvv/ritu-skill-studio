import { describe, expect, it } from 'vitest';
import {
  EMPTY_VALUES, MESSAGES, isValidEmail, normalise, validateAll, validateField,
} from './validation';

const VALID = {
  fullName: 'Alex Example', email: 'alex@example.com', goal: 'Digital skills', consent: true,
};

describe('validateAll', () => {
  it('accepts the brief sample', () => {
    expect(validateAll(VALID)).toEqual({});
  });

  it('reports every required field when empty', () => {
    expect(validateAll(EMPTY_VALUES)).toEqual({
      fullName: MESSAGES.fullName,
      email: MESSAGES.email,
      goal: MESSAGES.goal,
      consent: MESSAGES.consent,
    });
  });
});

describe('field rules', () => {
  it('trims the name', () => {
    expect(validateField('fullName', '   ')).toBe(MESSAGES.fullName);
    expect(validateField('fullName', '  Alex  ')).toBe('');
  });

  it.each([
    'alex@example.com', 'Alex.Example+ws@Mail.Example.co.uk', '  alex@example.com  ',
  ])('accepts email %j', (value) => {
    expect(isValidEmail(value)).toBe(true);
  });

  it.each([
    '', 'alex', 'alex@', 'alex@example', 'alex @example.com', 'alex@@example.com', 'alex@example..com',
  ])('rejects email %j', (value) => {
    expect(validateField('email', value)).toBe(MESSAGES.email);
  });

  it('requires one of the three learning goals', () => {
    expect(validateField('goal', '')).toBe(MESSAGES.goal);
    expect(validateField('goal', 'Other')).toBe(MESSAGES.goal);
    ['Communication', 'Digital skills', 'Career planning'].forEach((goal) => {
      expect(validateField('goal', goal)).toBe('');
    });
  });

  it('requires consent to be ticked', () => {
    expect(validateField('consent', false)).toBe(MESSAGES.consent);
    expect(validateField('consent', true)).toBe('');
  });

  it('normalises name and email by trimming', () => {
    expect(normalise({ ...VALID, fullName: ' Alex ', email: ' a@b.co ' }))
      .toEqual({ ...VALID, fullName: 'Alex', email: 'a@b.co' });
  });
});
