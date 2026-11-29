import { useCallback, useEffect, useRef, useState } from 'react';
import { EMPTY_VALUES, FIELD_ORDER, normalise, validateAll, validateField } from './validation';

/**
 * Controlled state for the front-end-only registration form.
 *
 * Values live in React memory only: nothing is sent over the network,
 * logged, or written to cookies or browser storage.
 *
 * status: 'idle' | 'invalid' | 'success'
 */
export default function useRegistrationForm() {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [focusTarget, setFocusTarget] = useState(null);
  const fieldRefs = useRef({});

  // Move focus after React has rendered the error, so assistive technology
  // reads the field together with its message.
  useEffect(() => {
    if (!focusTarget) return;
    fieldRefs.current[focusTarget]?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const registerField = useCallback((name) => (element) => {
    fieldRefs.current[name] = element;
  }, []);

  const handleChange = useCallback((event) => {
    const { name, type, checked, value } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((previous) => ({ ...previous, [name]: nextValue }));
    setStatus((previous) => (previous === 'success' ? 'idle' : previous));
    // Re-check a field that is already showing an error, so the message
    // disappears as soon as the user fixes it.
    setErrors((previous) => {
      if (!previous[name]) return previous;
      const message = validateField(name, nextValue);
      if (message) return previous;
      const rest = { ...previous };
      delete rest[name];
      return rest;
    });
  }, []);

  const handleSubmit = useCallback((event) => {
    event.preventDefault();
    const nextErrors = validateAll(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setStatus('invalid');
      setFocusTarget(firstInvalid);
      return;
    }
    // "Recorded in this session": the trimmed entry stays in React state
    // only, and nothing leaves the page.
    setValues(normalise(values));
    setStatus('success');
  }, [values]);

  return {
    values,
    errors,
    status,
    errorCount: Object.keys(errors).length,
    registerField,
    handleChange,
    handleSubmit,
  };
}
