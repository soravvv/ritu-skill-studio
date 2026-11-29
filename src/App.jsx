import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Benefits from './components/Benefits/Benefits';
import RegistrationSection from './components/Registration/RegistrationSection';
import Footer from './components/Footer/Footer';
import {
  BENEFITS, BRAND, FOOTER, HERO, NAV_LINKS, REGISTRATION,
} from './content/siteContent';

/** Page composition: skip link, header, main sections and footer. */
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Navbar brand={BRAND} links={NAV_LINKS} />
      <main id="main" tabIndex={-1}>
        <Hero hero={HERO} />
        <Benefits heading={BENEFITS.heading} items={BENEFITS.items} />
        <RegistrationSection content={REGISTRATION} />
      </main>
      <Footer text={FOOTER.text} />
    </>
  );
}
