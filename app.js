/* ═══════════════════════════════════════════════════════════════════════════
   DevOps Flow Manager — app.js
   Full application logic: routing, rendering, interactivity, live updates
   ═══════════════════════════════════════════════════════════════════════════ */

'use strict';

/* ── State ── */
let selectedStage   = 'build';
let selectedDetailTab = 'jobs';
let currentPage     = 'pipelines';
let runProgress     = 58;
let runningTimer    = null;
let stages          = JSON.parse(JSON.stringify(PIPELINE_STAGES)); // deep copy

/* ═══════════════════════════════════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderPipelineStages();
  renderDetailPanel('build', 'jobs');
  renderEnvironmentsPage();
  renderArtifactsPage();
  renderSettingsPage();
  bindMainNav();
  bindDetailTabs();
  startProgressTick();
  setTimeout(() => showToast('Pipeline #1848 is running…', 'info'), 800);
});

/* ═══════════════════════════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════════════════════════ */
function bindMainNav() {
  document.querySelectorAll('#main-nav .nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll('#main-nav .nav-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      const page = document.getElementById('page-' + tab);
      if (page) page.classList.add('active');
      currentPage = tab;
    });
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   PIPELINE STAGES
   ═══════════════════════════════════════════════════════════════════════════ */
function renderPipelineStages() {
  const container = document.getElementById('pipeline-stages');
  container.innerHTML = '';

  stages.forEach((stage, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'stage-wrap';

    // Connector before each stage except the first
    if (i > 0) {
      const prevStatus = stages[i - 1].status;
      const connClass = prevStatus === 'done' ? 'done' : prevStatus === 'running' ? 'running' : '';
      wrap.innerHTML += `<div class="connector-wrap"><div class="connector ${connClass}"></div></div>`;
    }

    // Status icon
    let statusIcon = '';
    if (stage.status === 'done')    statusIcon = '✅';
    else if (stage.status === 'running') statusIcon = '<span class="spin">◌</span>';
    else if (stage.status === 'failed')  statusIcon = '❌';
    else statusIcon = '<span style="color:var(--muted)">○</span>';

    const isSelected = stage.id === selectedStage;
    const stageEl = document.createElement('div');
    stageEl.id = 'stage-' + stage.id;
    stageEl.className = `stage ${stage.status}${isSelected ? ' selected' : ''}`;
    stageEl.onclick = () => selectStage(stage.id);

    stageEl.innerHTML = `
      <div class="stage-header">
        <span class="stage-icon">${stage.icon}</span>
        <span class="stage-status">${statusIcon}</span>
      </div>
      <div class="stage-name">${stage.name}</div>
      <div class="stage-sub">${stage.sub}</div>
      <div class="stage-time">${stage.duration}</div>
      <div class="stage-bar">
        <div class="stage-bar-fill" style="width:${stage.progress}%;background:${stage.color}"></div>
      </div>
    `;

    wrap.appendChild(stageEl);
    container.appendChild(wrap);
  });
}

function selectStage(id) {
  selectedStage = id;
  document.querySelectorAll('.stage').forEach(el => el.classList.remove('selected'));
  const el = document.getElementById('stage-' + id);
  if (el) el.classList.add('selected');
  const stageObj = stages.find(s => s.id === id);
  const name = stageObj ? stageObj.name : id;
  document.getElementById('detail-title').textContent = name + ' — ' + capitalize(selectedDetailTab);
  renderDetailPanel(id, selectedDetailTab);
}

/* ═══════════════════════════════════════════════════════════════════════════
   DETAIL PANEL
   ═══════════════════════════════════════════════════════════════════════════ */
function bindDetailTabs() {
  document.querySelectorAll('#detail-tabs .detail-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDetailTab = btn.dataset.dtab;
      document.querySelectorAll('#detail-tabs .detail-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const stageObj = stages.find(s => s.id === selectedStage);
      document.getElementById('detail-title').textContent =
        (stageObj ? stageObj.name : selectedStage) + ' — ' + capitalize(selectedDetailTab);
      renderDetailPanel(selectedStage, selectedDetailTab);
    });
  });
}

function renderDetailPanel(stageId, tab) {
  // Show/hide tab content
  ['jobs','logs','artifacts','tests'].forEach(t => {
    const el = document.getElementById('dtab-' + t);
    if (el) el.style.display = t === tab ? '' : 'none';
  });

  if (tab === 'jobs')      renderJobs(stageId);
  if (tab === 'logs')      renderLogs(stageId);
  if (tab === 'artifacts') renderArtifactsDetail(stageId);
  if (tab === 'tests')     renderTests(stageId);
}

