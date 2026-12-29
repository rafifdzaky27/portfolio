// Homelab evidence states. Only move an item to 'live' or 'partial' when Rafif
// supplies a concrete configuration or troubleshooting fact for it.

export type State = 'live' | 'partial' | 'planned';

export const stateLabel: Record<State, string> = {
  live: 'Running',
  partial: 'Partial',
  planned: 'Planned',
};

export interface LabItem {
  id: string;
  name: string;
  state: State;
  summary: string;
}

// What runs today (Dec 2026). Facts only; no addresses, hostnames, versions or
// family names. Planned work lives in `roadmap`, never in the map.
export const builtNow: LabItem[] = [
  {
    id: 'P01',
    name: 'Proxmox VE + Terraform',
    state: 'live',
    summary:
      'One Lenovo ThinkCentre M920s (Intel Core i5-8500, 6 cores, 32 GB RAM, NVMe). Terraform clones the VMs from an Ubuntu template. The three newest were cloned by hand and still have to be imported.',
  },
  {
    id: '—',
    name: 'Ansible',
    state: 'live',
    summary: 'Roles for DNS, the proxy, Jellyfin, monitoring and most of the apps. Secrets live in Ansible Vault.',
  },
  {
    id: 'P02',
    name: 'AdGuard Home + Pi-hole',
    state: 'live',
    summary: 'AdGuard Home is the primary resolver and Pi-hole the secondary, so DNS survives one of them going down.',
  },
  {
    id: 'P03',
    name: 'Tailscale + WireGuard',
    state: 'live',
    summary: 'A Tailscale subnet router brings my devices into the lab. WireGuard runs too, but behind CGNAT it cannot be reached from outside, so it is not a real fallback yet.',
  },
  {
    id: 'P04',
    name: 'Caddy + internal TLS',
    state: 'live',
    summary: 'Caddy serves this site and the internal names, with certificates from an internal CA or a DNS challenge.',
  },
  {
    id: 'P05',
    name: 'Jellyfin media server',
    state: 'live',
    summary:
      'In an unprivileged LXC container with Intel Quick Sync passed through. It reads media read-only, and egress rules allow only the internet, DNS and one internal service.',
  },
  {
    id: 'P10',
    name: 'Monitoring and alerts',
    state: 'partial',
    summary:
      'Since 28 December 2026: Prometheus, Alertmanager and Grafana on their own VM. Grafana Alloy pushes metrics from the guests, and alerts go to Telegram. Logs in Loki are the next step.',
  },
  {
    id: 'app',
    name: 'Homelab dashboard',
    state: 'live',
    summary: 'My own status page for the lab, private. It reads the same alert rules that send the notifications, so the two cannot disagree.',
  },
  {
    id: 'ops',
    name: 'Isolated coding VM',
    state: 'live',
    summary: 'A VM for Claude Code sessions. Its firewall allows the internet, DNS and metrics, and blocks the rest of the home network. I tested that from inside the VM.',
  },
  {
    id: 'site',
    name: 'This portfolio',
    state: 'live',
    summary: 'A static Astro build. GitHub Actions deploys it over Tailscale into a new release folder and switches a symlink.',
  },
  {
    id: 'app',
    name: 'Pit Wall On-Call',
    state: 'live',
    summary: 'My on-call game. SHA-tagged images from GHCR; the deploy smoke-tests the release and rolls back if it fails.',
  },
  {
    id: 'app',
    name: 'Warta Fajar',
    state: 'live',
    summary: 'An automated newspaper on its own VM, served by nginx. New editions have been paused since 28 December 2026; the archive stays online.',
  },
  {
    id: 'app',
    name: 'Epigraph',
    state: 'live',
    summary: 'My reading companion. Private: Cloudflare Access asks for a login before any request reaches the app.',
  },
  {
    id: 'app',
    name: 'openGym',
    state: 'live',
    summary: 'A public app behind the Cloudflare Tunnel, with a nightly restic backup and a weekly restore test.',
  },
  {
    id: 'P14',
    name: 'Backups',
    state: 'partial',
    summary:
      'Nightly restic backups for Pit Wall and openGym, each with a weekly restore test. Pit Wall also has a copy off-site. openGym does not yet, and some guests have no backup at all.',
  },
  {
    id: 'P18',
    name: 'Public apps through Cloudflare Tunnel',
    state: 'live',
    summary: 'Each app has its own tunnel, so one failing does not take the others down. Cloudflare Access guards the private one.',
  },
];

