import PropTypes from 'prop-types';
import RegistrationForm from './RegistrationForm';
import styles from './Registration.module.css';
import shared from '../../styles/shared.module.css';

/** "Take your next step" copy beside the registration form (#registration). */
export default function RegistrationSection({ content }) {
  return (
    <section id="registration" className={`container ${styles.section}`} aria-labelledby="registration-heading">
      <div className={styles.copy}>
        <h2 id="registration-heading" className={shared.sectionHeading}>{content.heading}</h2>
        <p className={styles.intro}>{content.intro}</p>
        <p className={styles.detail}>{content.detail}</p>
      </div>
      <RegistrationForm content={content} />
    </section>
  );
}

RegistrationSection.propTypes = {
  content: PropTypes.shape({
    heading: PropTypes.string.isRequired,
    intro: PropTypes.string.isRequired,
    detail: PropTypes.string.isRequired,
  }).isRequired,
};
