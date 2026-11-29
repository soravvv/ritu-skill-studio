import PropTypes from 'prop-types';
import BenefitCard from './BenefitCard';
import styles from './Benefits.module.css';
import shared from '../../styles/shared.module.css';

/** "What you will gain": three benefit cards (#benefits). */
export default function Benefits({ heading, items }) {
  return (
    <section id="benefits" className={`container ${styles.section}`} aria-labelledby="benefits-heading">
      <h2 id="benefits-heading" className={shared.sectionHeading}>{heading}</h2>
      <ul className={styles.grid}>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <BenefitCard title={item.title} body={item.body} />
          </li>
        ))}
      </ul>
    </section>
  );
}

Benefits.propTypes = {
  heading: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
  })).isRequired,
};