/* ── Jobs ── */
function renderJobs(stageId) {
  const jobs = STAGE_JOBS[stageId] || [];
  const container = document.getElementById('jobs-container');
  if (!jobs.length) {
    container.innerHTML = '<div style="padding:20px 14px;color:var(--muted);font-size:12px">No jobs for this stage yet.</div>';
    return;
  }
  container.innerHTML = jobs.map(j => `
    <div class="job-row">
      <div class="job-icon" style="background:${j.iconBg};color:${j.iconColor}">${j.icon}</div>
      <div class="job-name">${j.name}</div>
      <div class="job-runner">${j.runner}</div>
      <div class="job-dur">${j.dur}</div>
      <span class="job-tag ${j.tagClass}">${j.tag}</span>
    </div>
  `).join('');
}

/* ── Logs ── */
function renderLogs(stageId) {
  const logs = STAGE_LOGS[stageId] || [{ t:'—', l:'info', m:'No logs available for this stage yet.' }];
  const container = document.getElementById('log-container');
  const lvlClass = { info:'log-level-info', ok:'log-level-ok', warn:'log-level-warn', err:'log-level-err' };
  container.innerHTML = logs.map(l =>
    `<div class="log-line">
      <span class="log-time">${l.t}</span>
      <span class="${lvlClass[l.l]||'log-level-info'}">[${l.l.toUpperCase()}]</span>
      <span class="log-msg">${l.m}</span>
    </div>`
  ).join('');
  // Auto-scroll to bottom
  container.scrollTop = container.scrollHeight;
}

/* ── Artifacts (detail) ── */
function renderArtifactsDetail(stageId) {
  const arts = STAGE_ARTIFACTS[stageId] || [];
  const container = document.getElementById('artifacts-container');
  if (!arts.length) {
    container.innerHTML = '<div style="padding:20px 14px;color:var(--muted);font-size:12px">No artifacts generated by this stage.</div>';
    return;
  }
  container.innerHTML = arts.map(a => `
    <div class="job-row">
      <div class="job-icon" style="background:rgba(255,255,255,0.05);font-size:14px">${a.icon}</div>
      <div class="job-name" style="font-family:var(--font-mono);font-size:10px">${a.name}</div>
      <div class="job-runner">${a.type}</div>
      <div class="job-dur">${a.size}</div>
      <span class="job-tag ${a.tagClass}">${a.tag}</span>
    </div>
  `).join('');
}

