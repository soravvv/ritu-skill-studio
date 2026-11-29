import PropTypes from 'prop-types';
import styles from './Benefits.module.css';

/** One benefit, rendered as a self-contained article. */
export default function BenefitCard({ title, body }) {
  return (
    <article className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  );
}

BenefitCard.propTypes = {
  title: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
};
