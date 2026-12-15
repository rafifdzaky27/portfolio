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
      'One Lenovo ThinkCentre M920s (Intel Core i5-8500, 6 cores, 32 GB RAM, NVMe). VMs are cloned from an Ubuntu template by Terraform.',
  },
  {
    id: '—',
    name: 'Ansible from WSL',
    state: 'live',
    summary: 'Ansible roles configure every VM Terraform creates. Secrets live in Ansible Vault.',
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
    summary: 'A Tailscale subnet router for my devices, with WireGuard as a second path that does not depend on one vendor.',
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
    summary: 'A morning newspaper that lays itself out. Its own VM from Terraform, configured by Ansible, served by nginx.',
  },
  {
    id: 'app',
    name: 'openGym',
    state: 'live',
    summary: 'A public app behind the Cloudflare Tunnel, with a nightly restic backup and a weekly restore test.',
  },
  {
    id: 'app',
    name: 'SparkyFitness',
    state: 'live',
    summary: 'A private app, not published to the internet, with a nightly restic backup and a weekly restore test.',
  },
  {
    id: 'P14',
    name: 'Backups',
    state: 'partial',
    summary:
      'Nightly restic backups for Pit Wall, openGym and SparkyFitness, each with a scheduled weekly restore test, plus vzdump. The copies are still on the same host; off-site is not done.',
  },
  {
    id: 'P18',
    name: 'Public apps through Cloudflare Tunnel',
    state: 'partial',
    summary: 'The tunnel runs and carries the public apps. Cloudflare Access is not used yet.',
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
        { name: 'WireGuard' },
        { name: 'Caddy', note: 'reverse proxy, internal TLS' },
      ],
    },
    {
      key: 'apps',
      label: 'Applications',
      nodes: [
        { name: 'This portfolio' },
        { name: 'Pit Wall On-Call' },
        { name: 'Warta Fajar' },
        { name: 'openGym' },
        { name: 'SparkyFitness', note: 'private' },
      ],
    },
    {
      key: 'media',
      label: 'Media',
      nodes: [{ name: 'Jellyfin', note: 'unprivileged LXC, Intel Quick Sync' }],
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
      { id: 'P03B', name: 'Manual WireGuard fallback', state: 'live', why: 'An access path that does not depend on one vendor.' },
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
      { id: 'P09B', name: 'Homepage dashboard as config-as-code', state: 'planned', why: 'A service directory kept in Git.' },
    ],
  },
  {
    phase: '3 · Platform engineering',
    items: [
      { id: 'P10', name: 'Prometheus, Grafana, Loki', state: 'planned', why: 'Metrics, logs and alerting for the lab itself (separate from my work monitoring).' },
      { id: 'P11', name: 'Gitea + self-hosted CI runner', state: 'planned', why: 'A CI runner on infrastructure I control.' },
      { id: 'P12', name: 'Three-node k3s cluster', state: 'planned', why: 'Orchestration and failure tests. All nodes share one host, so no physical HA.' },
      { id: 'P13', name: 'GitOps with Argo CD', state: 'planned', why: 'Declarative deploys and drift reconciliation.' },
      { id: 'P14', name: '3-2-1 backups', state: 'partial', why: 'Local backups with restore tests run; the off-site copy is not done.' },
    ],
  },
  {
    phase: '4 · Security',
    items: [
      { id: 'P15', name: 'DevSecOps pass: Trivy, gitleaks, Vault', state: 'planned', why: 'Scanning and secrets, and the difference between a scan and a gate.' },
      { id: 'P16', name: 'OPNsense + VLAN segmentation', state: 'planned', why: 'Network zones and firewall policy.' },
      { id: 'P17', name: 'Isolated AD + Kali lab (elective)', state: 'planned', why: 'Authorized security learning in an isolated environment.' },
      { id: 'P18', name: 'Public app via Cloudflare Tunnel + Access', state: 'partial', why: 'The tunnel runs; Access is not used yet.' },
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
