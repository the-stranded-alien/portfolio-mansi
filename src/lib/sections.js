// Portfolio sections, in reading order.
export const SECTIONS = [
  { name: 'Home', hex: '#245d38', path: '/', num: '00', color: 'var(--violet)', blurb: 'Start here' },
  { name: 'About', hex: '#111711', path: '/about', num: '01', color: 'var(--magenta)', blurb: 'My approach' },
  { name: 'Experience', hex: '#759a70', path: '/work', num: '02', color: 'var(--coral)', blurb: 'Where I have worked' },
  { name: 'Education', hex: '#c0dc92', path: '/education', num: '03', color: 'var(--amber)', blurb: 'What I studied' },
  { name: 'Skills', hex: '#398354', path: '/skills', num: '04', color: 'var(--teal)', blurb: 'What I bring' },
  { name: 'Credentials', hex: '#d2e6c8', path: '/certifications', num: '05', color: 'var(--cyan)', blurb: 'Certifications & recognition' },
  { name: 'Resume', hex: '#c0dc92', path: '/resume', num: '06', color: 'var(--amber)', blurb: 'Download my résumé' },
];

export const sectionIndex = (path) => {
  const i = SECTIONS.findIndex((s) => s.path === path);
  return i === -1 ? 0 : i;
};
