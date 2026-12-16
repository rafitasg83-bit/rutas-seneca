// =========================================================================
// Rutas Séneca · Aplicación editable estilo Apple (PWA Offline-First)
// =========================================================================
(function () {
  const BASE_ROUTES = Array.isArray(window.SENECA_BASE_ROUTES) ? window.SENECA_BASE_ROUTES : [];

  const CATEGORIES = [
    'Todas',
    'Evaluación y Punto de Recogida',
    'Cuaderno de Clase',
    'Asistencia y Alumnado',
    'Convivencia y Orientación',
    'Comunicaciones y PASEN',
    'Personal y Formación',
    'Documentos y Firmas',
    'FP y Empresa',
    'Centro y Secretaría'
  ];

  const QUICK_CHIPS = [
    { label: 'Punto de recogida', query: 'punto de recogida' },
    { label: 'Final de curso', query: 'final de curso' },
    { label: 'Subir boletines', query: 'boletines' },
    { label: 'Pasar lista', query: 'faltas' },
    { label: 'Autorización excursión', query: 'autorizacion' },
    { label: 'Pedir permiso', query: 'permiso' },
    { label: 'ACS / PT / AL', query: 'pt' },
    { label: 'Planes y TDE', query: 'tde' },
    { label: 'Nivel CDD', query: 'cdd' },
    { label: 'Nóminas / IRPF', query: 'nomina' }
  ];

  const STORAGE_FAVS = 'rutas_seneca_favs_v3';
  const STORAGE_CUSTOM = 'rutas_seneca_custom_v3';
  const STORAGE_OVERRIDES = 'rutas_seneca_overrides_v3';
  const STORAGE_THEME = 'rutas_seneca_theme';

  let deferredInstallPrompt = null;

  const state = {
    query: '',
    category: 'Todas',
    profile: 'all',
    platform: 'all',
    onlyFavorites: false,
    favorites: loadJSON(STORAGE_FAVS, ['boletines-punto-recogida', 'faltas-asistencia', 'poner-notas', 'permisos-licencias']),
    customRoutes: loadJSON(STORAGE_CUSTOM, []),
    overrides: loadJSON(STORAGE_OVERRIDES, {}),
    activeRouteId: null,
    editingRouteId: null,
    editorMode: 'single'
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function getAllRoutes() {
    const mergedBase = BASE_ROUTES.map((r) => {
      const ov = state.overrides[r.id];
      return ov ? { ...r, ...ov, id: r.id, edited: true } : r;
    });
    return [...state.customRoutes, ...mergedBase];
  }

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function scoreRoute(route, rawQuery) {
    const q = normalize(rawQuery);
    if (!q) return 1;

    const tokens = q.split(/\s+/).filter(Boolean);
    const titleN = normalize(route.title);
    const phasesText = (route.phases || []).map((p) => `${p.title} ${(p.path || []).join(' ')} ${p.note || ''}`).join(' ');
    const pathN = normalize((route.path || []).join(' ') + ' ' + phasesText);
    const kwN = normalize((route.keywords || []).join(' '));
    const descN = normalize((route.description || '') + ' ' + (route.tip || ''));
    const catN = normalize(`${route.category} ${route.profile} ${route.platform}`);
    const fullHaystack = `${titleN} ${kwN} ${pathN} ${descN} ${catN}`;

    let score = 0;
    for (const token of tokens) {
      let tokenScore = 0;
      if (titleN.includes(token)) tokenScore += 12;
      if (kwN.includes(token)) tokenScore += 11;
      if (pathN.includes(token)) tokenScore += 8;
      if (descN.includes(token)) tokenScore += 4;
      if (catN.includes(token)) tokenScore += 3;
      if (tokenScore === 0) {
        if (token.length >= 4 && fullHaystack.includes(token.slice(0, -1))) {
          tokenScore += 2;
        } else {
          return 0;
        }
      }
      score += tokenScore;
    }

    if (titleN.includes(q)) score += 22;
    if (kwN.includes(q)) score += 16;
    if (pathN.includes(q)) score += 10;
    return score;
  }

  function highlightText(text, query) {
    const safe = escapeHTML(text);
    const q = normalize(query);
    if (!q) return safe;
    const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
    if (!tokens.length) return safe;

    const chars = Array.from(String(text || ''));
    const normStr = chars.map((c) => normalize(c)).join('');
    const marks = new Array(chars.length).fill(false);

    for (const tok of tokens) {
      let idx = normStr.indexOf(tok);
      while (idx !== -1) {
        for (let i = idx; i < idx + tok.length && i < marks.length; i++) marks[i] = true;
        idx = normStr.indexOf(tok, idx + tok.length);
      }
    }

    let out = '';
    let inMark = false;
    for (let i = 0; i < chars.length; i++) {
      if (marks[i] && !inMark) { out += '<mark class="hl">'; inMark = true; }
      else if (!marks[i] && inMark) { out += '</mark>'; inMark = false; }
      out += escapeHTML(chars[i]);
    }
    if (inMark) out += '</mark>';
    return out;
  }

  // DOM References
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const kbdHint = document.getElementById('kbdHint');
  const quickSuggestions = document.getElementById('quickSuggestions');
  const categoryBar = document.getElementById('categoryBar');
  const profileSelect = document.getElementById('profileSelect');
  const platformSelect = document.getElementById('platformSelect');
  const secondaryControls = document.getElementById('secondaryControls');
  const mobileFilterToggle = document.getElementById('mobileFilterToggle');
  const resultsMeta = document.getElementById('resultsMeta');
  const resultsContainer = document.getElementById('resultsContainer');
  const emptyState = document.getElementById('emptyState');
  const emptyStateMsg = document.getElementById('emptyStateMsg');
  const toggleFavoritesBtn = document.getElementById('toggleFavoritesBtn');
  const favHeaderIcon = document.getElementById('favHeaderIcon');
  const favCountBadge = document.getElementById('favCountBadge');
  const detailModal = document.getElementById('detailModal');
  const editorModal = document.getElementById('editorModal');
  const manageModal = document.getElementById('manageModal');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  async function copyText(text, label = 'Ruta copiada al portapapeles') {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast(label);
  }

  function formatRouteCopyText(route) {
    if (route.phases && route.phases.length) {
      return route.phases.map((p) => `${p.title}:\n${p.path.join(' > ')}`).join('\n\n');
    }
    return (route.path || []).join(' > ');
  }

  function splitPathInput(raw) {
    return String(raw || '')
      .split(/\s*(?:>|›|→|->)\s*/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  // Theme Toggle
  function syncThemeIcons() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.getElementById('themeIconSun').classList.toggle('hidden', !isDark);
    document.getElementById('themeIconMoon').classList.toggle('hidden', isDark);
  }

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem(STORAGE_THEME, 'light');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem(STORAGE_THEME, 'dark');
    }
    syncThemeIcons();
  });

  // Favorites
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) {
      state.favorites.push(id);
      showToast('Añadida a guardadas');
    } else {
      state.favorites.splice(idx, 1);
      showToast('Eliminada de guardadas');
    }
    saveJSON(STORAGE_FAVS, state.favorites);
    renderAll();
    if (state.activeRouteId === id) updateDetailFavButton(id);
  }

  // Renderers
  function renderQuickChips() {
    quickSuggestions.querySelectorAll('button').forEach((b) => b.remove());
    QUICK_CHIPS.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.textContent = chip.label;
      btn.addEventListener('click', () => {
        state.query = chip.query;
        state.onlyFavorites = false;
        state.category = 'Todas';
        searchInput.value = chip.query;
        searchInput.focus();
        renderAll();
      });
      quickSuggestions.appendChild(btn);
    });
  }

  function renderCategories() {
    categoryBar.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const isActive = state.category === cat && !state.onlyFavorites;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(isActive));
      btn.className = `cat-pill${isActive ? ' active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        state.category = cat;
        state.onlyFavorites = false;
        renderAll();
      });
      categoryBar.appendChild(btn);
    });
  }

  function renderHeaderFavorites() {
    favCountBadge.textContent = String(state.favorites.length);
    toggleFavoritesBtn.setAttribute('aria-pressed', String(state.onlyFavorites));
    toggleFavoritesBtn.classList.toggle('active', state.onlyFavorites);
    favHeaderIcon.setAttribute('fill', state.onlyFavorites ? 'currentColor' : 'none');
  }

  function getFilteredRoutes() {
    return getAllRoutes()
      .map((route) => ({ route, score: scoreRoute(route, state.query) }))
      .filter(({ route, score }) => {
        if (score <= 0) return false;
        if (state.onlyFavorites && !state.favorites.includes(route.id)) return false;
        if (!state.onlyFavorites && state.category !== 'Todas' && route.category !== state.category) return false;
        if (state.profile !== 'all' && route.profile !== state.profile) return false;
        if (state.platform === 'iSéneca' && !(route.platform || '').includes('iSéneca')) return false;
        if (state.platform === 'Solo Web' && route.platform !== 'Solo Web') return false;
        if (state.platform === 'Portal Docente' && route.platform !== 'Portal Docente') return false;
        return true;
      })
      .sort((a, b) => {
        if (state.query.trim()) return b.score - a.score;
        const aC = a.route.custom ? 1 : 0;
        const bC = b.route.custom ? 1 : 0;
        if (aC !== bC) return bC - aC;
        return 0;
      })
      .map((x) => x.route);
  }

  function buildBreadcrumbsHTML(steps, q = '') {
    return (steps || [])
      .map((step, i, arr) => {
        const isLast = i === arr.length - 1;
        const sep = !isLast
          ? '<svg class="crumb-sep" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>'
          : '';
        return `<span class="crumb${isLast ? ' crumb-final' : ''}">${highlightText(step, q)}</span>${sep}`;
      })
      .join('');
  }

  function platformTagClass(platform) {
    if ((platform || '').includes('Portal Docente')) return 'tag tag-warning';
    if ((platform || '').includes('iSéneca')) return 'tag tag-success';
    return 'tag';
  }

  function renderResults() {
    const list = getFilteredRoutes();
    const hasQuery = state.query.trim().length > 0;

    clearSearchBtn.classList.toggle('hidden', !hasQuery);
    kbdHint.classList.toggle('hidden', hasQuery);

    const totalText = list.length === 1 ? '1 ruta encontrada' : `${list.length} rutas disponibles`;
    if (state.onlyFavorites) resultsMeta.textContent = `${totalText} · Guardadas`;
    else if (hasQuery) resultsMeta.textContent = `${totalText} para «${state.query.trim()}»`;
    else if (state.category !== 'Todas') resultsMeta.textContent = `${totalText} en ${state.category}`;
    else resultsMeta.textContent = totalText;

    resultsContainer.innerHTML = '';

    if (list.length === 0) {
      emptyState.classList.remove('hidden');
      emptyStateMsg.textContent = state.onlyFavorites
        ? 'No tienes rutas guardadas que coincidan con este filtro. Pulsa la estrella en cualquier tarjeta para tenerla siempre a mano.'
        : 'Prueba con otras palabras o pulsa «+ Añadir ruta» para incorporar este trámite a tu catálogo.';
      return;
    }

    emptyState.classList.add('hidden');
    const frag = document.createDocumentFragment();

    list.forEach((route) => {
      const isFav = state.favorites.includes(route.id);
      const hasPhases = Array.isArray(route.phases) && route.phases.length > 0;
      const card = document.createElement('article');
      card.className = 'route-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Abrir ruta: ${route.title}`);

      card.innerHTML = `
        <div>
          <div class="card-top">
            <div>
              <div class="card-kicker-row">
                <span class="card-category">${escapeHTML(route.category)}</span>
                ${hasPhases ? `<span class="badge-accent">${route.phases.length} pasos</span>` : ''}
                ${route.custom ? '<span class="badge-accent">Personalizada</span>' : ''}
                ${route.edited ? '<span class="badge-edited">Editada</span>' : ''}
              </div>
              <h3 class="card-title">${highlightText(route.title, state.query)}</h3>
            </div>
            <button type="button" data-action="fav" class="fav-icon-btn${isFav ? ' is-fav' : ''}" aria-label="${isFav ? 'Quitar de guardadas' : 'Guardar ruta'}" title="${isFav ? 'Quitar de guardadas' : 'Guardar ruta'}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </button>
          </div>
          <div class="breadcrumbs" style="margin-top:12px;">
            ${buildBreadcrumbsHTML(route.path, state.query)}
          </div>
        </div>
        <div class="card-footer">
          <div class="card-tags">
            <span class="tag">${escapeHTML(route.profile)}</span>
            <span class="${platformTagClass(route.platform)}">${escapeHTML(route.platform)}</span>
          </div>
          <div class="card-actions">
            <button type="button" data-action="edit" class="ghost-btn" title="Editar esta ruta">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 20h9"></path>
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
              </svg>
              <span>Editar</span>
            </button>
            <button type="button" data-action="copy" class="ghost-btn" title="Copiar ruta completa">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copiar</span>
            </button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        const act = e.target.closest('[data-action]');
        if (act) {
          e.stopPropagation();
          if (act.dataset.action === 'fav') toggleFavorite(route.id);
          if (act.dataset.action === 'copy') copyText(formatRouteCopyText(route));
          if (act.dataset.action === 'edit') openEditorModal(route.id);
          return;
        }
        openDetailModal(route.id);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetailModal(route.id);
        }
      });

      frag.appendChild(card);
    });

    resultsContainer.appendChild(frag);
  }

  function renderAll() {
    renderHeaderFavorites();
    renderCategories();
    renderResults();
  }

  // =========================================================================
  // Detail Sheet
  // =========================================================================
  function updateDetailFavButton(id) {
    const btn = document.getElementById('detailFavBtn');
    const isFav = state.favorites.includes(id);
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="${isFav ? 'color:var(--star)' : ''}">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
      <span>${isFav ? 'Guardada' : 'Guardar'}</span>
    `;
  }

  function openDetailModal(routeId) {
    const all = getAllRoutes();
    const route = all.find((r) => r.id === routeId);
    if (!route) return;

    state.activeRouteId = route.id;
    document.getElementById('detailTitle').textContent = route.title;
    document.getElementById('detailDesc').textContent = route.description || '';
    document.getElementById('detailDesc').classList.toggle('hidden', !route.description);

    document.getElementById('detailBadges').innerHTML = `
      <span class="tag">${escapeHTML(route.category)}</span>
      <span class="tag">${escapeHTML(route.profile)}</span>
      <span class="${platformTagClass(route.platform)}">${escapeHTML(route.platform)}</span>
      ${route.edited ? '<span class="badge-edited">Editada</span>' : ''}
      ${route.custom ? '<span class="badge-accent">Personalizada</span>' : ''}
    `;

    const hasPhases = Array.isArray(route.phases) && route.phases.length > 0;
    const singleBox = document.getElementById('singlePathBox');
    const checklistSec = document.getElementById('checklistSection');
    const multiBox = document.getElementById('multiPhaseContainer');

    if (hasPhases) {
      singleBox.classList.add('hidden');
      checklistSec.classList.add('hidden');
      multiBox.classList.remove('hidden');

      const listEl = document.getElementById('multiPhaseList');
      listEl.innerHTML = '';

      route.phases.forEach((phase, idx) => {
        const card = document.createElement('div');
        card.className = 'phase-card';
        card.innerHTML = `
          <div class="phase-head">
            <button type="button" data-check class="phase-toggle">
              <span data-circle class="step-circle">${idx + 1}</span>
              <span class="phase-title step-text">${escapeHTML(phase.title)}</span>
            </button>
            <button type="button" data-copy-phase class="ghost-btn">Copiar</button>
          </div>
          <div class="breadcrumbs phase-indent">${buildBreadcrumbsHTML(phase.path)}</div>
          ${phase.note ? `<p class="phase-note phase-indent">${escapeHTML(phase.note)}</p>` : ''}
        `;

        card.querySelector('[data-check]').addEventListener('click', () => {
          const done = card.classList.toggle('done');
          const c = card.querySelector('[data-circle]');
          c.innerHTML = done
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            : String(idx + 1);
        });

        card.querySelector('[data-copy-phase]').addEventListener('click', () => {
          copyText((phase.path || []).join(' > '));
        });

        listEl.appendChild(card);
      });
    } else {
      singleBox.classList.remove('hidden');
      checklistSec.classList.remove('hidden');
      multiBox.classList.add('hidden');

      document.getElementById('detailBreadcrumbs').innerHTML = buildBreadcrumbsHTML(route.path);
      const cl = document.getElementById('detailChecklist');
      cl.innerHTML = '';

      (route.path || []).forEach((step, idx, arr) => {
        const li = document.createElement('li');
        const isLast = idx === arr.length - 1;
        const verb = idx === 0
          ? (route.platform === 'Portal Docente' ? 'Accede a' : 'En el menú lateral izquierdo, pulsa en')
          : (isLast ? 'Selecciona la pantalla final:' : 'Despliega el apartado');

        li.innerHTML = `
          <button type="button" class="check-item">
            <span data-circle class="step-circle">${idx + 1}</span>
            <span>
              <span class="card-category" style="display:block;">${verb}</span>
              <span class="step-text" style="font-size:14px;font-weight:550;">${escapeHTML(step)}</span>
            </span>
          </button>
        `;
        const btn = li.querySelector('button');
        btn.addEventListener('click', () => {
          const done = btn.classList.toggle('done');
          const c = btn.querySelector('[data-circle]');
          c.innerHTML = done
            ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            : String(idx + 1);
        });
        cl.appendChild(li);
      });
    }

    const tipBox = document.getElementById('detailTipBox');
    tipBox.classList.toggle('hidden', !route.tip);
    document.getElementById('detailTipText').textContent = route.tip || '';

    const relSec = document.getElementById('detailRelatedSection');
    const relList = document.getElementById('detailRelatedList');
    relList.innerHTML = '';
    const rels = (route.related || []).map((id) => all.find((r) => r.id === id)).filter(Boolean);
    relSec.classList.toggle('hidden', rels.length === 0);
    rels.forEach((rel) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'related-chip';
      chip.textContent = rel.title;
      chip.addEventListener('click', () => openDetailModal(rel.id));
      relList.appendChild(chip);
    });

    document.getElementById('detailRestoreBtn').classList.toggle('hidden', !route.edited);
    document.getElementById('detailDeleteBtn').classList.toggle('hidden', !route.custom);
    document.getElementById('detailDeleteBtn').dataset.confirm = '0';
    document.getElementById('detailDeleteBtn').textContent = 'Eliminar';

    updateDetailFavButton(route.id);
    detailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeDetailModal() {
    detailModal.classList.add('hidden');
    state.activeRouteId = null;
    document.body.style.overflow = '';
  }

  // =========================================================================
  // Full Create & Edit Route Modal (Single + Multi-Phase)
  // =========================================================================
  const edSingleWrap = document.getElementById('edSingleWrap');
  const edPhasesWrap = document.getElementById('edPhasesWrap');
  const edPhasesList = document.getElementById('edPhasesList');
  const modeSingleBtn = document.getElementById('modeSingleBtn');
  const modePhasesBtn = document.getElementById('modePhasesBtn');

  function setEditorMode(mode) {
    state.editorMode = mode;
    const isPhases = mode === 'phases';
    modeSingleBtn.classList.toggle('active', !isPhases);
    modeSingleBtn.setAttribute('aria-selected', String(!isPhases));
    modePhasesBtn.classList.toggle('active', isPhases);
    modePhasesBtn.setAttribute('aria-selected', String(isPhases));
    edSingleWrap.classList.toggle('hidden', isPhases);
    edPhasesWrap.classList.toggle('hidden', !isPhases);
    if (isPhases && edPhasesList.children.length === 0) {
      addPhaseEditorRow({ title: 'Paso 1 · ', path: [], note: '' });
      addPhaseEditorRow({ title: 'Paso 2 · ', path: [], note: '' });
    }
  }

  function addPhaseEditorRow(data = {}) {
    const idx = edPhasesList.children.length + 1;
    const row = document.createElement('div');
    row.className = 'phase-editor-row';
    row.innerHTML = `
      <div class="phase-editor-head">
        <span>Fase ${idx}</span>
        <button type="button" data-remove-phase class="ghost-btn" style="color:var(--danger);height:24px;padding:0 8px;">Quitar</button>
      </div>
      <input type="text" data-p-title class="input" placeholder="Título del paso (ej. Paso 1 · Generar boletines)" value="${escapeHTML(data.title || '')}" />
      <input type="text" data-p-path class="input" placeholder="Ruta separada con > (ej. Documentos > Alumnado > Evaluación)" value="${escapeHTML((data.path || []).join(' > '))}" />
      <input type="text" data-p-note class="input" placeholder="Nota breve opcional" value="${escapeHTML(data.note || '')}" />
    `;
    row.querySelector('[data-remove-phase]').addEventListener('click', () => {
      if (edPhasesList.children.length > 1) {
        row.remove();
        Array.from(edPhasesList.children).forEach((el, i) => {
          el.querySelector('.phase-editor-head span').textContent = `Fase ${i + 1}`;
        });
      }
    });
    edPhasesList.appendChild(row);
  }

  function openEditorModal(routeId = null) {
    closeDetailModal();
    state.editingRouteId = routeId;
    edPhasesList.innerHTML = '';

    const form = document.getElementById('routeEditorForm');
    form.reset();

    if (routeId) {
      const route = getAllRoutes().find((r) => r.id === routeId);
      if (!route) return;
      document.getElementById('editorModalTitle').textContent = 'Editar ruta';
      document.getElementById('editorSubtitle').textContent = route.custom ? 'Ruta personalizada' : 'Se guardará tu versión editada (restaurable)';
      document.getElementById('edTitle').value = route.title || '';
      document.getElementById('edCategory').value = route.category || CATEGORIES[1];
      document.getElementById('edProfile').value = route.profile || 'Profesorado';
      document.getElementById('edPlatform').value = route.platform || 'Solo Web';
      document.getElementById('edDesc').value = route.description || '';
      document.getElementById('edKeywords').value = (route.keywords || []).join(', ');
      document.getElementById('edTip').value = route.tip || '';

      if (route.phases && route.phases.length) {
        setEditorMode('phases');
        edPhasesList.innerHTML = '';
        route.phases.forEach((p) => addPhaseEditorRow(p));
      } else {
        setEditorMode('single');
        document.getElementById('edPath').value = (route.path || []).join(' > ');
      }
    } else {
      document.getElementById('editorModalTitle').textContent = 'Añadir nueva ruta';
      document.getElementById('editorSubtitle').textContent = 'Se guardará inmediatamente en tu dispositivo';
      setEditorMode('single');
      if (state.query.trim()) {
        document.getElementById('edTitle').value = state.query.trim();
      }
    }

    editorModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('edTitle').focus(), 40);
  }

  function closeEditorModal() {
    editorModal.classList.add('hidden');
    state.editingRouteId = null;
    document.body.style.overflow = '';
  }

  modeSingleBtn.addEventListener('click', () => setEditorMode('single'));
  modePhasesBtn.addEventListener('click', () => setEditorMode('phases'));
  document.getElementById('addPhaseRowBtn').addEventListener('click', () => addPhaseEditorRow());

  document.getElementById('routeEditorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('edTitle').value.trim();
    const category = document.getElementById('edCategory').value;
    const profile = document.getElementById('edProfile').value;
    const platform = document.getElementById('edPlatform').value;
    const description = document.getElementById('edDesc').value.trim();
    const tip = document.getElementById('edTip').value.trim();
    const keywords = document.getElementById('edKeywords').value
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);

    let path = [];
    let phases = undefined;

    if (state.editorMode === 'phases') {
      const parsedPhases = Array.from(edPhasesList.children)
        .map((row, idx) => ({
          title: row.querySelector('[data-p-title]').value.trim() || `Paso ${idx + 1}`,
          path: splitPathInput(row.querySelector('[data-p-path]').value),
          note: row.querySelector('[data-p-note]').value.trim()
        }))
        .filter((p) => p.path.length > 0);

      if (parsedPhases.length === 0) {
        showToast('Añade al menos una ruta en los pasos');
        return;
      }
      phases = parsedPhases;
      path = parsedPhases[0].path;
    } else {
      path = splitPathInput(document.getElementById('edPath').value);
      if (path.length === 0) {
        showToast('Escribe la ruta separada con >');
        document.getElementById('edPath').focus();
        return;
      }
    }

    const payload = {
      title,
      category,
      profile,
      platform,
      path,
      ...(phases ? { phases } : { phases: undefined }),
      description,
      tip,
      keywords: keywords.length ? keywords : [title, ...path]
    };

    if (state.editingRouteId) {
      const customIdx = state.customRoutes.findIndex((r) => r.id === state.editingRouteId);
      if (customIdx !== -1) {
        state.customRoutes[customIdx] = { ...state.customRoutes[customIdx], ...payload, custom: true };
        saveJSON(STORAGE_CUSTOM, state.customRoutes);
      } else {
        state.overrides[state.editingRouteId] = payload;
        saveJSON(STORAGE_OVERRIDES, state.overrides);
      }
      const editedId = state.editingRouteId;
      closeEditorModal();
      renderAll();
      showToast('Ruta actualizada');
      openDetailModal(editedId);
    } else {
      const newRoute = {
        id: 'custom-' + Date.now(),
        ...payload,
        related: [],
        custom: true
      };
      state.customRoutes.unshift(newRoute);
      saveJSON(STORAGE_CUSTOM, state.customRoutes);
      closeEditorModal();
      state.onlyFavorites = false;
      state.category = 'Todas';
      state.query = '';
      searchInput.value = '';
      renderAll();
      showToast('Nueva ruta guardada');
    }
  });

  // =========================================================================
  // Manage Catalog, Export/Import JSON & PWA Install
  // =========================================================================
  function openManageModal() {
    document.getElementById('statTotal').textContent = String(getAllRoutes().length);
    document.getElementById('statCustom').textContent = String(state.customRoutes.length);
    document.getElementById('statEdited').textContent = String(Object.keys(state.overrides).length);
    manageModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeManageModal() {
    manageModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.getElementById('openManageBtn').addEventListener('click', openManageModal);
  document.getElementById('closeManageBtn').addEventListener('click', closeManageModal);
  manageModal.addEventListener('click', (e) => { if (e.target === manageModal) closeManageModal(); });

  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const data = {
      app: 'Rutas Séneca',
      version: 3,
      exportedAt: new Date().toISOString(),
      customRoutes: state.customRoutes,
      overrides: state.overrides,
      favorites: state.favorites
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rutas-seneca-copia-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Copia .json descargada');
  });

  const importFileInput = document.getElementById('importFileInput');
  document.getElementById('importJsonBtn').addEventListener('click', () => importFileInput.click());

  importFileInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        let added = 0;
        let updated = 0;

        if (Array.isArray(parsed.customRoutes)) {
          const existingIds = new Set(state.customRoutes.map((r) => r.id));
          parsed.customRoutes.forEach((r) => {
            if (r && r.title && Array.isArray(r.path)) {
              const id = r.id || ('custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6));
              if (!existingIds.has(id)) {
                state.customRoutes.unshift({ ...r, id, custom: true });
                existingIds.add(id);
                added++;
              }
            }
          });
          saveJSON(STORAGE_CUSTOM, state.customRoutes);
        }

        if (parsed.overrides && typeof parsed.overrides === 'object') {
          Object.entries(parsed.overrides).forEach(([k, v]) => {
            state.overrides[k] = v;
            updated++;
          });
          saveJSON(STORAGE_OVERRIDES, state.overrides);
        }

        if (Array.isArray(parsed.favorites)) {
          state.favorites = Array.from(new Set([...state.favorites, ...parsed.favorites]));
          saveJSON(STORAGE_FAVS, state.favorites);
        }

        renderAll();
        openManageModal();
        showToast(`Importación lista (+${added} nuevas, ${updated} editadas)`);
      } catch {
        showToast('Archivo JSON no válido');
      } finally {
        importFileInput.value = '';
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('copyBaseCodeBtn').addEventListener('click', () => {
    const cleanAll = getAllRoutes().map(({ edited, custom, ...rest }) => rest);
    const code = `window.SENECA_BASE_ROUTES = ${JSON.stringify(cleanAll, null, 2)};\n`;
    copyText(code, 'Código routes-data.js copiado');
  });

  // PWA Install Prompt
  const installBtn = document.getElementById('installPwaBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
  });

  // =========================================================================
  // General Events
  // =========================================================================
  searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderResults();
  });

  clearSearchBtn.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    searchInput.focus();
    renderResults();
  });

  profileSelect.addEventListener('change', (e) => {
    state.profile = e.target.value;
    renderResults();
  });

  platformSelect.addEventListener('change', (e) => {
    state.platform = e.target.value;
    renderResults();
  });

  mobileFilterToggle.addEventListener('click', () => {
    secondaryControls.classList.toggle('open');
  });

  toggleFavoritesBtn.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    renderAll();
  });

  function resetAllFilters() {
    state.query = '';
    state.category = 'Todas';
    state.profile = 'all';
    state.platform = 'all';
    state.onlyFavorites = false;
    searchInput.value = '';
    profileSelect.value = 'all';
    platformSelect.value = 'all';
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('brandReset').addEventListener('click', resetAllFilters);
  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('openAddModalBtn').addEventListener('click', () => openEditorModal(null));
  document.getElementById('emptyAddRouteBtn').addEventListener('click', () => openEditorModal(null));
  document.getElementById('closeEditorBtn').addEventListener('click', closeEditorModal);
  document.getElementById('cancelEditorBtn').addEventListener('click', closeEditorModal);
  editorModal.addEventListener('click', (e) => { if (e.target === editorModal) closeEditorModal(); });

  document.getElementById('closeDetailBtn').addEventListener('click', closeDetailModal);
  detailModal.addEventListener('click', (e) => { if (e.target === detailModal) closeDetailModal(); });

  document.getElementById('detailCopyBtn').addEventListener('click', () => {
    const r = getAllRoutes().find((x) => x.id === state.activeRouteId);
    if (r) copyText(formatRouteCopyText(r));
  });

  document.getElementById('copyAllPhasesBtn').addEventListener('click', () => {
    const r = getAllRoutes().find((x) => x.id === state.activeRouteId);
    if (r) copyText(formatRouteCopyText(r), 'Proceso completo copiado');
  });

  document.getElementById('detailFavBtn').addEventListener('click', () => {
    if (state.activeRouteId) toggleFavorite(state.activeRouteId);
  });

  document.getElementById('detailEditBtn').addEventListener('click', () => {
    if (state.activeRouteId) openEditorModal(state.activeRouteId);
  });

  document.getElementById('detailRestoreBtn').addEventListener('click', () => {
    if (!state.activeRouteId) return;
    delete state.overrides[state.activeRouteId];
    saveJSON(STORAGE_OVERRIDES, state.overrides);
    const id = state.activeRouteId;
    renderAll();
    openDetailModal(id);
    showToast('Ruta restaurada al original');
  });

  document.getElementById('detailDeleteBtn').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    if (btn.dataset.confirm !== '1') {
      btn.dataset.confirm = '1';
      btn.textContent = '¿Seguro? Pulsa de nuevo';
      return;
    }
    const id = state.activeRouteId;
    state.customRoutes = state.customRoutes.filter((r) => r.id !== id);
    state.favorites = state.favorites.filter((fid) => fid !== id);
    saveJSON(STORAGE_CUSTOM, state.customRoutes);
    saveJSON(STORAGE_FAVS, state.favorites);
    closeDetailModal();
    renderAll();
    showToast('Ruta eliminada');
  });

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      closeDetailModal();
      closeEditorModal();
      closeManageModal();
      searchInput.focus();
      searchInput.select();
    } else if (e.key === 'Escape') {
      if (!editorModal.classList.contains('hidden')) closeEditorModal();
      else if (!detailModal.classList.contains('hidden')) closeDetailModal();
      else if (!manageModal.classList.contains('hidden')) closeManageModal();
      else if (document.activeElement === searchInput && state.query) {
        state.query = '';
        searchInput.value = '';
        renderResults();
      }
    }
  });

  // Register Offline Service Worker
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  syncThemeIcons();
  renderQuickChips();
  renderAll();
})();
