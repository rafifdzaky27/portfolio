# Design rationale: PitOS

**Who visits:** recruiters and hiring managers for DevOps, SRE, platform and
infrastructure roles. In under a minute they should see who Rafif is, the
headline evidence (20+ services moved off manual SSH deploys, 1,500+
production deploys in 2026 at a 1.5% steady-state failure rate, monitoring
coverage from 50% to 100%) and how to reach him.

**Idea:** the site uses the desktop from Pit Wall On-Call, the on-call game
Rafif builds and runs. That desktop is called PitOS. Each section is a window
with its own icon and colour, listed once in `src/data/apps.ts`:

| Window | What it holds |
|---|---|
| About | Photo, role, four headline numbers, CV and email |
| Work | The release path as a track, and three case studies |
| Projects | Epigraph (currently building) and four more projects with screenshots |
| Experience | Jobs and degree; each row opens a file with the details |
| Homelab | The two ways traffic reaches the Proxmox host |
| Notes | Postmortems, decisions, status and research |
| Contact | Email, phone, LinkedIn, GitHub |

About, Work and Projects are "lead" windows with a lighter title bar and a
deeper shadow. The rest are "quiet", so the first three stand out.

The dock floats at the bottom centre, so the wallpaper shows on both sides on
wide screens. The page reserves its height (`--dock-h`), so it never covers the
end of the content. On phones it becomes a full-width tab bar with five items,
and a menu in the top bar holds the other three.

**Release track:** one drawing style for every release diagram: round stops on
a line, a blue/green fork, and a dashed line for rollback. Case studies use it
as their structure too. Each section is a stop on a line beside the text, and
the contents list shows the same stops. The CI/CD study draws its results to
count: 1,581 marks for 1,581 deploy runs. Each diagram has a wide and a narrow
drawing, picked with a container query, plus a list for screen readers.

**Tokens:** copied from `pit-wall-on-call/apps/web/src/styles/tokens.css`, so
the site and the game are one system. Dark is the default. The top bar switch
sets `data-theme="light"` on `<html>` and saves the choice in `localStorage`
(`pitos-theme`).

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | #111217 | #f4f5f7 | Page behind the windows |
| `--panel` | #181b1f | #ffffff | Window and panel surface |
| `--text` | #d8dee9 | #1f2329 | Body text |
| `--muted` | #8e97a5 | #5a6270 | Secondary text |
| `--accent` | #3d71d9 | #2f5fc4 | Actions, links, selected node |
| `--ok` / `--warn` / `--crit` | #73bf69 / #ff9830 / #f2495c | #2a7d34 / #b85c12 / #c9283b | Status only, always with a text label |

`--faint` is lifted from the game's #5f6875 to #7d8591 so small text passes
4.5:1 contrast.

**Type:** IBM Plex Sans and IBM Plex Mono, self-hosted through Fontsource
(OFL). Interface text is 15px and labels are at least 12px. Case studies are
17px on a 28px line.

**Icons:** [Lucide](https://lucide.dev) (ISC), inlined as one sprite in
`Sprite.astro`.

**Wallpapers:** SVGs drawn at build time in `Wallpaper.astro`: Jakarta at dusk
for dark and Yogyakarta by day for light. The random numbers are seeded, so
every build draws the same scene.

**Motion:** small hover states only. The dock and the top bar mark the window
in view. All of it stops under `prefers-reduced-motion`.

**Left out on purpose:** skill bars, logo walls, team logos, hobbies,
analytics, the paper PDF (unpublished), and anything the game has that a
visitor would have to learn first (a start menu, windows that must be moved).
