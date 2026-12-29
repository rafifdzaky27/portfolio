// The résumé as terminal text: `curl -sL rafifdzaky.com` gets the coloured
// version (Caddy rewrites / to /cli.txt for curl, wget and HTTPie), and
// /resume.txt is the same text without colour codes.
import { person, experience, skills, education, credentials } from './profile';
import { devopsStart, monthsSince, formatDuration } from './time';
import { build } from './build';

const W = 76;
const esc = (code: string) => `\x1b[${code}m`;

export function resumeText(color: boolean) {
  const c = (code: string, s: string) => (color ? esc(code) + s + esc('0') : s);
  const bold = (s: string) => c('1', s);
  const teal = (s: string) => c('36', s);
  const dim = (s: string) => c('2', s);
  const green = (s: string) => c('32', s);

  // `first` is how many columns the first line already uses (its prefix); later
  // lines start with `indent`. Every line stays within W columns.
  const wrap = (text: string, indent: string, first = indent.length) => {
    const lines: string[] = [];
    let line = '';
    for (const word of text.split(/\s+/)) {
      const used = lines.length ? indent.length : first;
      if (used + (line ? line.length + 1 : 0) + word.length > W && line) {
        lines.push(line);
        line = word;
      } else line = line ? `${line} ${word}` : word;
    }
    if (line) lines.push(line);
    return lines.map((l, i) => (i ? indent : '') + l).join('\n');
  };

  const cmd = (s: string) => `\n${teal('$')} ${bold(s)}`;
  const title = `${person.name.toUpperCase()}  ·  ${person.role}`;
  const bar = '─'.repeat(title.length + 4);
  const out: string[] = [];

  out.push(
    '',
    teal(`  ┌${bar}┐`),
    `${teal('  │')}  ${bold(title)}  ${teal('│')}`,
    teal(`  └${bar}┘`),
    `  ${person.location} · ${person.email} · ${person.phone}`,
    `  ${dim(`${formatDuration(monthsSince(devopsStart))} in DevOps`)}`,
  );

  out.push(
    cmd('whoami'),
    wrap(
      `DevOps Engineer at ${person.employer}, owning CI/CD, Linux servers and observability for 20+ production services. I built a versioned blue/green deployment platform and raised monitoring coverage from 50% to 100%. Full-stack background in Node.js, React and Laravel.`,
      '',
    ),
  );

  out.push(cmd('cat experience.log'));
  for (const r of experience) {
    const head = `▸ ${r.title} @ ${r.org} (${r.period})`;
    if (head.length <= W) out.push(`${green('▸')} ${bold(r.title)} ${dim('@')} ${r.org} ${dim(`(${r.period})`)}`);
    else out.push(`${green('▸')} ${bold(r.title)}`, `  ${dim('@')} ${r.org} ${dim(`(${r.period})`)}`);
    for (const p of r.points) out.push(`  • ${wrap(p, '    ')}`);
    out.push('');
  }

  out.push(cmd('cat skills.yml'));
  for (const g of [skills.work, skills.lab, skills.learning]) {
    out.push(`${teal(g.label.toLowerCase().replace(/ /g, '_'))}:  ${dim(`# ${g.note}`)}`);
    for (const a of g.groups) {
      const key = `  ${a.area.toLowerCase()}: `;
      out.push(key + wrap(a.items.join(', '), '    ', key.length));
    }
  }

  out.push(
    cmd('cat education'),
    `${bold(education.degree)}, ${education.school}`,
    `GPA ${education.gpa} · ${education.honours} · ${education.years}`,
    dim(education.status),
  );

  out.push(cmd('ls certs/'));
  for (const cr of credentials) {
    const tail = `· ${cr.issuer} · ${cr.period}`;
    if (`${cr.name} ${tail}`.length <= W) out.push(`${cr.name} ${dim(tail)}`);
    else out.push(cr.name, `  ${dim(tail)}`);
  }

  out.push(
    cmd('cat links'),
    `site      https://rafifdzaky.com`,
    `resume    https://rafifdzaky.com${person.resumePdf}`,
    `github    ${person.github}`,
    `linkedin  ${person.linkedin}`,
  );

  out.push(
    '',
    dim('# served from my homelab: Cloudflare → Tunnel → Caddy'),
    dim(`# release ${build.sha}, built ${build.builtAt.slice(0, 16).replace('T', ' ')} UTC`),
    `${green('✓')} hiring? ${bold(`mail ${person.email}`)}`,
    '',
  );

  return out.join('\n');
}
