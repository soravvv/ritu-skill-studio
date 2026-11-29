/**
 * All page copy, taken word for word from CONTENT_AND_BRAND.txt.
 * Components receive these values through props, so copy changes never
 * touch JSX.
 */
export const BRAND = 'Ritu | Skill Studio';

export const NAV_LINKS = Object.freeze([
  { id: 'benefits', label: 'Benefits', href: '#benefits' },
  { id: 'registration', label: 'Register interest', href: '#registration' },
]);

export const HERO = Object.freeze({
  eyebrow: 'CAREER LEARNING WORKSHOP',
  heading: 'Build practical skills. Move forward with confidence.',
  body: 'A focused workshop for early-career professionals who want to turn learning into a clear action plan.',
  cta: { label: 'Register interest', href: '#registration' },
  image: { src: '/assets/hero.svg', alt: 'Illustration of a learning progress dashboard', width: 520, height: 360 },
});

export const BENEFITS = Object.freeze({
  heading: 'What you will gain',
  items: [
    { id: 'practical', title: 'Practical exercises', body: 'Apply concepts to everyday work.' },
    { id: 'next-steps', title: 'Clear next steps', body: 'Create a personal learning plan.' },
    { id: 'guidance', title: 'Focused guidance', body: 'Learn through structured activities.' },
  ],
});

export const REGISTRATION = Object.freeze({
  heading: 'Take your next step',
  intro: 'Register your interest in the workshop.',
  detail: 'Complete the form to confirm your interest.',
  formHeading: 'Register your interest',
  submit: 'Submit registration',
  note: 'No payment required.',
  success: 'Thank you! Your registration interest has been recorded in this session.',
});

export const LEARNING_GOALS = Object.freeze(['Communication', 'Digital skills', 'Career planning']);

export const FOOTER = Object.freeze({
  text: 'Ritu | Skill Studio • Workshop registration',
});
