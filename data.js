/* ═══════════════════════════════════════════════════════════════════════════
   DevOps Flow Manager — data.js
   All mock data for pipelines, environments, artifacts, settings
   ═══════════════════════════════════════════════════════════════════════════ */

const PIPELINE_STAGES = [
  {
    id: 'build',
    name: 'Build',
    icon: '🏗️',
    sub: 'Docker · Node 20',
    status: 'done',
    duration: '1m 12s',
    progress: 100,
    color: 'var(--green)'
  },
  {
    id: 'test',
    name: 'Test',
    icon: '🧪',
    sub: 'Jest · Coverage',
    status: 'done',
    duration: '2m 04s',
    progress: 100,
    color: 'var(--green)'
  },
  {
    id: 'scan',
    name: 'Lint & Scan',
    icon: '🔍',
    sub: 'ESLint · Snyk',
    status: 'done',
    duration: '0m 48s',
    progress: 100,
    color: 'var(--green)'
  },
  {
    id: 'deploy-staging',
    name: 'Deploy Staging',
    icon: '📦',
    sub: 'K8s · us-east-1',
    status: 'running',
    duration: '1m 22s…',
    progress: 62,
    color: 'var(--blue)'
  },
  {
    id: 'e2e',
    name: 'E2E Tests',
    icon: '🤖',
    sub: 'Playwright',
    status: 'pending',
    duration: '—',
    progress: 0,
    color: 'var(--muted)'
  },
  {
    id: 'prod',
    name: 'Deploy Prod',
    icon: '🚀',
    sub: 'K8s · Canary',
    status: 'pending',
    duration: '—',
    progress: 0,
    color: 'var(--muted)'
  }
];

const STAGE_JOBS = {
  build: [
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'install-deps', runner: 'runner-01', dur: '0m 22s', tag: 'cached', tagClass: 'tag-purple' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'compile-ts', runner: 'runner-01', dur: '0m 31s', tag: 'passed', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'lint-check', runner: 'runner-01', dur: '0m 08s', tag: 'clean', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'build-docker', runner: 'runner-02', dur: '0m 19s', tag: 'pushed', tagClass: 'tag-green' },
  ],
  test: [
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'unit-tests', runner: 'runner-03', dur: '1m 02s', tag: '218 passed', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'integration-tests', runner: 'runner-04', dur: '0m 48s', tag: '47 passed', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'snapshot-tests', runner: 'runner-03', dur: '0m 10s', tag: 'matched', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'coverage-report', runner: 'runner-03', dur: '0m 04s', tag: '87.6%', tagClass: 'tag-cyan' },
  ],
  scan: [
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'eslint', runner: 'runner-01', dur: '0m 08s', tag: '0 errors', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'prettier-check', runner: 'runner-01', dur: '0m 04s', tag: 'formatted', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'snyk-scan', runner: 'runner-01', dur: '0m 21s', tag: 'no vulns', tagClass: 'tag-green' },
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'trivy-image-scan', runner: 'runner-02', dur: '0m 15s', tag: 'clean', tagClass: 'tag-green' },
  ],
  'deploy-staging': [
    { icon: '✅', iconBg: 'var(--green-bg)', iconColor: 'var(--green)', name: 'update-k8s-config', runner: 'runner-05', dur: '0m 12s', tag: 'applied', tagClass: 'tag-green' },
    { icon: '⏳', iconBg: 'var(--blue-bg)', iconColor: 'var(--blue)', name: 'rolling-deploy', runner: 'runner-05', dur: '1m 10s…', tag: 'in progress', tagClass: 'tag-blue' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'health-check', runner: 'runner-05', dur: '—', tag: 'waiting', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'smoke-tests', runner: '—', dur: '—', tag: 'waiting', tagClass: 'tag-gray' },
  ],
  e2e: [
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'browser-tests-chrome', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'browser-tests-firefox', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'api-contract-tests', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'visual-regression', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
  ],
  prod: [
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'canary-deploy-5pct', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'monitor-metrics-30min', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'full-rollout', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
    { icon: '○', iconBg: 'rgba(255,255,255,0.05)', iconColor: 'var(--muted)', name: 'notify-slack', runner: '—', dur: '—', tag: 'pending', tagClass: 'tag-gray' },
  ]
};

