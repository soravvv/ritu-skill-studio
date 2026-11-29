import PropTypes from 'prop-types';
import styles from './Registration.module.css';

/**
 * Label + control + inline error. The error is linked through
 * aria-describedby and the control is flagged with aria-invalid.
 * Pass `children` to render a custom control (the <select>); otherwise an
 * <input> is rendered from the remaining props.
 */
export default function FormField({
  id, label, error = '', className = '', children = null, inputRef, ...inputProps
}) {
  const errorId = `${id}-error`;
  const a11yProps = {
    id,
    ref: inputRef,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  };

  return (
    <div className={`${styles.field} ${className}`}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      {children
        ? children(a11yProps)
        : <input className={styles.control} {...a11yProps} {...inputProps} />}
      {error ? <p id={errorId} className={styles.error}>{error}</p> : null}
    </div>
  );
}

FormField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  className: PropTypes.string,
  /** Render prop receiving the id/ref/aria props for a custom control. */
  children: PropTypes.func,
  inputRef: PropTypes.func.isRequired,
};
