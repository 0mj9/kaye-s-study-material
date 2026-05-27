// app.js — MediSpin Application Logic
// Handles: wheel rendering, spinning, CRUD, modals, localStorage

// ─────────────────────────────────────────
// STATE
// ─────────────────────────────────────────
const STORAGE_KEY = 'medispin_diseases';
let diseases = [];
let editingId = null;
let deleteTargetId = null;
let isSpinning = false;
let currentAngle = 0;
let animFrame = null;

// Color presets for the picker
const COLOR_PRESETS = [
  '#1D9E75','#E24B4A','#378ADD','#7F77DD',
  '#639922','#BA7517','#D4537E','#185FA5',
  '#993556','#888780','#E67E22','#8E44AD'
];

// ─────────────────────────────────────────
// INIT
// ─────────────────────────────────────────
function init() {
  loadDiseases();
  buildColorPresets();
  drawWheel(currentAngle);
  renderDiseaseList();
  updateDiseaseCount();
}

function loadDiseases() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    diseases = saved ? JSON.parse(saved) : [...DEFAULT_DISEASES];
  } catch (e) {
    diseases = [...DEFAULT_DISEASES];
  }
}

function saveDiseases() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(diseases));
}

// ─────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────
function setView(view) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('view-' + view).classList.add('active');
  document.querySelector(`[data-view="${view}"]`).classList.add('active');
  if (view === 'manage') renderDiseaseList();
  if (view === 'wheel') { drawWheel(currentAngle); }
}

