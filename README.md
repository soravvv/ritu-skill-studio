# Ritu | Skill Studio: workshop landing page

A responsive single-page React app that replaces the old marketing landing page. It has a front-end-only registration form, so no data is ever sent anywhere.

- **Live preview:** https://ritu-skill-studio.vercel.app/
- **Source:** https://github.com/soravvv/ritu-skill-studio

## Setup, build and deployment

Requirements: Node.js 22 or newer (tested on 24.12.0) and npm (tested on 11.6.2). No backend, API keys or accounts are needed.

```bash
npm install        # installs the exact versions in package-lock.json
npm run dev        # dev server at the URL Vite prints (http://localhost:5173)
npm run lint       # ESLint
npm test           # 28 Vitest + Testing Library tests
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

**Deployment:** the site is a static site. On Vercel or Netlify, set the build command to `npm run build` and the output directory to `dist`. The live preview was deployed with the Vercel CLI (`vercel deploy --prod`). Asset paths are root-relative (`/assets/...`).

## Component structure

```
index.html                       meta tags, hero preload, <noscript> message
public/assets/                   supplied logo.svg (274 B) and hero.svg (1.1 KB)
src/
  main.jsx                       React root (StrictMode)
  App.jsx                        page composition: skip link, Navbar, <main>, Footer
  global.css                     reset, base type, .container, skip link, focus ring
  styles/tokens.css              palette, font stack, sizes from CONTENT_AND_BRAND.txt
  styles/shared.module.css       shared .button / .card / .sectionHeading
  content/siteContent.js         all page copy and the learning-goal options
  features/registration/
    validation.js                pure rules + error messages (unit-tested)
    useRegistrationForm.js       controlled form state, submit, focus management
  components/
    Navbar/Navbar.jsx            <header> + <nav>; Menu toggle below 768px
    Hero/Hero.jsx                <section>: the only <h1>, CTA to #registration, hero image
    Benefits/Benefits.jsx        <section id="benefits">, renders 3 × BenefitCard (<article>)
    Registration/
      RegistrationSection.jsx    <section id="registration">: copy + form card
      RegistrationForm.jsx       the controlled form
      FormField.jsx              label + control + linked inline error
    Footer/Footer.jsx            <footer>
```

**How it fits together:**
- Each component is a function component in its own PascalCase folder, with a CSS Module beside it.
- Components get their copy through props from `App.jsx`. To change the wording, edit `content/siteContent.js`; the JSX doesn't need to change.
- Props are declared with `prop-types`.
- The form is split into three layers:
  - rules: `validation.js`
  - state: the `useRegistrationForm` hook
  - view: the components

## Dependencies

| Package | Version | Why |
|---|---|---|
| react, react-dom | 18.3.1 | UI library (pinned by the starter) |
| prop-types | 15.8.1 | Runtime prop checks in development |
| vite | 5.4.21 | Dev server and production build |
| @vitejs/plugin-react | 4.3.4 | JSX transform and Fast Refresh for Vite |
| eslint, @eslint/js, globals | 9.39.1 / 9.39.1 / 15.15.0 | Linting (flat config from the starter) |
| eslint-plugin-react, -react-hooks, -jsx-a11y | 7.37.5 / 5.2.0 / 6.10.2 | React, Hooks and accessibility rules |
| vitest, jsdom | 2.1.9 / 25.0.1 | Test runner and browser DOM for tests |
| @testing-library/react, dom, user-event, jest-dom | 16.3.0 / 10.4.0 / 14.6.1 / 6.6.4 | Tests that use the UI the way a user would |

## Styling

- **CSS Modules only.** There are no inline styles. ESLint enforces this with `react/forbid-dom-props` and `react/forbid-component-props` on `style`, and a test checks that no element has a `style` attribute.
- **Design tokens:**
  - Colours: background `#F8FAF6`, surface `#FFFFFF`, primary `#185D50`, text `#20352F`, muted `#52655D`, border `#D7E2DB`, accent `#F3C97B`.
  - Font: `Lato, Arial, sans-serif`. Lato is used if it's installed locally; no web font is downloaded.
  - Sizes: max width 1240 px, 20 px mobile padding, 12 px card radius, 48 px buttons, controls at least 44 px.
- **Breakpoint at 768 px** (`min-width: 48rem`):
  - Below 768 px, everything stacks and the nav collapses behind a **Menu** button.
  - From 768 px, the hero has two columns, the benefits show three cards, the registration copy and form sit side by side, and the nav links are always visible.
  - From 1280 px, the page uses the desktop design's exact 100 px side margins, 570 px illustration and 620 px form card.

## Registration form (front end only)

- **Fields:** all controlled by React state.
  - Full name: trimmed, required.
  - Email address: trimmed; it must be a valid address with a dotted domain.
  - Learning goal: Communication, Digital skills or Career planning.
  - Consent checkbox: required.
- **Submit** (by clicking or by pressing Enter) calls `preventDefault()` and validates every field:
  - Each invalid field gets its message from the brief, linked with `aria-describedby`, plus `aria-invalid="true"`.
  - A `role="status"` summary says something like "Please fix 2 fields."
  - Focus moves to the first invalid field.
- Fixing a field removes its error straight away.
- **A valid entry** shows *"Thank you! Your registration interest has been recorded in this session."* The trimmed values stay in React state only. Editing any field clears the message.
- **Privacy:** the form has no `action`, and nothing calls `fetch` or uses cookies, localStorage or sessionStorage, so no personal data leaves the page or persists.

## Accessibility

- Semantic structure: `header` > `nav`, then `main` with sections `#benefits` and `#registration`, then `footer`.
- One `h1`, a skip link, and visible focus rings (a 3 px accent outline).
- The Menu button uses `aria-expanded` and `aria-controls`. Escape closes the menu and returns focus to the button, and choosing a link also closes it.
- Every control has a visible `<label>`.
- The hero image uses the supplied alt text. The logo uses `alt=""` because the brand name is written right next to it.

## Test results (29 November 2026, live site)

| Check | Google Chrome 158.0.8127.88 | Firefox Developer Edition 162.0 |
|---|---|---|
| 390 / 768 / 1440 px: no horizontal overflow, layout as designed, both images loaded | Pass | Pass |
| Benefits, Register interest and hero CTA anchors scroll to the right section | Pass | Pass |
| Mobile menu: opens and closes, works by keyboard, Escape closes it | Pass | Pass |
| Empty submit / invalid email / unchecked consent show the right errors | Pass | Pass |
| Sample data (Alex Example, alex@example.com, Digital skills, consent) shows the confirmation; no request contains form details | Pass | Pass |
| Tab order, visible focus, labels, status message | Pass | Pass |
| Console errors or warnings, missing assets | None | None |

- **How the checks ran:** both browsers were driven headless with puppeteer-core 24.10.0. Chrome used CDP, and Firefox used WebDriver BiDi.
- **Build checks:** `npm run lint` reports 0 problems, `npm run build` succeeds, and `npm test` passes 28 of 28.
- **Not tested:** Safari, and a real screen reader.
