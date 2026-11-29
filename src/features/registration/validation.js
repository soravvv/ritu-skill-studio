/**
 * Pure validation rules for the registration form (CONTENT_AND_BRAND.txt).
 * No React and no DOM, so the rules are easy to unit-test.
 */
import { LEARNING_GOALS } from '../../content/siteContent';

export const MESSAGES = Object.freeze({
  fullName: 'Enter your full name.',
  email: 'Enter a valid email address.',
  goal: 'Choose a learning goal.',
  consent: 'Confirm your consent.',
});

/** Field order decides which invalid field receives focus first. */
export const FIELD_ORDER = Object.freeze(['fullName', 'email', 'goal', 'consent']);

export const EMPTY_VALUES = Object.freeze({
  fullName: '',
  email: '',
  goal: '',
  consent: false,
});

// WHATWG "valid e-mail address" syntax (what <input type="email"> uses),
// tightened to require a dotted domain such as example.com.
const LOCAL_PART = "[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+";
const LABEL = '[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?';
const EMAIL_PATTERN = new RegExp(`^${LOCAL_PART}@${LABEL}(?:\\.${LABEL})+$`);

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(value.trim());
}

const RULES = {
  fullName: (value) => (value.trim() ? '' : MESSAGES.fullName),
  email: (value) => (isValidEmail(value) ? '' : MESSAGES.email),
  goal: (value) => (LEARNING_GOALS.includes(value) ? '' : MESSAGES.goal),
  consent: (value) => (value === true ? '' : MESSAGES.consent),
};

/** Error message for one field, or '' when it is valid. */
export function validateField(name, value) {
  return RULES[name](value);
}

/** Object containing only the fields that have errors. */
export function validateAll(values) {
  return FIELD_ORDER.reduce((errors, name) => {
    const message = validateField(name, values[name]);
    return message ? { ...errors, [name]: message } : errors;
  }, {});
}

/** Trimmed copy of the values, as they would be recorded. */
export function normalise(values) {
  return { ...values, fullName: values.fullName.trim(), email: values.email.trim() };
}
