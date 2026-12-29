// Single source of public facts. Every line traces to the knowledge base,
// the résumé, or Rafif's messages. Keep it that way.
import certJwd from '../assets/certs/bnsp-junior-web-developer.jpg';
import certCsa from '../assets/certs/bnsp-system-analyst.jpg';
import certBest from '../assets/certs/icicos-best-presenter.jpg';
import certPresenter from '../assets/certs/icicos-presenter.jpg';
import certCisco from '../assets/certs/cisco-netacadriders-gold.jpg';

export const person = {
  name: 'Rafif Dzaky Daniswara',
  short: 'R. D. Daniswara',
  role: 'DevOps Engineer',
  employer: 'PT Pengembang Sistem Manajemen',
  employerShort: 'PT PSM',
  location: 'West Java, Indonesia',
  email: 'rafifdzaky27@gmail.com',
  phone: '+62 851-5689-1462',
  phoneHref: 'tel:+6285156891462',
  linkedin: 'https://www.linkedin.com/in/rafifdzaky',
  github: 'https://github.com/rafifdzaky27',
  resumePage: '/resume',
  resumePdf: '/Rafif_Dzaky_Daniswara_Resume.pdf',
  resumeFile: 'Rafif_Dzaky_Daniswara_Resume.pdf',
};

export { careerStart, devopsStart, monthsSince, formatDuration } from './time';

export type Context = 'professional' | 'intern-then-dev' | 'internship' | 'teaching';

export interface Role {
  title: string;
  org: string;
  place: string;
  period: string;
  context: Context;
  points: string[];
  link?: { href: string; label: string };
}

// Wording follows the CV of 29 Dec 2026.
export const experience: Role[] = [
  {
    title: 'DevOps Engineer',
    org: 'PT Pengembang Sistem Manajemen',
    place: 'Jakarta',
    period: 'Jan 2026 – now',
    context: 'professional',
    points: [
      'Migrated 20+ production services from manual SSH deployments to standardized GitHub Actions pipelines, used by 7 engineers for 1,500+ production deploys in 2026 at a 1.5% steady-state failure rate and a 10-minute median recovery.',
      'Built a versioned, test-covered deployment platform for Next.js, Laravel and Docker apps: health-gated blue/green, rollback in under a minute, pre-deploy database dumps and deploy notifications.',
      'Secured the delivery pipeline with image scanning (Trivy), full-history secret scanning (gitleaks), SBOMs, approval-gated production deploys, and a least-privilege forced-command SSH agent with no production secrets in CI.',
      'Implemented central observability with Prometheus, Alertmanager, Loki and Grafana: Grafana Alloy agents across the server fleet, blackbox probes, and alerts routed by app and severity to Telegram, with alert rules unit-tested (promtool) in CI.',
      'Found and fixed a pipeline bug that reported failed deploys as green, then audited 95 past runs for hidden failures.',
      'Administered 20+ Linode VPS instances and PostgreSQL/MySQL databases: Linux, Docker, Nginx/CloudPanel, DNS/SSL, SSH hardening, firewalls, secrets, role-based access, backups and restores.',
      'Wrote runbooks and SOPs for self-service releases, and AGENTS.md guardrails for AI coding agents (Claude Code, Codex).',
    ],
    link: { href: '/work/ci-cd', label: 'CI/CD case study' },
  },
  {
    title: 'Full-stack Developer',
    org: 'PT Pengembang Sistem Manajemen',
    place: 'Jakarta',
    period: 'Jan – Jun 2025',
    context: 'intern-then-dev',
    points: [
      'Refactored the checkout flow and rebuilt the company homepage with React.js and Node.js, shortening the path to payment and eliminating recurring manual content updates.',
    ],
  },
  {
    title: 'Software Developer Intern, IT Architecture & Governance',
    org: 'bank bjb',
    place: 'Bandung',
    period: 'Jun – Aug 2025',
    context: 'internship',
    points: [
      "Developed 5+ backend microservices for the AGW platform's service-oriented migration and resolved 25+ critical bugs.",
    ],
  },
  {
    title: 'Practicum Assistant, Web Application Development',
    org: 'EAD Laboratory, Telkom University',
    place: 'Bandung',
    period: 'Feb – Jun 2025',
    context: 'teaching',
    points: [
      'Co-authored a Laravel module and managed the practicum LMS for 400+ students, publishing 30+ materials (95% on time).',
    ],
  },
];

/** What the DevOps job covers, grouped for the About section and the ops case. */
export const responsibilities = [
  { area: 'Delivery', items: ['GitHub Actions CI/CD', 'blue/green deployment platform', 'approval-gated production deploys', 'runbooks & SOPs'] },
  { area: 'Servers', items: ['Linode VPS provisioning & setup', 'scaling & capacity', 'Docker', 'OS patching'] },
  { area: 'Edge', items: ['domains & DNS', 'SSL/TLS certificates', 'Nginx / CloudPanel'] },
  { area: 'Access & security', items: ['SSH hardening & forced commands', 'firewalls', 'secrets', 'role-based access'] },
  { area: 'Data', items: ['PostgreSQL & MySQL/MariaDB administration', 'backups & restores'] },
  { area: 'Operations', items: ['observability & alerting', 'incident response', 'logs, cron & queue workers'] },
];