/** Hardening that applies across the lab. Tools are named; what they protect is not. */
export const hardening = [
  'Proxmox per-guest firewalls on the exposed guests',
  'key-only SSH',
  '2FA on the admin UI',
  'encrypted swap',
  'encrypted storage (LUKS, gocryptfs)',
];

export interface Note {
  title: string;
  state: 'resolved' | 'investigating';
  symptom: string;
  cause: string;
  lesson: string;
}

export const notes: Note[] = [
  {
    title: 'AdGuard vs. systemd-resolved on port 53',
    state: 'resolved',
    symptom: 'AdGuard Home could not bind its DNS listener on port 53 on the Ubuntu VM.',
    cause: 'systemd-resolved already held port 53 with its local stub resolver.',
    lesson: 'Check what owns a port before blaming the new service. On Ubuntu the DNS port is taken by default.',
  },
  {
    title: 'Terraform → Proxmox returns HTTP 403',
    state: 'resolved',
    symptom: 'Terraform plans against the Proxmox API failed with HTTP 403.',
    cause: 'The Proxmox role assigned to the Terraform user lacked the privileges the provider needs to create and configure VMs.',
    lesson: 'A 403 is an authorization problem, not a network one. Give the automation user its own role with exactly the privileges it uses.',
  },
  {
    title: 'Docker permission denied after joining the group',
    state: 'resolved',
    symptom: 'Docker commands still failed with permission denied after adding my user to the docker group.',
    cause: 'Group membership is evaluated at login; the existing session did not have the new group.',
    lesson: 'Start a new login session (or use newgrp) after changing group membership.',
  },
  {
    title: 'A scheduled job froze the proxy VM',
    state: 'resolved',
    symptom: 'On 29 December 2026 this site was down for 11 minutes. The VM answered ping, but SSH timed out.',
    cause: 'A scheduled firmware metadata refresh needed more memory than the small VM had left, and there was no swap. A monitoring agent installed the day before had reduced the margin.',
    lesson: 'Steady free memory says nothing about scheduled jobs. Check the peak of the timers before adding an agent to a small VM.',
  },
];

export interface MapNode {
  name: string;
  note?: string;
}

export interface MapZone {
  key: string;
  label: string;
  nodes: MapNode[];
}

export interface MapEntry {
  who: string;
  path: string;
  how: string;
}

/** The lab as it runs today. Planned modules stay out of the map. */
export const labMap: { entries: MapEntry[]; host: MapZone[] } = {
  entries: [
    { who: 'Visitors', path: 'Cloudflare Tunnel', how: 'HTTPS' },
    { who: 'Me, from any browser', path: 'Cloudflare Access', how: 'login in front of Epigraph' },
    { who: 'Family', path: 'Tailscale Funnel', how: 'HTTPS' },
    { who: 'My devices', path: 'Tailscale tailnet', how: 'private' },
    { who: 'GitHub Actions', path: 'Tailscale tailnet', how: 'deploys: one host, SSH only' },
  ],
  host: [
    {
      key: 'core',
      label: 'Core network',
      nodes: [
        { name: 'AdGuard Home', note: 'primary DNS' },
        { name: 'Pi-hole', note: 'secondary DNS' },
        { name: 'Tailscale subnet router' },
        { name: 'WireGuard', note: 'home network only, for now' },
        { name: 'Caddy', note: 'reverse proxy, internal TLS' },
      ],
    },
    {
      key: 'apps',
      label: 'Applications',
      nodes: [
        { name: 'This portfolio' },
        { name: 'Pit Wall On-Call' },
        { name: 'Epigraph', note: 'private, behind a login' },
        { name: 'openGym' },
        { name: 'Warta Fajar', note: 'archive only, new editions paused' },
        { name: 'Jellyfin', note: 'unprivileged LXC, Intel Quick Sync' },
      ],
    },
    {
      key: 'ops',
      label: 'Operations',
      nodes: [
        { name: 'Prometheus + Alertmanager', note: 'alerts to Telegram' },
        { name: 'Grafana' },
        { name: 'Homelab dashboard', note: 'private' },
        { name: 'Coding VM', note: 'cut off from the home network' },
      ],
    },
  ],
};

export interface Phase {
  phase: string;
  items: { id: string; name: string; state: State; why: string }[];
}

