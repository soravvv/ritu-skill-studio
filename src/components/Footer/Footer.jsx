import PropTypes from 'prop-types';
import styles from './Footer.module.css';

export default function Footer({ text }) {
  return (
    <footer className={styles.footer}>
      <p className="container">{text}</p>
    </footer>
  );
}

Footer.propTypes = {
  text: PropTypes.string.isRequired,
};