const STAGE_LOGS = {
  build: [
    { t: '00:00', l: 'info', m: 'Pipeline #1848 triggered by push to main (a3f92d1)' },
    { t: '00:01', l: 'info', m: 'Pulling base image node:20-alpine…' },
    { t: '00:06', l: 'ok',   m: 'Cache restored: node_modules (HIT, saved 18s)' },
    { t: '00:08', l: 'info', m: 'Running: npm ci --production=false' },
    { t: '00:22', l: 'ok',   m: 'Dependencies installed (612 packages)' },
    { t: '00:23', l: 'info', m: 'Compiling TypeScript (tsc --noEmit)…' },
    { t: '00:54', l: 'ok',   m: 'TypeScript compiled. No errors found.' },
    { t: '00:55', l: 'info', m: 'Building Docker image registry.io/app:a3f92d1…' },
    { t: '01:12', l: 'ok',   m: 'Image pushed to registry (186 MB, 3 layers cached)' },
  ],
  test: [
    { t: '01:14', l: 'info', m: 'Starting test suite (Jest v29.7)' },
    { t: '01:15', l: 'info', m: 'Running 265 unit tests across 42 suites…' },
    { t: '01:48', l: 'ok',   m: 'Unit tests passed: 218/218 ✓ (0 failed, 0 skipped)' },
    { t: '01:49', l: 'info', m: 'Running integration tests…' },
    { t: '02:37', l: 'ok',   m: 'Integration tests passed: 47/47 ✓' },
    { t: '02:38', l: 'info', m: 'Generating coverage report…' },
    { t: '02:42', l: 'ok',   m: 'Coverage: 87.6% (Statements), 83.2% (Branches)' },
    { t: '02:43', l: 'warn', m: 'Coverage below threshold in: src/auth/oauth.ts (71%)' },
  ],
  scan: [
    { t: '02:45', l: 'info', m: 'Running ESLint on 134 files…' },
    { t: '02:53', l: 'ok',   m: 'ESLint: 0 errors, 0 warnings' },
    { t: '02:54', l: 'info', m: 'Running Snyk security scan…' },
    { t: '03:02', l: 'ok',   m: 'Snyk: No known vulnerabilities found' },
    { t: '03:03', l: 'info', m: 'Running Trivy image scan on registry.io/app:a3f92d1…' },
    { t: '03:12', l: 'ok',   m: 'Trivy: 0 critical, 0 high CVEs detected' },
    { t: '03:13', l: 'ok',   m: 'All security gates passed ✓' },
  ],
  'deploy-staging': [
    { t: '03:15', l: 'info', m: 'Starting deployment to staging cluster (us-east-1)' },
    { t: '03:17', l: 'info', m: 'kubectl apply -f k8s/staging/deployment.yaml' },
    { t: '03:22', l: 'ok',   m: 'ConfigMap updated: app-config-staging' },
    { t: '03:23', l: 'info', m: 'Rolling update initiated: 0/3 pods updated' },
    { t: '03:51', l: 'info', m: 'Rolling update: 1/3 pods updated (app-7d9c-xqk2p healthy)' },
    { t: '04:19', l: 'info', m: 'Rolling update: 2/3 pods updated' },
    { t: '04:26', l: 'warn', m: 'app-7d9c-r8m1q: readiness probe pending (attempt 2/5)…' },
    { t: '04:37', l: 'info', m: 'Rolling update: 3/3 pods updated' },
  ],
  e2e: [
    { t: '—', l: 'info', m: 'Waiting for staging deployment to complete…' },
  ],
  prod: [
    { t: '—', l: 'info', m: 'Waiting for E2E tests to complete…' },
  ]
};

const STAGE_ARTIFACTS = {
  build: [
    { icon: '📦', name: 'app-a3f92d1.tar.gz', type: 'build artifact', size: '42.1 MB', tag: 'available', tagClass: 'tag-green' },
    { icon: '🐳', name: 'registry.io/app:a3f92d1', type: 'docker image', size: '186 MB', tag: 'pushed', tagClass: 'tag-blue' },
  ],
  test: [
    { icon: '📊', name: 'coverage-report.html', type: 'test coverage', size: '1.2 MB', tag: '87.6%', tagClass: 'tag-cyan' },
    { icon: '📋', name: 'junit-results.xml', type: 'test results', size: '88 KB', tag: '265 tests', tagClass: 'tag-green' },
  ],
  scan: [
    { icon: '🔐', name: 'snyk-report.json', type: 'security report', size: '14 KB', tag: 'clean', tagClass: 'tag-green' },
    { icon: '🔍', name: 'trivy-scan.json', type: 'image scan', size: '31 KB', tag: 'clean', tagClass: 'tag-green' },
  ],
  'deploy-staging': [
    { icon: '📋', name: 'k8s-manifest-staging.yaml', type: 'k8s config', size: '4.2 KB', tag: 'applied', tagClass: 'tag-green' },
  ],
  e2e: [],
  prod: []
};

