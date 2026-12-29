// Personal projects under the featured one on the home page.
import pitwall from '../assets/pitwall/cafe.png';
import gta from '../assets/projects/gta-monitor.png';
import dashboard from '../assets/projects/homelab-dashboard.png';
import wartaFajar from '../assets/wartafajar/reader.png';

export interface Project {
  id: string;
  name: string;
  text: string;
  image: ImageMetadata;
  alt: string;
  /** object-position of the thumbnail. */
  focus: string;
  links: { label: string; href: string }[];
}

const repo = (name: string) => `https://github.com/rafifdzaky27/${name}`;

export const projects: Project[] = [
  {
    id: 'pitwall',
    name: 'Pit Wall On-Call',
    text: 'A browser game about being on call. The pager rings, you find the cause under a running clock, then read the postmortem.',
    image: pitwall,
    alt: 'The café in Jakarta where a shift starts: a laptop showing a 504 page and a phone with the page',
    focus: 'center',
    links: [
      { label: 'Play', href: 'https://pitwall.rafifdzaky.com' },
      { label: 'Case study', href: '/work/pit-wall-on-call' },
      { label: 'Source', href: repo('pit-wall-on-call') },
    ],
  },
  {
    id: 'gta-session-monitor',
    name: 'gta-session-monitor',
    text: 'Records GTA VI sessions on Linux and shows fps, temperatures and problems on a second monitor. Rust, GTK 4.',
    image: gta,
    alt: 'The monitor window with sample data: fps, CPU and GPU temperatures, memory and network over a picture of a PC case',
    focus: 'center',
    links: [{ label: 'Source', href: repo('gta-session-monitor') }],
  },
  {
    id: 'homelab-dashboard',
    name: 'homelab-dashboard',
    text: 'One page that shows whether everything at home is running, with a 24-hour rewind.',
    image: dashboard,
    alt: 'The dashboard showing All normal, a 24-hour timeline, and cards for the server, laptop and iPad',
    focus: 'top',
    links: [{ label: 'Source', href: repo('homelab-dashboard') }],
  },
  {
    id: 'warta-fajar',
    name: 'Warta Fajar',
    text: 'An automated newspaper in Indonesian, built by a VM in my homelab. New editions are paused; the archive stays online.',
    image: wartaFajar,
    alt: 'The Warta Fajar reader showing a front page under its blackletter masthead. The newspaper text is blurred.',
    focus: 'top',
    links: [
      { label: 'Read', href: 'https://koran.rafifdzaky.com' },
      { label: 'Case study', href: '/work/warta-fajar' },
    ],
  },
];
