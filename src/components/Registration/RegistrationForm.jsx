import PropTypes from 'prop-types';
import FormField from './FormField';
import useRegistrationForm from '../../features/registration/useRegistrationForm';
import { LEARNING_GOALS } from '../../content/siteContent';
import styles from './Registration.module.css';
import shared from '../../styles/shared.module.css';

function statusMessage(status, errorCount, success) {
  if (status === 'success') return success;
  if (status === 'invalid') {
    return errorCount === 1 ? 'Please fix 1 field.' : `Please fix ${errorCount} fields.`;
  }
  return '';
}

/**
 * Front-end-only registration form. It has no action and its submit handler
 * always prevents navigation, so no network request is ever made.
 */
export default function RegistrationForm({ content }) {
  const {
    values, errors, status, errorCount, registerField, handleChange, handleSubmit,
  } = useRegistrationForm();

  return (
    <form
      className={styles.form}
      noValidate
      aria-labelledby="registration-form-heading"
      onSubmit={handleSubmit}
    >
      <h3 id="registration-form-heading" className={styles.formHeading}>{content.formHeading}</h3>

      <div className={styles.fields}>
        <FormField
          id="fullName"
          name="fullName"
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          value={values.fullName}
          onChange={handleChange}
          error={errors.fullName}
          inputRef={registerField('fullName')}
        />
        <FormField
          id="email"
          name="email"
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          spellCheck={false}
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          inputRef={registerField('email')}
        />
        <FormField
          id="goal"
          label="Learning goal"
          className={styles.wide}
          error={errors.goal}
          inputRef={registerField('goal')}
        >
          {(a11yProps) => (
            <select
              {...a11yProps}
              name="goal"
              className={styles.control}
              value={values.goal}
              onChange={handleChange}
            >
              <option value="">Choose a learning goal</option>
              {LEARNING_GOALS.map((goal) => (
                <option key={goal} value={goal}>{goal}</option>
              ))}
            </select>
          )}
        </FormField>
      </div>

      <div className={styles.consent}>
        <div className={styles.checkboxRow}>
          <input
            ref={registerField('consent')}
            id="consent"
            name="consent"
            type="checkbox"
            className={styles.checkbox}
            checked={values.consent}
            onChange={handleChange}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
          />
          <label htmlFor="consent">I agree to use my details for this registration.</label>
        </div>
        {errors.consent ? <p id="consent-error" className={styles.error}>{errors.consent}</p> : null}
      </div>

      <button type="submit" className={`${shared.button} ${styles.submit}`}>{content.submit}</button>
      <p className={styles.note}>{content.note}</p>

      <p className={styles.status} data-status={status} role="status">
        {statusMessage(status, errorCount, content.success)}
      </p>
    </form>
  );
}

RegistrationForm.propTypes = {
  content: PropTypes.shape({
    formHeading: PropTypes.string.isRequired,
    submit: PropTypes.string.isRequired,
    note: PropTypes.string.isRequired,
    success: PropTypes.string.isRequired,
  }).isRequired,
};
