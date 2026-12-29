// Icon for each section of the case studies, by heading id.
const icons: Record<string, string> = {
  situation: 'l-map-pin',
  'what-it-is': 'l-map-pin',
  'my-role': 'l-user-round',
  results: 'l-chart-no-axes-column',
  coverage: 'l-chart-no-axes-column',
  'the-deployment-platform': 'l-layers',
  'what-runs-now': 'l-layers',
  'what-i-handle': 'l-list',
  'rules-for-the-content': 'l-list',
  'where-it-runs': 'l-server',
  'how-it-ships': 'l-send',
  'alert-routing': 'l-send',
  'how-an-edition-is-made': 'l-newspaper',
  'server-side-scoring': 'l-shield-check',
  'how-i-handle-an-incident': 'l-siren',
  limits: 'l-signpost',
};
const patterns: [RegExp, string][] = [
  [/fail|breaks|missed/, 'l-circle-alert'],
  [/got-wrong/, 'l-wrench'],
  [/test|game-day/, 'l-clipboard-check'],
  [/cutover/, 'l-git-pull-request-arrow'],
  [/down/, 'l-siren'],
  [/next/, 'l-arrow-right'],
];

export const stopIcon = (id: string) => icons[id] ?? patterns.find(([re]) => re.test(id))?.[1] ?? 'l-file-text';