// Curriculum order from the Homelab DevOps Playbook, not completion dates.
export const roadmap: Phase[] = [
  {
    phase: '0 · Engineering fundamentals',
    items: [
      { id: 'L00A', name: 'Linux under the hood', state: 'planned', why: 'Processes, signals, systemd, journals, filesystem diagnosis.' },
      { id: 'L00B', name: 'Bash and text processing', state: 'planned', why: 'Pipelines, parsing and basic scripting.' },
      { id: 'L00C', name: 'Git for infrastructure', state: 'planned', why: 'Versioned config, readable commits, rollback.' },
      { id: 'L00D', name: 'Networking fundamentals', state: 'planned', why: 'DNS, ports, routing, connectivity investigation.' },
      { id: 'L00E', name: 'Anatomy of one HTTP request', state: 'planned', why: 'Browser → DNS → proxy → app → response, traced end to end.' },
    ],
  },
  {
    phase: '1 · Foundations',
    items: [
      { id: 'P01', name: 'Proxmox + Terraform VM provisioning', state: 'live', why: 'Repeatable VMs from code.' },
      { id: 'P02', name: 'AdGuard Home DNS filtering', state: 'live', why: 'Local DNS and filtering.' },
      { id: 'P02B', name: 'Pi-hole as a second resolver', state: 'live', why: 'What DNS redundancy actually requires.' },
      { id: 'P03', name: 'Tailscale remote access', state: 'live', why: 'Reach the lab without inbound ports.' },
      { id: 'P03B', name: 'Manual WireGuard fallback', state: 'partial', why: 'It runs, but CGNAT blocks it from outside, so Tailscale is still the only way in.' },
      { id: 'P04', name: 'Caddy reverse proxy, DNS, internal TLS', state: 'live', why: 'Named services behind one proxy.' },
    ],
  },
  {
    phase: '2 · Applications & CI/CD',
    items: [
      { id: 'P05', name: 'Jellyfin media server', state: 'live', why: 'GPU transcoding inside an unprivileged container.' },
      { id: 'P06', name: 'Golden workload + Harbor registry', state: 'planned', why: 'A reference app built into an image, scanned, and pushed to a private registry.' },
      { id: 'P07', name: 'Nextcloud file service', state: 'planned', why: 'Storage and backup trade-offs.' },
      { id: 'P07B', name: 'Vaultwarden password manager', state: 'planned', why: 'Secrets handling for a personal service.' },
      { id: 'P08', name: 'Immich photo platform', state: 'planned', why: 'Resource and storage planning.' },
      { id: 'P09', name: 'Home Assistant + power monitoring', state: 'planned', why: 'Failure domains at home.' },
      { id: 'P09B', name: 'Homepage dashboard as config-as-code', state: 'live', why: 'Generated by Ansible. My own dashboard now runs next to it.' },
    ],
  },
  {
    phase: '3 · Platform engineering',
    items: [
      { id: 'P10', name: 'Prometheus, Grafana, Loki', state: 'partial', why: 'Metrics, dashboards and alerts run; logs in Loki are next. Separate from my work monitoring.' },
      { id: 'P11', name: 'Gitea + self-hosted CI runner', state: 'planned', why: 'A CI runner on infrastructure I control.' },
      { id: 'P12', name: 'Three-node k3s cluster', state: 'planned', why: 'Orchestration and failure tests. All nodes share one host, so no physical HA.' },
      { id: 'P13', name: 'GitOps with Argo CD', state: 'planned', why: 'Declarative deploys and drift reconciliation.' },
      { id: 'P14', name: '3-2-1 backups', state: 'partial', why: 'Backups with restore tests run for two apps, and one has an off-site copy. The rest is open.' },
    ],
  },
  {
    phase: '4 · Security',
    items: [
      { id: 'P15', name: 'DevSecOps pass: Trivy, gitleaks, Vault', state: 'planned', why: 'Scanning and secrets, and the difference between a scan and a gate.' },
      { id: 'P16', name: 'OPNsense + VLAN segmentation', state: 'planned', why: 'Network zones and firewall policy.' },
      { id: 'P17', name: 'Isolated AD + Kali lab (elective)', state: 'planned', why: 'Authorized security learning in an isolated environment.' },
      { id: 'P18', name: 'Public app via Cloudflare Tunnel + Access', state: 'live', why: 'Public apps go through tunnels, and Access guards the private one.' },
    ],
  },
  {
    phase: '5 · Real-world DevOps',
    items: [
      { id: 'P19', name: 'Cloud bridge: one stack to AWS', state: 'planned', why: 'A bounded AWS experiment.' },
      { id: 'P20', name: 'Incident Day', state: 'planned', why: 'Detection → diagnosis → recovery → postmortem, with real timestamps.' },
    ],
  },
];
