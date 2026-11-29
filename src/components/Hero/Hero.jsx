import PropTypes from 'prop-types';
import styles from './Hero.module.css';
import shared from '../../styles/shared.module.css';

/** Hero with the page's only h1, the main call to action and the illustration. */
export default function Hero({ hero }) {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{hero.eyebrow}</p>
        <h1 id="hero-heading" className={styles.heading}>{hero.heading}</h1>
        <p className={styles.body}>{hero.body}</p>
        <a className={`${shared.button} ${styles.cta}`} href={hero.cta.href}>{hero.cta.label}</a>
      </div>
      <img
        className={styles.image}
        src={hero.image.src}
        alt={hero.image.alt}
        width={hero.image.width}
        height={hero.image.height}
      />
    </section>
  );
}

Hero.propTypes = {
  hero: PropTypes.shape({
    eyebrow: PropTypes.string.isRequired,
    heading: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
    cta: PropTypes.shape({ label: PropTypes.string, href: PropTypes.string }).isRequired,
    image: PropTypes.shape({
      src: PropTypes.string,
      alt: PropTypes.string,
      width: PropTypes.number,
      height: PropTypes.number,
    }).isRequired,
  }).isRequired,
};
