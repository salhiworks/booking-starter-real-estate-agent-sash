/** The page's sections, in order — the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#sides', label: 'Selling or buying' },
  { href: '#services', label: 'Meetings' },
  { href: '#walk', label: 'The walk' },
  { href: '#streets', label: 'Neighborhoods' },
  { href: '#paid', label: 'How I’m paid' },
  { href: '#questions', label: 'Questions', header: false },
  { href: '#visit', label: 'Visit' },
];
