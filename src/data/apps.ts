// The PitOS apps: one icon and one colour per section of the site. The dock,
// the top bar menu and the window title bars all read from this list.
export type AppId = 'about' | 'work' | 'projects' | 'experience' | 'homelab' | 'notes' | 'contact' | 'cv' | 'contents';

export const apps: Record<AppId, { label: string; icon: string; color: string }> = {
  about: { label: 'About', icon: 'l-house', color: 'var(--app-about)' },
  work: { label: 'Work', icon: 'l-activity', color: 'var(--app-work)' },
  projects: { label: 'Projects', icon: 'l-package', color: 'var(--app-projects)' },
  experience: { label: 'Experience', icon: 'l-folder', color: 'var(--app-experience)' },
  homelab: { label: 'Homelab', icon: 'l-server', color: 'var(--app-homelab)' },
  notes: { label: 'Notes', icon: 'l-notebook-pen', color: 'var(--app-notes)' },
  contact: { label: 'Contact', icon: 'l-message-square', color: 'var(--app-contact)' },
  cv: { label: 'CV', icon: 'l-file-text', color: 'var(--app-cv)' },
  contents: { label: 'Contents', icon: 'l-list', color: 'var(--app-cv)' },
};

/** Which app a page belongs to, from its path. */
export const appForPath = (path: string): AppId => {
  if (path.startsWith('/work')) return 'work';
  if (path.startsWith('/homelab')) return 'homelab';
  if (path.startsWith('/resume')) return 'cv';
  if (/^\/(postmortems|decisions|first-90-days|status|research)/.test(path)) return 'notes';
  return 'about';
};

/** On the home page a link scrolls to the window; elsewhere it opens the page, or the window on the home page. */
export const appHref = (id: AppId, onHome: boolean) => {
  if (id === 'cv') return '/resume';
  if (id === 'homelab' && !onHome) return '/homelab';
  return onHome ? `#${id}` : `/#${id}`;
};