// ─────────────────────────────────────────
// WHEEL DRAWING
// ─────────────────────────────────────────
function drawWheel(angle) {
  const canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2;
  const outerR = W / 2 - 4;
  const innerR = 38;
  const count = diseases.length;
  ctx.clearRect(0, 0, W, H);

  if (count === 0) {
    ctx.fillStyle = '#f1f4f6';
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#9aaab8';
    ctx.font = '500 15px DM Sans, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('No diseases — add some!', cx, cy);
    return;
  }

  const arc = (Math.PI * 2) / count;

  diseases.forEach((d, i) => {
    const startA = angle + i * arc;
    const endA = startA + arc;

    // Slice
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outerR, startA, endA);
    ctx.closePath();
    ctx.fillStyle = d.color || '#1D9E75';
    ctx.fill();

    // Separator line
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Label
    const midA = startA + arc / 2;
    const labelR = outerR * 0.68;
    const lx = cx + Math.cos(midA) * labelR;
    const ly = cy + Math.sin(midA) * labelR;

    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(midA + Math.PI / 2);

    const maxW = arc * outerR * 0.85;
    const fontSize = count > 14 ? 10 : count > 10 ? 11 : 13;
    ctx.font = `500 ${fontSize}px DM Sans, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Truncate text if needed
    let label = d.name;
    while (ctx.measureText(label).width > maxW && label.length > 4) {
      label = label.slice(0, -1);
    }
    if (label !== d.name) label = label.trim() + '…';
    ctx.fillText(label, 0, 0);
    ctx.restore();
  });

  // Outer ring
  ctx.beginPath();
  ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Inner hub circle (drawn over center — hub button sits on top)
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e4e9ed';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// ─────────────────────────────────────────
// SPIN LOGIC
// ─────────────────────────────────────────
function spinWheel() {
  if (isSpinning || diseases.length === 0) return;
  isSpinning = true;
  setSpinDisabled(true);
  hidePanel();

  const extraSpins = (Math.random() * 6 + 7) * Math.PI * 2;
  const targetAngle = currentAngle + extraSpins;
  const duration = 4500 + Math.random() * 1500;
  const startTime = performance.now();
  const startAngle = currentAngle;

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 4.5);
  }

  function frame(now) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    currentAngle = startAngle + (targetAngle - startAngle) * easeOut(t);
    drawWheel(currentAngle);

    if (t < 1) {
      animFrame = requestAnimationFrame(frame);
    } else {
      currentAngle = currentAngle % (Math.PI * 2);
      isSpinning = false;
      setSpinDisabled(false);
      revealResult();
    }
  }

  animFrame = requestAnimationFrame(frame);
}

function setSpinDisabled(disabled) {
  const hub = document.getElementById('hubBtn');
  const btn = document.getElementById('spinBtn');
  if (hub) hub.disabled = disabled;
  if (btn) btn.disabled = disabled;
}

// ─────────────────────────────────────────
// REVEAL RESULT
// ─────────────────────────────────────────
function revealResult() {
  if (diseases.length === 0) return;
  const arc = (Math.PI * 2) / diseases.length;
  // Pointer is at top (-π/2). Find which slice is under it.
  const normalizedAngle = ((-Math.PI / 2 - currentAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
  const index = Math.floor(normalizedAngle / arc) % diseases.length;
  const disease = diseases[index];
  showPanel(disease);
}

// ─────────────────────────────────────────
// PANEL DISPLAY
// ─────────────────────────────────────────
function showPanel(d) {
  document.getElementById('emptyState').classList.add('hidden');
  const panel = document.getElementById('diseasePanel');
  panel.classList.remove('hidden');

  // Hero
  const hero = document.getElementById('panelHero');
  hero.style.background = d.color || '#1D9E75';

  document.getElementById('panelCategory').textContent = d.category || '';
  document.getElementById('panelTitle').textContent = d.name;
  document.getElementById('panelIcd').textContent = d.icdCode ? 'ICD-10: ' + d.icdCode : '';

  // Definition
  document.getElementById('panelDefinition').textContent = d.definition || '';

  // Symptoms
  renderPills('panelSymptoms', d.symptoms || [], 'pill-sym');

  // Treatments
  renderPills('panelTreatments', d.treatments || [], 'pill-treat');

  // Prevention
  renderPills('panelPrevention', d.prevention || [], 'pill-prev');

  // Doctor
  document.getElementById('panelDoctor').textContent = d.seeDoctor || '';

  // Force re-animation
  panel.style.animation = 'none';
  panel.offsetHeight; // reflow
  panel.style.animation = '';
}

function hidePanel() {
  document.getElementById('emptyState').classList.remove('hidden');
  document.getElementById('diseasePanel').classList.add('hidden');
}

function renderPills(containerId, items, cls) {
  const el = document.getElementById(containerId);
  el.innerHTML = items.map(item =>
    `<span class="pill ${cls}">${escapeHtml(item)}</span>`
  ).join('');
}

// ─────────────────────────────────────────
// MANAGE / CRUD
// ─────────────────────────────────────────
function renderDiseaseList() {
  const query = (document.getElementById('searchBar')?.value || '').toLowerCase().trim();
  const grid = document.getElementById('diseaseGrid');
  if (!grid) return;

  const filtered = diseases.filter(d =>
    d.name.toLowerCase().includes(query) ||
    (d.category || '').toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--gray-400);font-size:14px;">
      ${query ? `No results for "<strong>${escapeHtml(query)}</strong>"` : 'No diseases yet. Click <strong>Add Disease</strong> to get started.'}
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(d => `
    <div class="disease-card">
      <div class="card-stripe" style="background:${d.color || '#1D9E75'}"></div>
      <div class="card-body">
        <div class="card-top">
          <div class="card-name">${escapeHtml(d.name)}</div>
          <div class="card-actions">
            <button class="card-action-btn edit" onclick="openModal('${d.id}')" title="Edit">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="card-action-btn delete" onclick="openDelete('${d.id}')" title="Delete">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
        <div class="card-meta">
          <span class="card-cat">${escapeHtml(d.category || 'General')}</span>
          ${d.icdCode ? `<span class="card-icd">${escapeHtml(d.icdCode)}</span>` : ''}
        </div>
        <p class="card-def">${escapeHtml(d.definition || '')}</p>
      </div>
    </div>
  `).join('');

  updateDiseaseCount();
}

function updateDiseaseCount() {
  const el = document.getElementById('diseaseCount');
  if (el) el.textContent = `${diseases.length} disease${diseases.length !== 1 ? 's' : ''} in the wheel`;
}

// ─────────────────────────────────────────
// MODAL — ADD / EDIT
// ─────────────────────────────────────────
function openModal(id) {
  editingId = id || null;
  const isEdit = !!id;
  document.getElementById('modalTitle').textContent = isEdit ? 'Edit Disease' : 'Add New Disease';
  document.getElementById('modalSaveBtn').textContent = isEdit ? 'Save Changes' : 'Save Disease';

  if (isEdit) {
    const d = diseases.find(x => x.id === id);
    if (!d) return;
    setValue('f-name', d.name);
    setValue('f-category', d.category || '');
    setValue('f-icd', d.icdCode || '');
    setValue('f-definition', d.definition || '');
    setValue('f-symptoms', (d.symptoms || []).join(', '));
    setValue('f-treatments', (d.treatments || []).join(', '));
    setValue('f-prevention', (d.prevention || []).join(', '));
    setValue('f-doctor', d.seeDoctor || '');
    document.getElementById('f-color').value = d.color || '#1D9E75';
    highlightPreset(d.color);
  } else {
    clearForm();
  }

  document.getElementById('modalOverlay').classList.remove('hidden');
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('modalOverlay')) return;
  document.getElementById('modalOverlay').classList.add('hidden');
  editingId = null;
}

function saveDisease() {
  const name = getValue('f-name').trim();
  const category = getValue('f-category').trim();
  const definition = getValue('f-definition').trim();

  if (!name) { flashInput('f-name', 'Disease name is required'); return; }
  if (!category) { flashInput('f-category', 'Category is required'); return; }
  if (!definition) { flashInput('f-definition', 'Definition is required'); return; }

  const entry = {
    id: editingId || String(Date.now()),
    name,
    category,
    icdCode: getValue('f-icd').trim(),
    color: document.getElementById('f-color').value,
    definition,
    symptoms: parseList('f-symptoms'),
    treatments: parseList('f-treatments'),
    prevention: parseList('f-prevention'),
    seeDoctor: getValue('f-doctor').trim()
  };

  if (editingId) {
    const idx = diseases.findIndex(d => d.id === editingId);
    if (idx > -1) diseases[idx] = entry;
  } else {
    diseases.push(entry);
  }

  saveDiseases();
  renderDiseaseList();
  drawWheel(currentAngle);
  updateDiseaseCount();
  document.getElementById('modalOverlay').classList.add('hidden');
  editingId = null;
  showToast(editingId ? 'Disease updated!' : `"${name}" added to the wheel!`);
}

// ─────────────────────────────────────────
// DELETE
// ─────────────────────────────────────────
function openDelete(id) {
  deleteTargetId = id;
  const d = diseases.find(x => x.id === id);
  document.getElementById('deleteName').textContent = d ? d.name : 'this disease';
  document.getElementById('deleteOverlay').classList.remove('hidden');
}

function closeDelete(e) {
  if (e && e.target !== document.getElementById('deleteOverlay')) return;
  document.getElementById('deleteOverlay').classList.add('hidden');
  deleteTargetId = null;
}

function confirmDelete() {
  if (!deleteTargetId) return;
  const d = diseases.find(x => x.id === deleteTargetId);
  diseases = diseases.filter(x => x.id !== deleteTargetId);
  saveDiseases();
  renderDiseaseList();
  drawWheel(currentAngle);
  updateDiseaseCount();
  hidePanel();
  document.getElementById('deleteOverlay').classList.add('hidden');
  deleteTargetId = null;
  if (d) showToast(`"${d.name}" removed`);
}

// ─────────────────────────────────────────
// COLOR PRESETS
// ─────────────────────────────────────────
function buildColorPresets() {
  const container = document.getElementById('colorPresets');
  if (!container) return;
  container.innerHTML = COLOR_PRESETS.map(c =>
    `<div class="color-preset" style="background:${c}" data-color="${c}" onclick="selectPreset('${c}')"></div>`
  ).join('');
}

function selectPreset(color) {
  document.getElementById('f-color').value = color;
  highlightPreset(color);
}

function highlightPreset(color) {
  document.querySelectorAll('.color-preset').forEach(el => {
    el.classList.toggle('selected', el.dataset.color === color);
  });
}

// ─────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────
function getValue(id) {
  return document.getElementById(id)?.value || '';
}
function setValue(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}
function clearForm() {
  ['f-name','f-category','f-icd','f-definition','f-symptoms','f-treatments','f-prevention','f-doctor']
    .forEach(id => setValue(id, ''));
  document.getElementById('f-color').value = '#1D9E75';
  highlightPreset('#1D9E75');
}
function parseList(id) {
  return getValue(id).split(',').map(s => s.trim()).filter(Boolean);
}
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function flashInput(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.borderColor = 'var(--red-400)';
  el.focus();
  setTimeout(() => { el.style.borderColor = ''; }, 2000);
  showToast(msg);
}

// ─────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ─────────────────────────────────────────
// KEYBOARD SHORTCUTS
// ─────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeDelete();
  }
  if (e.key === ' ' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault();
    if (document.getElementById('view-wheel').classList.contains('active')) {
      spinWheel();
    }
  }
});

// ─────────────────────────────────────────
// START
// ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