/* ── Test Results ── */
function renderTests(stageId) {
  const data = STAGE_TESTS[stageId];
  const container = document.getElementById('test-container');
  if (!data) {
    container.innerHTML = '<div style="padding:20px;color:var(--muted);font-size:12px">No test data available for this stage.</div>';
    return;
  }

  const suiteBars = data.suites.map(s => {
    const pct = Math.round((s.passed / Math.max(s.total, 1)) * 100);
    const color = pct === 100 ? 'var(--green)' : pct > 80 ? 'var(--amber)' : 'var(--red)';
    return `
      <div class="test-bar-row">
        <div class="test-bar-label">${s.name}</div>
        <div class="test-bar-wrap"><div class="test-bar-fill" style="width:${pct}%;background:${color}"></div></div>
        <div class="test-bar-count">${s.passed}/${s.total}</div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    ${suiteBars}
    <hr class="env-divider" style="margin-top:4px">
    <div class="test-stats-row">
      <div class="test-stat">
        <span class="test-stat-num" style="color:var(--green)">${data.passed}</span>
        <span class="test-stat-lbl">Passed</span>
      </div>
      <div class="test-stat">
        <span class="test-stat-num" style="color:var(--red)">${data.failed}</span>
        <span class="test-stat-lbl">Failed</span>
      </div>
      <div class="test-stat">
        <span class="test-stat-num" style="color:var(--amber)">${data.skipped}</span>
        <span class="test-stat-lbl">Skipped</span>
      </div>
      <div class="test-stat">
        <span class="test-stat-num">${data.total}</span>
        <span class="test-stat-lbl">Total</span>
      </div>
    </div>
  `;
}

/* ═══════════════════════════════════════════════════════════════════════════
   ENVIRONMENTS PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function renderEnvironmentsPage() {
  const grid = document.getElementById('env-grid');
  grid.innerHTML = ENVIRONMENTS.map(env => {
    const podDots = env.pods.map(p =>
      `<span class="pod-pill ${p === 'warn' ? 'warn' : p === 'dead' ? 'dead' : ''}" title="Pod: ${p}"></span>`
    ).join('');

    return `
      <div class="env-card">
        <div class="env-card-header">
          <div class="env-name">${env.name}</div>
          <span class="env-health ${env.health}">${env.health}</span>
        </div>
        <div class="env-stat-row">
          <div class="env-stat">
            <span class="env-stat-val">${env.version}</span>
            <span class="env-stat-lbl">Version</span>
          </div>
          <div class="env-stat">
            <span class="env-stat-val" style="color:var(--blue)">${env.replicas}</span>
            <span class="env-stat-lbl">Replicas</span>
          </div>
          <div class="env-stat">
            <span class="env-stat-val" style="color:var(--amber)">${env.cpu}</span>
            <span class="env-stat-lbl">CPU</span>
          </div>
          <div class="env-stat">
            <span class="env-stat-val" style="color:var(--cyan)">${env.mem}</span>
            <span class="env-stat-lbl">Memory</span>
          </div>
        </div>
        <hr class="env-divider">
        <div>
          <div style="font-size:9px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px">Pods</div>
          <div class="env-pods">${podDots}</div>
        </div>
        <div style="font-size:10px;color:var(--muted)">
          Last deploy: <strong style="color:var(--text)">${env.lastDeploy}</strong> &nbsp;·&nbsp;
          Uptime: <strong style="color:var(--green)">${env.uptime}</strong>
        </div>
        <div class="env-footer">
          <button class="env-btn" onclick="showToast('Opening logs for ${env.name}…','info')">Logs</button>
          <button class="env-btn" onclick="showToast('Scaling ${env.name}…','info')">Scale</button>
          <button class="env-btn danger" onclick="confirmRollback('${env.name}')">Rollback</button>
        </div>
      </div>
    `;
  }).join('');
}

function confirmRollback(envName) {
  if (confirm(`Rollback ${envName} to previous version?`)) {
    showToast(`Rollback initiated for ${envName}`, 'success');
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   ARTIFACTS PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function renderArtifactsPage() {
  const tbody = document.getElementById('artifacts-tbody');
  tbody.innerHTML = ARTIFACTS_ALL.map(a => `
    <tr>
      <td><span class="artifact-icon">${a.icon}</span> <span class="artifact-name">${a.name}</span></td>
      <td>${a.type}</td>
      <td><span style="font-family:var(--font-mono);font-size:10px;background:var(--blue-bg);color:var(--blue);padding:2px 6px;border-radius:4px">${a.branch}</span></td>
      <td style="font-family:var(--font-mono);font-size:10px">${a.size}</td>
      <td style="color:var(--muted)">${a.created}</td>
      <td><span class="job-tag ${a.sc}">${a.status}</span></td>
    </tr>
  `).join('');
}

/* ═══════════════════════════════════════════════════════════════════════════
   SETTINGS PAGE
   ═══════════════════════════════════════════════════════════════════════════ */
function renderSettingsPage() {
  const grid = document.getElementById('settings-grid');
  grid.innerHTML = SETTINGS_DATA.map(section => `
    <div class="settings-section">
      <div class="settings-section-header">${section.section}</div>
      ${section.rows.map(row => `
        <div class="settings-row">
          <div>
            <div class="settings-key">${row.key}</div>
            <div class="settings-desc">${row.desc}</div>
          </div>
          ${row.type === 'toggle'
            ? `<label class="toggle">
                <input type="checkbox" ${row.val ? 'checked' : ''} onchange="saveSetting('${row.key}', this.checked)">
                <span class="toggle-slider"></span>
              </label>`
            : `<input class="settings-input" type="text" value="${row.val}"
                onchange="saveSetting('${row.key}', this.value)"
                onblur="saveSetting('${row.key}', this.value)">`
          }
        </div>
      `).join('')}
    </div>
  `).join('');
}

function saveSetting(key, value) {
  showToast(`Saved: ${key}`, 'success');
}

/* ═══════════════════════════════════════════════════════════════════════════
   SIDEBAR ACTIONS
   ═══════════════════════════════════════════════════════════════════════════ */
function selectBranch(el, branch) {
  document.querySelectorAll('.sidebar-item[data-branch]').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('run-branch').textContent = branch;
  showToast(`Switched to branch: ${branch}`, 'info');
}

function selectRun(el, runId) {
  document.querySelectorAll('.sidebar-item[data-run]').forEach(i => i.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('run-id').textContent = runId;
}

function selectEnv(el, envName) {
  showToast(`Viewing environment: ${envName}`, 'info');
}

/* ═══════════════════════════════════════════════════════════════════════════
   RUN CONTROLS
   ═══════════════════════════════════════════════════════════════════════════ */
function triggerRun() {
  showToast('New pipeline run triggered on main ▶', 'success');
  // Simulate a new run starting from scratch
  runProgress = 0;
  document.getElementById('main-progress').style.width = '0%';
  document.getElementById('progress-label').textContent = '0%';

  // Fake new run ID
  const newId = '#' + (1848 + Math.floor(Math.random() * 10) + 1);
  document.getElementById('run-id').textContent = newId;
  document.getElementById('run-commit').textContent = randomHash();

  // Reset stages
  stages = JSON.parse(JSON.stringify(PIPELINE_STAGES));
  stages.forEach(s => { s.status = 'pending'; s.progress = 0; s.color = 'var(--muted)'; s.duration = '—'; });
  renderPipelineStages();
  startProgressTick();
}

function deployNow() {
  showToast('🚀 Deployment to Production initiated! (5% canary rollout)', 'success');
}

function cancelRun() {
  if (confirm('Cancel the current pipeline run?')) {
    clearInterval(runningTimer);
    showToast('Pipeline run cancelled ✕', 'error');
    document.getElementById('sys-dot').className = 'status-dot warn';
    document.getElementById('sys-label').textContent = 'run cancelled';
  }
}

/* ═══════════════════════════════════════════════════════════════════════════
   LIVE PROGRESS TICKER
   ═══════════════════════════════════════════════════════════════════════════ */
function startProgressTick() {
  clearInterval(runningTimer);
  runningTimer = setInterval(() => {
    if (runProgress >= 100) {
      clearInterval(runningTimer);
      showToast('✅ Pipeline #1848 completed successfully!', 'success');
      document.getElementById('sys-dot').className = 'status-dot';
      document.getElementById('sys-label').textContent = 'all systems nominal';
      return;
    }
    runProgress = Math.min(100, runProgress + 0.25);
    const pct = Math.round(runProgress);
    document.getElementById('main-progress').style.width = runProgress + '%';
    document.getElementById('progress-label').textContent = pct + '%';

    // Update running stage progress bar
    const runningStage = stages.find(s => s.status === 'running');
    if (runningStage) {
      const stageBar = document.querySelector(`#stage-${runningStage.id} .stage-bar-fill`);
      if (stageBar) {
        runningStage.progress = Math.min(100, runningStage.progress + 0.4);
        stageBar.style.width = runningStage.progress + '%';
      }
      // Transition to next stage at 75%
      if (runningStage.progress >= 75 && runningStage.id === 'deploy-staging') {
        completeStage('deploy-staging');
        startStage('e2e');
      }
    }
  }, 600);
}

function completeStage(id) {
  const s = stages.find(st => st.id === id);
  if (!s) return;
  s.status = 'done';
  s.progress = 100;
  s.color = 'var(--green)';
  s.duration = Math.floor(Math.random() * 3) + 1 + 'm ' + Math.floor(Math.random() * 59) + 's';
  renderPipelineStages();
  if (selectedStage === id) renderDetailPanel(id, selectedDetailTab);
}

function startStage(id) {
  const s = stages.find(st => st.id === id);
  if (!s) return;
  s.status = 'running';
  s.progress = 5;
  s.color = 'var(--blue)';
  s.duration = '0m 00s…';
  renderPipelineStages();
  showToast(`Stage "${s.name}" started`, 'info');
}

/* ═══════════════════════════════════════════════════════════════════════════
   TOAST NOTIFICATIONS
   ═══════════════════════════════════════════════════════════════════════════ */
let toastTimer = null;

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  toast.textContent = (icons[type] || '') + '  ' + msg;
  toast.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ═══════════════════════════════════════════════════════════════════════════
   UTILITIES
   ═══════════════════════════════════════════════════════════════════════════ */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function randomHash() {
  return Math.random().toString(36).substr(2, 7);
}