export const skills = {
  work: {
    label: 'Used at work',
    note: 'production, as part of the DevOps team',
    groups: [
      { area: 'Delivery', items: ['GitHub Actions (reusable workflows)', 'blue/green deploys', 'automatic rollback', 'GHCR', 'semantic versioning'] },
      { area: 'Supply chain', items: ['Trivy', 'gitleaks', 'SBOM (Syft)', 'ShellCheck', 'forced-command SSH'] },
      { area: 'Observability', items: ['Prometheus', 'Alertmanager', 'Loki', 'Grafana', 'Grafana Alloy', 'Blackbox Exporter', 'UptimeRobot'] },
      { area: 'Infrastructure', items: ['Linux', 'Linode VPS', 'Docker Compose', 'Nginx / CloudPanel', 'PHP-FPM', 'Supervisor', 'PM2'] },
      { area: 'Data', items: ['PostgreSQL', 'MySQL / MariaDB', 'Redis'] },
      { area: 'Application', items: ['Laravel', 'PHP', 'Node.js', 'React.js', 'Next.js'] },
    ],
  },
  lab: {
    label: 'Built in my homelab',
    note: 'personal, single host, not production',
    groups: [
      { area: 'Virtualization', items: ['Proxmox VE (VMs, LXC)', 'Ubuntu templates', 'cloud-init'] },
      { area: 'IaC / automation', items: ['Terraform', 'Ansible', 'Ansible Vault'] },
      { area: 'Network', items: ['Tailscale', 'WireGuard', 'Cloudflare Tunnel', 'Caddy', 'AdGuard Home', 'Pi-hole'] },
      { area: 'Monitoring', items: ['Prometheus', 'Alertmanager', 'Grafana', 'Grafana Alloy'] },
      { area: 'Security', items: ['LUKS', 'Proxmox firewalls'] },
      { area: 'Scripting', items: ['Bash', 'Python'] },
    ],
  },
  learning: {
    label: 'Currently learning',
    note: 'direction, not experience',
    groups: [
      { area: 'Orchestration', items: ['Kubernetes / k3s', 'GitOps (Argo CD)'] },
      { area: 'Cloud', items: ['AWS / GCP'] },
    ],
  },
};

export const education = {
  school: 'Telkom University',
  faculty: 'Faculty of Industrial Engineering',
  degree: 'Bachelor of Information Systems (S.Kom.)',
  gpa: '3.87 / 4.00',
  honours: 'Cum laude',
  years: '2022 – 2026',
  status: 'Faculty of Industrial Engineering, Bandung',
};

export interface Credential {
  name: string;
  issuer: string;
  period: string;
  /** One or two sentences for the detail view on the home page, from the CV. */
  detail: string;
  link?: { href: string; label: string };
  image?: ImageMetadata;
  alt?: string;
}

export const credentials: Credential[] = [
  {
    name: 'Certified System Analyst (CSA)',
    issuer: 'BNSP',
    period: 'Nov 2025 – Nov 2028',
    detail: 'System Analyst certificate of competence from Badan Nasional Sertifikasi Profesi (BNSP). Valid November 2025 to November 2028.',
    image: certCsa,
    alt: 'BNSP certificate of competence, System Analyst, issued 27 November 2025 to Rafif Dzaky Daniswara. Certificate numbers blurred.',
  },
  {
    name: 'Junior Web Developer',
    issuer: 'BNSP',
    period: 'Jun 2025 – Jun 2028',
    detail: 'Junior Web Developer certificate of competence from Badan Nasional Sertifikasi Profesi (BNSP). Valid June 2025 to June 2028.',
    image: certJwd,
    alt: 'BNSP certificate of competence, Junior Web Developer, issued 23 June 2025 to Rafif Dzaky Daniswara. Certificate numbers blurred.',
  },
  {
    name: 'Best Presenter, ICICoS 2026',
    issuer: 'Universitas Diponegoro',
    period: 'Aug 2026',
    detail: 'Best Presenter at the 9th International Conference on Informatics and Computational Sciences (ICICoS 2026), Universitas Diponegoro. The talk presented my research on digital point-of-sale adoption among MSMEs, using UTAUT2 and PLS-SEM.',
    link: { href: '/research', label: 'The research' },
    image: certBest,
    alt: 'ICICoS 2026 certificate awarding Rafif Dzaky Daniswara Best Presenter in Room 8, Semarang, 12–13 August 2026. Certificate number blurred.',
  },
  {
    name: 'NetAcadRiders 2024, Gold Certificate',
    issuer: 'Cisco Networking Academy (APJC)',
    period: 'Mar 2024',
    detail: 'Gold Certificate in NetAcadRiders 2024, a Cisco Networking Academy competition for the Asia Pacific, Japan and China region.',
    image: certCisco,
    alt: 'Cisco Networking Academy APJC NetAcadRiders Gold Certificate presented to Rafif Dzaky Daniswara for scoring gold in NetAcad Riders 2024, 26 March 2024.',
  },
];

export const presenterCert = {
  image: certPresenter,
  alt: 'ICICoS 2026 presenter certificate for the paper "Explaining Digital POS Adoption Among MSMEs: A Pilot Study Using UTAUT2". Certificate number blurred.',
};
