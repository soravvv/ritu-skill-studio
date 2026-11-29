import { useCallback, useEffect, useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import styles from './Navbar.module.css';

/**
 * Site header: brand plus navigation links.
 * Below 768px the links sit behind a "Menu" button (aria-expanded, Escape
 * closes it); from 768px they are always visible. CSS decides the layout.
 */
export default function Navbar({ brand, links }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuId = useId();
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header id="top" className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a className={styles.brand} href="#top">
          {/* Decorative: the brand name is written right next to it. */}
          <img src="/assets/logo.svg" alt="" width="40" height="40" />
          <span>{brand}</span>
        </a>
        <nav className={styles.nav} aria-label="Main">
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={isOpen}
            aria-controls={menuId}
            onClick={() => setIsOpen((open) => !open)}
          >
            Menu
          </button>
          <ul id={menuId} className={styles.list} data-open={isOpen}>
            {links.map((link) => (
              <li key={link.id}>
                <a
                  className={link.id === 'registration' ? styles.ctaLink : styles.link}
                  href={link.href}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

Navbar.propTypes = {
  brand: PropTypes.string.isRequired,
  links: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
  })).isRequired,
};