const STAGE_TESTS = {
  build: null,
  test: {
    passed: 265, failed: 0, skipped: 2, total: 267,
    suites: [
      { name: 'Unit Tests',        passed: 218, total: 218 },
      { name: 'Integration Tests', passed: 47,  total: 47 },
      { name: 'Snapshot Tests',    passed: 0,   total: 2 },
    ]
  },
  scan: null,
  'deploy-staging': null,
  e2e: null,
  prod: null
};

const ENVIRONMENTS = [
  {
    name: 'Production',
    health: 'healthy',
    cluster: 'eks-us-east-1',
    version: 'v1.4.1',
    replicas: '3/3',
    cpu: '34%',
    mem: '61%',
    uptime: '99.97%',
    pods: ['ok','ok','ok','ok','ok','ok'],
    lastDeploy: '3h ago',
  },
  {
    name: 'Staging',
    health: 'healthy',
    cluster: 'eks-us-east-1-staging',
    version: 'v1.4.2-rc1',
    replicas: '2/3',
    cpu: '18%',
    mem: '42%',
    uptime: '99.80%',
    pods: ['ok','ok','warn'],
    lastDeploy: '5 min ago',
  },
  {
    name: 'Development',
    health: 'healthy',
    cluster: 'eks-us-west-2-dev',
    version: 'v1.4.2-dev',
    replicas: '1/1',
    cpu: '8%',
    mem: '29%',
    uptime: '97.20%',
    pods: ['ok'],
    lastDeploy: '1h ago',
  },
];

const ARTIFACTS_ALL = [
  { icon: '🐳', name: 'registry.io/app:a3f92d1', type: 'Docker Image', branch: 'main', size: '186 MB', created: '2 min ago', status: 'pushed', sc: 'tag-blue' },
  { icon: '📦', name: 'app-a3f92d1.tar.gz', type: 'Build', branch: 'main', size: '42.1 MB', created: '3 min ago', status: 'available', sc: 'tag-green' },
  { icon: '📊', name: 'coverage-report.html', type: 'Coverage', branch: 'main', size: '1.2 MB', created: '4 min ago', status: '87.6%', sc: 'tag-cyan' },
  { icon: '📋', name: 'junit-results.xml', type: 'Test Results', branch: 'main', size: '88 KB', created: '4 min ago', status: '265 tests', sc: 'tag-green' },
  { icon: '🔐', name: 'snyk-report.json', type: 'Security', branch: 'main', size: '14 KB', created: '5 min ago', status: 'clean', sc: 'tag-green' },
  { icon: '🐳', name: 'registry.io/app:f8b3e21', type: 'Docker Image', branch: 'main', size: '184 MB', created: '3h ago', status: 'outdated', sc: 'tag-gray' },
  { icon: '📦', name: 'app-f8b3e21.tar.gz', type: 'Build', branch: 'staging', size: '41.7 MB', created: '3h ago', status: 'available', sc: 'tag-green' },
  { icon: '🔍', name: 'trivy-scan.json', type: 'Security', branch: 'main', size: '31 KB', created: '5 min ago', status: 'clean', sc: 'tag-green' },
];

const SETTINGS_DATA = [
  {
    section: 'Pipeline',
    rows: [
      { key: 'Default Branch', desc: 'Branch to run pipelines on by default', type: 'input', val: 'main' },
      { key: 'Auto-trigger', desc: 'Run pipeline on every push', type: 'toggle', val: true },
      { key: 'Parallel Jobs', desc: 'Max concurrent jobs per pipeline run', type: 'input', val: '4' },
      { key: 'Timeout (min)', desc: 'Max pipeline duration before auto-cancel', type: 'input', val: '30' },
    ]
  },
  {
    section: 'Notifications',
    rows: [
      { key: 'Slack Alerts', desc: 'Post pipeline result to #ci-cd channel', type: 'toggle', val: true },
      { key: 'Email on Failure', desc: 'Send email when pipeline fails', type: 'toggle', val: false },
      { key: 'Slack Webhook URL', desc: 'Slack incoming webhook endpoint', type: 'input', val: 'https://hooks.slack.com/…' },
    ]
  },
  {
    section: 'Docker Registry',
    rows: [
      { key: 'Registry URL', desc: 'Container image registry', type: 'input', val: 'registry.io' },
      { key: 'Image Retention', desc: 'Days to keep old images', type: 'input', val: '30' },
      { key: 'Auto-push', desc: 'Push images on every build', type: 'toggle', val: true },
    ]
  },
  {
    section: 'Security',
    rows: [
      { key: 'Snyk Scan', desc: 'Run Snyk dependency vulnerability scan', type: 'toggle', val: true },
      { key: 'Trivy Scan', desc: 'Run Trivy Docker image scan', type: 'toggle', val: true },
      { key: 'Fail on Critical CVE', desc: 'Block deploy if critical CVE found', type: 'toggle', val: true },
    ]
  },
];
