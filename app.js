// =========================================================================
// Séneca Clic · Spotlight + Home Hub + macOS Master-Detail Split View
// © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.
// =========================================================================
(function () {
  const BASE_ROUTES = Array.isArray(window.SENECA_BASE_ROUTES) ? window.SENECA_BASE_ROUTES : [];
  function isAppUnlocked() {
    return Boolean(window.AulyaLicense && window.AulyaLicense.isUnlocked());
  }

  function getLicenseMode() {
    return (window.AulyaLicense && typeof window.AulyaLicense.getAccessMode === 'function')
      ? window.AulyaLicense.getAccessMode()
      : (isAppUnlocked() ? 'licensed' : 'anonymous');
  }

  function getTrialInfo() {
    return (window.AulyaLicense && typeof window.AulyaLicense.getTrialInfo === 'function')
      ? window.AulyaLicense.getTrialInfo()
      : { mode: getLicenseMode(), remaining: 0, max: 5, used: 0, unlockedRouteIds: [], email: '' };
  }

  function isRouteLocked(route) {
    if (!route) return false;
    if (window.AulyaLicense && typeof window.AulyaLicense.isRouteAccessible === 'function') {
      return !window.AulyaLicense.isRouteAccessible(route.id);
    }
    return !isAppUnlocked();
  }

  function isOwnerUser() {
    try {
      const st = (window.AulyaLicense && typeof window.AulyaLicense.getStatus === 'function')
        ? window.AulyaLicense.getStatus()
        : null;
      const lic = (st && st.license) ? st.license : (st || {});
      const plan = String(lic.plan || (st && st.plan) || '').toLowerCase();
      if (plan === 'superlicencia') return true;
      const email = String(lic.email || (st && st.email) || '').trim().toLowerCase();
      const owners = (window.AULYA_LICENSE_CONFIG && Array.isArray(window.AULYA_LICENSE_CONFIG.superLicenseEmails))
        ? window.AULYA_LICENSE_CONFIG.superLicenseEmails.map((e) => String(e).trim().toLowerCase())
        : ['rafita.sg83@gmail.com'];
      return Boolean(email && owners.includes(email));
    } catch {
      return false;
    }
  }

  const CATEGORY_META = [
    {
      name: 'Evaluación y Punto de Recogida',
      short: 'Notas, boletines, actas y LOMLOE',
      icon: '<path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>'
    },
    {
      name: 'Cuaderno de Clase',
      short: 'Actividades, criterios y actitud',
      icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>'
    },
    {
      name: 'Asistencia y Alumnado',
      short: 'Faltas, grupos y autorizaciones',
      icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
    },
    {
      name: 'Convivencia y Orientación',
      short: 'Partes, NEAE, PT/AL y tutorías',
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>'
    },
    {
      name: 'Comunicaciones y PASEN',
      short: 'Mensajes, contactos e iANDe',
      icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>'
    },
    {
      name: 'Personal y Formación',
      short: 'Permisos, horarios, CEP y CDD',
      icon: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>'
    },
    {
      name: 'Documentos y Firmas',
      short: 'Bandeja de firmas y listados PDF',
      icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>'
    },
    {
      name: 'FP y Empresa',
      short: 'FCT, FP Dual y resultados RA',
      icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>'
    },
    {
      name: 'Centro y Secretaría',
      short: 'Planes, Moodle, SSCC y economía',
      icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>'
    }
  ];

  const DEFAULT_VERIFIED_AT = '2026-12-17';

  const QUICK_CHIPS = [
    {
      label: 'Cambiar tutor',
      query: 'Quiero cambiar el tutor de un alumno',
      icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>'
    },
    {
      label: 'Punto de recogida',
      query: 'punto de recogida',
      icon: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>'
    },
    {
      label: 'Final de curso',
      query: 'final de curso',
      icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>'
    },
    {
      label: 'Pasar lista',
      query: 'faltas',
      icon: '<polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>'
    },
    {
      label: 'Pedir permiso',
      query: 'permiso',
      icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>'
    },
    {
      label: 'PT / AL / ACS',
      query: 'pt',
      icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'
    }
  ];

  const STORAGE_FAVS = 'rutas_seneca_favs_v3';
  const STORAGE_RECENTS = 'rutas_seneca_recents_v1';
  const STORAGE_CUSTOM = 'rutas_seneca_custom_v3';
  const STORAGE_OVERRIDES = 'rutas_seneca_overrides_v3';
  const STORAGE_CONTRIBS = 'rutas_seneca_contributions_v1';
  const STORAGE_THEME = 'rutas_seneca_theme';
  const STORAGE_USER_PROFILE = 'seneca_user_profile_v1';
  const SESSION_PENDING_ROUTE = 'seneca_pending_ruta_v1';
  const STORAGE_RECENT_QUERIES = 'seneca_recent_queries_v1';
  const STORAGE_ROUTE_VOTES = 'seneca_route_votes_v1';
  const STORAGE_INSTALL_TIP = 'seneca_install_tip_dismissed_v1';

  const SEASONAL_CALENDAR = {
    0: { month: 'Enero', label: 'Arranque 2º trimestre y formación', ids: ['cuaderno-actividades', 'faltas-asistencia', 'formacion-cep', 'medidas-diversidad'] },
    1: { month: 'Febrero', label: '2º trimestre, NEAE y Cuaderno', ids: ['cuaderno-calificar', 'seguimiento-refuerzo-aneae', 'justificar-faltas', 'formacion-cep'] },
    2: { month: 'Marzo', label: 'Escolarización y 2ª evaluación', ids: ['admision-matriculacion', 'boletines-punto-recogida', 'sesiones-evaluacion', 'control-cierre-evaluaciones'] },
    3: { month: 'Abril', label: 'Evaluación diagnóstico y seguimiento', ids: ['evaluacion-diagnostico', 'cuaderno-trasladar-notas', 'seguimiento-refuerzo-aneae', 'comunicaciones-faltas-ipasen'] },
    4: { month: 'Mayo', label: 'Pruebas, becas NEAE y matrículas', ids: ['evaluacion-diagnostico', 'becas-neae', 'admision-matriculacion', 'cuaderno-actividades'] },
    5: { month: 'Junio', label: 'Evaluación Ordinaria y cierre de curso', ids: ['boletines-punto-recogida', 'consejo-orientador', 'cheque-libro', 'indicadores-autoevaluacion'] },
    6: { month: 'Julio', label: 'Cierre administrativo y permisos', ids: ['permisos-licencias', 'admision-matriculacion', 'cheque-libro', 'formacion-cep'] },
    7: { month: 'Agosto', label: 'Preparación del nuevo curso', ids: ['horario-personal', 'grupos-alumnos', 'permisos-licencias', 'formacion-cep'] },
    8: { month: 'Septiembre', label: 'Inicio de curso, grupos y horarios', ids: ['grupos-alumnos', 'evaluacion-inicial-datos', 'elaboracion-gestion-horarios', 'cuaderno-config'] },
    9: { month: 'Octubre', label: 'Evaluación inicial y tutorías', ids: ['evaluacion-inicial-datos', 'cuaderno-config', 'censo-neae', 'tutoria-acta-asistencia'] },
    10: { month: 'Noviembre', label: 'Seguimiento, absentismo y Consejo Escolar', ids: ['elecciones-consejo-escolar', 'expedientes-absentismo-escolar', 'resumen-faltas', 'organos-colegiados'] },
    11: { month: 'Diciembre', label: '1ª evaluación, boletines y actas', ids: ['boletines-punto-recogida', 'actillas-evaluacion', 'cuaderno-trasladar-notas', 'permisos-licencias'] }
  };

  function loadPreferredProfile() {
    try {
      const v = localStorage.getItem(STORAGE_USER_PROFILE);
      return ['all', 'docente', 'orientacion', 'direccion'].includes(v) ? v : 'all';
    } catch {
      return 'all';
    }
  }

  let deferredInstallPrompt = null;

  const state = {
    view: 'home', // 'home' | 'workspace'
    query: '',
    category: 'Todas',
    profile: 'all',
    preferredProfile: loadPreferredProfile(),
    platform: 'all',
    status: 'all',
    onlyFavorites: false,
    onlyRecents: false,
    favorites: loadJSON(STORAGE_FAVS, ['boletines-punto-recogida', 'faltas-asistencia', 'poner-notas', 'permisos-licencias']),
    recents: loadJSON(STORAGE_RECENTS, ['boletines-punto-recogida', 'faltas-asistencia', 'poner-notas']),
    recentQueries: loadJSON(STORAGE_RECENT_QUERIES, []),
    routeVotes: loadJSON(STORAGE_ROUTE_VOTES, {}),
    customRoutes: loadJSON(STORAGE_CUSTOM, []),
    overrides: loadJSON(STORAGE_OVERRIDES, {}),
    contributions: loadJSON(STORAGE_CONTRIBS, []),
    selectedRouteId: null,
    editingRouteId: null,
    editorMode: 'single',
    editorScreenshots: [],
    contribMode: 'new',
    contribRouteId: null
  };

  function isDesktop() {
    return window.matchMedia('(min-width: 900px)').matches;
  }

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

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function normalizeRouteStatus(raw) {
    const s = normalize(raw);
    if (!s) return 'verified';
    if (s === 'pending' || s.includes('pendiente') || s.includes('comprobar') || s.includes('identificad')) return 'pending';
    if (s === 'review' || s.includes('cambi') || s.includes('revis') || s.includes('obsolet')) return 'review';
    return 'verified';
  }

  function getVerificationInfo(route) {
    const raw = (route && route.verifiedAt) || DEFAULT_VERIFIED_AT;
    const d = new Date(`${raw}T12:00:00`);
    const valid = !Number.isNaN(d.getTime());
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const label = valid ? `${months[d.getMonth()]} ${d.getFullYear()}` : raw;
    const year = valid ? d.getFullYear() : 2026;
    const month = valid ? d.getMonth() + 1 : 12;
    const startYear = month >= 9 ? year : year - 1;
    const course = `${startYear}/${String(startYear + 1).slice(-2)}`;
    const ageDays = valid ? Math.floor((Date.now() - d.getTime()) / 86400000) : 0;

    let status = route && route.status ? normalizeRouteStatus(route.status) : 'verified';
    if (status === 'verified' && ageDays > 365) status = 'review';

    const metaByStatus = {
      verified: {
        status: 'verified',
        icon: '🟢',
        shortLabel: `Comprobada · ${label}`,
        badgeClass: 'tag tag-verified',
        badgeText: `🟢 Comprobada · ${label}`,
        miniHTML: ''
      },
      pending: {
        status: 'pending',
        icon: '🟡',
        shortLabel: 'Falta comprobar ruta exacta',
        badgeClass: 'tag tag-pending',
        badgeText: '🟡 Por comprobar',
        miniHTML: '<span class="mini-pill mini-pill-warning">🟡 Por comprobar</span>'
      },
      review: {
        status: 'review',
        icon: '🔴',
        shortLabel: `Puede haber cambiado · ${label}`,
        badgeClass: 'tag tag-review',
        badgeText: '🔴 Puede haber cambiado',
        miniHTML: '<span class="mini-pill mini-pill-danger">🔴 Revisar</span>'
      }
    };

    return {
      iso: raw,
      label,
      course,
      ...metaByStatus[status]
    };
  }

  // Promote previously imported local routes seamlessly once they enter official BASE_ROUTES
  const BASE_ID_SET = new Set(BASE_ROUTES.map((r) => r.id));
  if (state.customRoutes.some((r) => r && BASE_ID_SET.has(r.id))) {
    state.customRoutes = state.customRoutes.filter((r) => r && !BASE_ID_SET.has(r.id));
    saveJSON(STORAGE_CUSTOM, state.customRoutes);
  }

  function getAllRoutes() {
    const mergedBase = BASE_ROUTES.map((r) => {
      const ov = state.overrides[r.id];
      return ov ? { ...r, ...ov, id: r.id, edited: true } : r;
    });
    const uniqueCustom = state.customRoutes.filter((r) => r && !BASE_ID_SET.has(r.id));
    return [...uniqueCustom, ...mergedBase];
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

  function evaluateRouteMeta(route, rawQuery) {
    if (window.SenecaSemanticSearch && typeof window.SenecaSemanticSearch.evaluateRoute === 'function') {
      return window.SenecaSemanticSearch.evaluateRoute(route, rawQuery);
    }
    const q = normalize(rawQuery);
    if (!q) return { score: 1, matchedTerms: [], viaSynonym: false, intentLabel: '' };
    const hay = normalize(`${route.title} ${(route.path || []).join(' ')} ${(route.keywords || []).join(' ')} ${route.description || ''}`);
    return { score: hay.includes(q) ? 10 : 0, matchedTerms: q.split(/\s+/), viaSynonym: false, intentLabel: '' };
  }

  function highlightText(text, query, extraTerms = []) {
    const safe = escapeHTML(text);
    const parsed = (window.SenecaSemanticSearch && window.SenecaSemanticSearch.parseQuery)
      ? window.SenecaSemanticSearch.parseQuery(query)
      : { concepts: normalize(query).split(/\s+/).filter(Boolean) };
    const baseTokens = (parsed.concepts || []).filter((t) => t.length >= 3);
    const tokens = Array.from(new Set([...baseTokens, ...(extraTerms || []).filter((t) => t && t.length >= 3)]));
    if (!tokens.length) return safe;

    const chars = Array.from(String(text || ''));
    const normStr = chars
      .map((c) => c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') || ' ')
      .join('');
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

  // DOM Elements
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const kbdHint = document.getElementById('kbdHint');
  const quickSuggestions = document.getElementById('quickSuggestions');
  const totalCatalogCount = document.getElementById('totalCatalogCount');
  const homeHub = document.getElementById('homeHub');
  const pinnedSection = document.getElementById('pinnedSection');
  const pinnedGrid = document.getElementById('pinnedGrid');
  const categoryDirectory = document.getElementById('categoryDirectory');
  const workspaceView = document.getElementById('workspaceView');
  const workspaceTitle = document.getElementById('workspaceTitle');
  const workspaceCount = document.getElementById('workspaceCount');
  const categorySelect = document.getElementById('categorySelect');
  const profileSelect = document.getElementById('profileSelect');
  const platformSelect = document.getElementById('platformSelect');
  const statusSelect = document.getElementById('statusSelect');
  const listPane = document.getElementById('listPane');
  const inspectorPane = document.getElementById('inspectorPane');
  const toggleFavoritesBtn = document.getElementById('toggleFavoritesBtn');
  const favHeaderIcon = document.getElementById('favHeaderIcon');
  const favCountBadge = document.getElementById('favCountBadge');
  const detailModal = document.getElementById('detailModal');
  const mobileDetailTitle = document.getElementById('mobileDetailTitle');
  const mobileDetailCat = document.getElementById('mobileDetailCat');
  const mobileDetailBody = document.getElementById('mobileDetailBody');
  const editorModal = document.getElementById('editorModal');
  const manageModal = document.getElementById('manageModal');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  let toastTimer = null;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2100);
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

  const WA_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.72 1.46h.01c6.56 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42zM12.06 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>';

  function formatRouteWhatsAppText(route) {
    const lines = [`*${route.title}*`];
    if (route.phases && route.phases.length) {
      lines.push('');
      route.phases.forEach((p) => {
        lines.push(`▸ *${p.title}*`);
        lines.push(`   ${(p.path || []).join(' › ')}`);
      });
    } else {
      lines.push(`📍 Ruta en Séneca: ${(route.path || []).join(' › ')}`);
    }
    const meta = [route.profile, route.platform].filter(Boolean).join(' · ');
    if (meta) lines.push(`👤 ${meta}`);
    if (route.tip) lines.push(`💡 Consejo: ${route.tip}`);
    lines.push('');
    lines.push('Ábrela paso a paso en Séneca Clic 👇');
    lines.push(`https://seneca.aulya.es/?ruta=${encodeURIComponent(route.id)}`);
    return lines.join('\n');
  }

  function shareRouteWhatsApp(route) {
    const text = formatRouteWhatsAppText(route);
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Abriendo WhatsApp para compartir ruta');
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
    render();
    if (!detailModal.classList.contains('hidden') && state.selectedRouteId === id) {
      openMobileDetailSheet(id);
    }
  }

  function matchesPreferredProfile(route, pref) {
    if (!route || !pref || pref === 'all') return false;
    const p = route.profile || '';
    if (pref === 'docente') return p === 'Profesorado' || p === 'Tutoría';
    if (pref === 'orientacion') return p === 'Orientación / PT-AL';
    if (pref === 'direccion') return p === 'Dirección / Secretaría' || p === 'Coordinación';
    return false;
  }

  function getFilteredRoutesWithMeta() {
    const hasQuery = Boolean(state.query.trim());
    const usePrefBoost = state.preferredProfile !== 'all' && state.profile === 'all';
    const results = getAllRoutes()
      .map((route) => {
        const meta = evaluateRouteMeta(route, state.query);
        const prefMatch = usePrefBoost && matchesPreferredProfile(route, state.preferredProfile);
        const boostedScore = (hasQuery && meta.score > 0 && prefMatch) ? meta.score + 18 : meta.score;
        return { route, score: boostedScore, meta, prefMatch };
      })
      .filter(({ route, score }) => {
        if (score <= 0) return false;
        if (state.onlyFavorites && !state.favorites.includes(route.id)) return false;
        if (state.onlyRecents && !state.recents.includes(route.id)) return false;
        if (!state.onlyFavorites && !state.onlyRecents && state.category !== 'Todas' && route.category !== state.category) return false;
        if (state.profile !== 'all' && route.profile !== state.profile) return false;
        if (state.platform === 'iSéneca' && !(route.platform || '').includes('iSéneca')) return false;
        if (state.platform === 'Solo Web' && ((route.platform || '').includes('iSéneca') || route.platform === 'Portal Docente')) return false;
        if (state.platform === 'Portal Docente' && route.platform !== 'Portal Docente') return false;
        if (state.status !== 'all' && getVerificationInfo(route).status !== state.status) return false;
        return true;
      })
      .sort((a, b) => {
        if (hasQuery) return b.score - a.score;
        if (state.onlyRecents) {
          return state.recents.indexOf(a.route.id) - state.recents.indexOf(b.route.id);
        }
        const aC = a.route.custom ? 1 : 0;
        const bC = b.route.custom ? 1 : 0;
        if (aC !== bC) return bC - aC;
        if (usePrefBoost && a.prefMatch !== b.prefMatch) return a.prefMatch ? -1 : 1;
        return 0;
      });

    if (hasQuery && results.length > 6) {
      const topScore = results[0].score;
      if (topScore >= 50) {
        const minScore = topScore * 0.45;
        return results.filter((item, idx) => idx < 5 || item.score >= minScore);
      }
    }
    return results;
  }

  function getFilteredRoutes() {
    return getFilteredRoutesWithMeta().map((x) => x.route);
  }

  function buildBreadcrumbsHTML(steps) {
    return (steps || [])
      .map((step, i, arr) => {
        const isLast = i === arr.length - 1;
        const sep = !isLast
          ? '<svg class="crumb-sep" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>'
          : '';
        return `<span class="crumb${isLast ? ' crumb-final' : ''}">${escapeHTML(step)}</span>${sep}`;
      })
      .join('');
  }

  function formatInlinePathHTML(steps, q = '', extraTerms = []) {
    if (!steps || !steps.length) return '';
    return steps
      .map((s, i) => (i === steps.length - 1 ? `<strong>${highlightText(s, q, extraTerms)}</strong>` : highlightText(s, q, extraTerms)))
      .join(' › ');
  }

  function platformTagClass(platform) {
    if ((platform || '').includes('Portal Docente')) return 'tag tag-warning';
    if ((platform || '').includes('iSéneca')) return 'tag tag-success';
    return 'tag';
  }

  function platformMiniClass(platform) {
    if ((platform || '').includes('Portal Docente')) return 'mini-pill mini-pill-warning';
    if ((platform || '').includes('iSéneca')) return 'mini-pill mini-pill-success';
    return 'mini-pill';
  }

  // Lightbox viewer for route screenshots
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Captura de pantalla de Séneca';
    lightboxCaption.textContent = caption || '';
    lightboxModal.classList.remove('hidden');
  }

  function closeLightbox() {
    lightboxModal.classList.add('hidden');
    lightboxImg.src = '';
  }

  document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });

  function setRouteVerificationStatus(route, nextStatus) {
    if (!isOwnerUser()) return;
    if (!isAppUnlocked()) {
      window.AulyaLicense && window.AulyaLicense.openAuthModal('Cambiar el estado de verificación está disponible con la licencia activa.');
      return;
    }
    const cleanStatus = normalizeRouteStatus(nextStatus);
    const patch = {
      status: cleanStatus,
      ...(cleanStatus === 'verified' ? { verifiedAt: todayISO() } : {})
    };
    const customIdx = state.customRoutes.findIndex((r) => r.id === route.id);
    if (customIdx !== -1) {
      state.customRoutes[customIdx] = { ...state.customRoutes[customIdx], ...patch };
      saveJSON(STORAGE_CUSTOM, state.customRoutes);
    } else {
      const existing = state.overrides[route.id] || {};
      state.overrides[route.id] = { ...existing, ...patch };
      saveJSON(STORAGE_OVERRIDES, state.overrides);
    }
    render();
    if (!detailModal.classList.contains('hidden') && state.selectedRouteId === route.id) {
      openMobileDetailSheet(route.id);
    }
    const toastLabels = {
      verified: '🟢 Marcada como comprobada hoy',
      pending: '🟡 Marcada como pendiente de comprobar',
      review: '🔴 Marcada para revisar (puede haber cambiado)'
    };
    showToast(toastLabels[cleanStatus] || 'Estado actualizado');
  }

  // =========================================================================
  // Shared Detail Renderer (works in BOTH Desktop Inspector & Mobile Sheet!)
  // =========================================================================
  function renderRouteDetailInto(route, container, isSheet = false) {
    const all = getAllRoutes();
    const isFav = state.favorites.includes(route.id);
    const hasPhases = Array.isArray(route.phases) && route.phases.length > 0;
    const ver = getVerificationInfo(route);
    const verBadgeHTML = `<span class="${ver.badgeClass}" title="Última comprobación: ${escapeHTML(ver.iso)}">${escapeHTML(ver.badgeText)}</span>`;

    container.innerHTML = '';

    // Header (in desktop inspector; mobile sheet already has sticky header)
    if (!isSheet) {
      const head = document.createElement('div');
      head.innerHTML = `
        <div class="detail-head-badges">
          <span class="tag">${escapeHTML(route.category)}</span>
          <span class="tag">Perfil: ${escapeHTML(route.profile)}</span>
          <span class="${platformTagClass(route.platform)}">${escapeHTML(route.platform)}</span>
          ${verBadgeHTML}
          ${route.custom ? '<span class="badge-accent">Personalizada</span>' : ''}
          ${route.edited ? '<span class="badge-edited">Editada</span>' : ''}
        </div>
        <h2 class="detail-title">${escapeHTML(route.title)}</h2>
      `;
      container.appendChild(head);
    } else {
      const badges = document.createElement('div');
      badges.className = 'detail-head-badges';
      badges.style.marginBottom = '0';
      badges.innerHTML = `
        <span class="tag">Perfil: ${escapeHTML(route.profile)}</span>
        <span class="${platformTagClass(route.platform)}">${escapeHTML(route.platform)}</span>
        ${verBadgeHTML}
        ${route.custom ? '<span class="badge-accent">Personalizada</span>' : ''}
        ${route.edited ? '<span class="badge-edited">Editada</span>' : ''}
      `;
      container.appendChild(badges);
    }

    if (route.description) {
      const p = document.createElement('p');
      p.className = 'detail-desc';
      p.textContent = route.description;
      container.appendChild(p);
    }

    if (ver.status === 'pending' || ver.status === 'review') {
      const notice = document.createElement('div');
      notice.className = `status-notice is-${ver.status}`;
      notice.innerHTML = ver.status === 'pending'
        ? '<span aria-hidden="true">🟡</span><span><strong>Procedimiento identificado, pendiente de verificar en pantalla:</strong> algún submenú exacto puede variar ligeramente según tu perfil o etapa en Séneca.</span>'
        : '<span aria-hidden="true">🔴</span><span><strong>Ruta en revisión:</strong> algún apartado puede haber cambiado en una actualización reciente de Séneca. Si la compruebas hoy, puedes validarla o proponer el ajuste abajo.</span>';
      container.appendChild(notice);
    }

    if (isRouteLocked(route)) {
      const mode = getLicenseMode();
      const info = getTrialInfo();
      const lockBox = document.createElement('div');

      if (mode === 'trial' && info.remaining > 0) {
        lockBox.className = 'aulya-lock-card is-trial-prompt';
        lockBox.innerHTML = `
          <div class="aulya-lock-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <h3>Consultar esta ruta (te quedan ${info.remaining} de ${info.max} búsquedas gratis)</h3>
          <p>Al abrir esta ficha se descontará <strong>1 búsqueda gratuita</strong> de tu cuenta <strong>${escapeHTML(info.email)}</strong>. Una vez desbloqueada, podrás volver a verla sin volver a gastar búsquedas.</p>
          <p data-trial-error class="aulya-auth-status" style="width:100%;text-align:left;"></p>
          <div class="aulya-lock-actions">
            <button type="button" data-consume-btn class="aulya-demo-btn-primary" style="height:36px;padding:0 16px;font-size:13px;">Ver ruta exacta (usar 1 búsqueda)</button>
            <button type="button" data-request-btn class="btn btn-secondary" style="height:36px;">Solicitar licencia ilimitada</button>
          </div>
        `;
        const consumeBtn = lockBox.querySelector('[data-consume-btn]');
        const errEl = lockBox.querySelector('[data-trial-error]');
        consumeBtn.addEventListener('click', async () => {
          consumeBtn.disabled = true;
          consumeBtn.textContent = 'Desbloqueando ruta...';
          errEl.className = 'aulya-auth-status';
          errEl.textContent = '';
          try {
            const res = await window.AulyaLicense.consumeSearch(route.id);
            if (res && res.allowed) {
              if (!res.alreadyUnlocked && typeof res.remainingSearches === 'number') {
                showToast(res.remainingSearches > 0
                  ? `Ruta desbloqueada · Te quedan ${res.remainingSearches} de ${info.max} búsquedas gratis`
                  : 'Última búsqueda gratuita utilizada (0/5 restantes)');
              }
              renderAll();
              if (!isDesktop()) openMobileDetailSheet(route.id);
            }
          } catch (err) {
            errEl.textContent = (err && err.message) || 'No se pudo consultar esta ruta.';
            errEl.className = 'aulya-auth-status is-error';
            consumeBtn.disabled = false;
            consumeBtn.textContent = 'Ver ruta exacta (usar 1 búsqueda)';
          }
        });
        lockBox.querySelector('[data-request-btn]').addEventListener('click', () => {
          if (window.AulyaLicense) window.AulyaLicense.openRequestModal('');
        });
      } else if (mode === 'trial_exhausted') {
        lockBox.className = 'aulya-lock-card is-exhausted';
        lockBox.innerHTML = `
          <div class="aulya-lock-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h3>Has completado tus ${info.max} búsquedas gratuitas</h3>
          <p>Tu cuenta <strong>${escapeHTML(info.email)}</strong> ya ha utilizado la prueba de ${info.max} búsquedas en Séneca Clic. Solicita tu código de licencia para consultar las ${BASE_ROUTES.length} rutas sin límites.</p>
          <div class="aulya-lock-actions">
            <button type="button" data-request-btn class="aulya-demo-btn-primary" style="height:36px;padding:0 16px;font-size:13px;">Solicitar código de licencia</button>
            <button type="button" data-unlock-btn class="btn btn-secondary" style="height:36px;">Ya tengo mi código</button>
          </div>
        `;
        lockBox.querySelector('[data-request-btn]').addEventListener('click', () => {
          if (window.AulyaLicense) {
            window.AulyaLicense.openRequestModal(`Has agotado tus ${info.max} búsquedas gratuitas con ${info.email}. Rellena este formulario y te enviaremos tu código de licencia.`);
          }
        });
        lockBox.querySelector('[data-unlock-btn]').addEventListener('click', () => {
          if (window.AulyaLicense) {
            window.AulyaLicense.openAuthModal(`Introduce el código de licencia para desbloquear «${route.title}» y las ${BASE_ROUTES.length} rutas sin límites.`);
          }
        });
      } else {
        lockBox.className = 'aulya-lock-card';
        lockBox.innerHTML = `
          <div class="aulya-lock-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </div>
          <h3>Prueba Séneca Clic gratis con tu cuenta @g.educaand.es</h3>
          <p>Inicia sesión con tu correo corporativo <strong>@g.educaand.es</strong> para disfrutar de <strong>5 búsquedas gratuitas</strong> entre las ${BASE_ROUTES.length} rutas verificadas. Si tu centro ya tiene licencia, accedes sin límites automáticamente.</p>
          <div class="aulya-lock-actions">
            <button type="button" data-unlock-btn class="aulya-demo-btn-primary" style="height:36px;padding:0 16px;font-size:13px;">Entrar con @g.educaand.es</button>
            <button type="button" data-request-btn class="btn btn-secondary" style="height:36px;">Solicitar licencia</button>
          </div>
        `;
        lockBox.querySelector('[data-unlock-btn]').addEventListener('click', () => {
          if (window.AulyaLicense) {
            window.AulyaLicense.openAuthModal(`Inicia sesión con tu cuenta @g.educaand.es para consultar «${route.title}» con tus 5 búsquedas gratuitas o activa tu código de licencia.`);
          }
        });
        lockBox.querySelector('[data-request-btn]').addEventListener('click', () => {
          if (window.AulyaLicense) window.AulyaLicense.openRequestModal('');
        });
      }

      container.appendChild(lockBox);
      return;
    }

    if (hasPhases) {
      const wrap = document.createElement('div');
      wrap.innerHTML = `
        <div class="path-box-head">
          <h3 class="section-label">Proceso por fases (${route.phases.length})</h3>
          <span class="path-head-actions">
            <button type="button" data-share-wa-top class="ghost-btn is-wa" title="Enviar esta ruta por WhatsApp">${WA_ICON_SVG}<span>WhatsApp</span></button>
            <button type="button" data-copy-link-top class="ghost-btn" title="Copiar enlace directo a esta ficha">Enlace</button>
            <button type="button" data-copy-all class="ghost-btn">Copiar todo</button>
          </span>
        </div>
      `;
      wrap.querySelector('[data-share-wa-top]').addEventListener('click', () => shareRouteWhatsApp(route));
      wrap.querySelector('[data-copy-link-top]').addEventListener('click', () => {
        copyText(`https://seneca.aulya.es/?ruta=${encodeURIComponent(route.id)}`, 'Enlace directo copiado');
      });
      wrap.querySelector('[data-copy-all]').addEventListener('click', () => {
        copyText(formatRouteCopyText(route), 'Proceso completo copiado');
      });

      const list = document.createElement('div');
      list.style.display = 'flex';
      list.style.flexDirection = 'column';
      list.style.gap = '8px';

      route.phases.forEach((phase, idx) => {
        const card = document.createElement('div');
        card.className = 'phase-card';
        card.innerHTML = `
          <div class="phase-head">
            <button type="button" data-check class="phase-toggle">
              <span data-circle class="step-circle">${idx + 1}</span>
              <span class="phase-title step-text">${escapeHTML(phase.title)}</span>
            </button>
            <button type="button" data-copy-p class="ghost-btn">Copiar</button>
          </div>
          <div class="breadcrumbs phase-indent">${buildBreadcrumbsHTML(phase.path)}</div>
          ${phase.note ? `<p class="phase-note phase-indent">${escapeHTML(phase.note)}</p>` : ''}
        `;

        card.querySelector('[data-check]').addEventListener('click', () => {
          const done = card.classList.toggle('done');
          const c = card.querySelector('[data-circle]');
          c.innerHTML = done
            ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            : String(idx + 1);
        });
        card.querySelector('[data-copy-p]').addEventListener('click', () => copyText((phase.path || []).join(' > ')));
        list.appendChild(card);
      });

      wrap.appendChild(list);
      container.appendChild(wrap);
    } else {
      // Single path box + compact interactive checklist
      const pathBox = document.createElement('div');
      pathBox.className = 'path-box';
      pathBox.innerHTML = `
        <div class="path-box-head">
          <span class="section-label">Ruta exacta en Séneca</span>
          <span class="path-head-actions">
            <button type="button" data-share-wa-top class="ghost-btn is-wa" title="Enviar esta ruta por WhatsApp">${WA_ICON_SVG}<span>WhatsApp</span></button>
            <button type="button" data-copy-link-top class="ghost-btn" title="Copiar enlace directo a esta ficha">Enlace</button>
            <button type="button" data-copy-single class="ghost-btn">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>Copiar</span>
            </button>
          </span>
        </div>
        <div class="breadcrumbs">${buildBreadcrumbsHTML(route.path)}</div>
      `;
      pathBox.querySelector('[data-share-wa-top]').addEventListener('click', () => shareRouteWhatsApp(route));
      pathBox.querySelector('[data-copy-link-top]').addEventListener('click', () => {
        copyText(`https://seneca.aulya.es/?ruta=${encodeURIComponent(route.id)}`, 'Enlace directo copiado');
      });
      pathBox.querySelector('[data-copy-single]').addEventListener('click', () => copyText(formatRouteCopyText(route)));
      container.appendChild(pathBox);

      const clWrap = document.createElement('div');
      clWrap.innerHTML = `
        <div class="path-box-head">
          <h3 class="section-label">Paso a paso</h3>
          <span style="font-size:11.5px;color:var(--ink-muted);">Pulsa para marcar</span>
        </div>
      `;
      const ol = document.createElement('ol');
      ol.className = 'checklist';

      (route.path || []).forEach((step, idx, arr) => {
        const li = document.createElement('li');
        const verb = idx === 0
          ? (route.platform === 'Portal Docente' ? 'Accede a' : 'Menú izquierdo')
          : (idx === arr.length - 1 ? 'Pantalla final' : 'Apartado');

        li.innerHTML = `
          <button type="button" class="check-item">
            <span data-circle class="step-circle">${idx + 1}</span>
            <span>
              <span style="display:block;font-size:11px;color:var(--ink-muted);">${verb}</span>
              <span class="step-text" style="font-size:13.5px;font-weight:550;">${escapeHTML(step)}</span>
            </span>
          </button>
        `;
        const btn = li.querySelector('button');
        btn.addEventListener('click', () => {
          const done = btn.classList.toggle('done');
          const c = btn.querySelector('[data-circle]');
          c.innerHTML = done
            ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
            : String(idx + 1);
        });
        ol.appendChild(li);
      });

      clWrap.appendChild(ol);
      container.appendChild(clWrap);
    }

    // Visual Screenshots Gallery (with tap-to-zoom fullscreen lightbox)
    const ownerMode = isOwnerUser();
    const shots = Array.isArray(route.screenshots) ? route.screenshots.filter((s) => s && s.src) : [];
    if (shots.length > 0) {
      const shotWrap = document.createElement('div');
      shotWrap.className = 'shots-section';
      shotWrap.innerHTML = `
        <div class="path-box-head" style="margin-bottom:0;">
          <h3 class="section-label">Capturas de pantalla (${shots.length})</h3>
          ${ownerMode ? '<button type="button" data-add-shot class="ghost-btn">+ Añadir</button>' : ''}
        </div>
        <div class="shots-grid"></div>
      `;
      const addShotBtn = shotWrap.querySelector('[data-add-shot]');
      if (addShotBtn) addShotBtn.addEventListener('click', () => openEditorModal(route.id));
      const grid = shotWrap.querySelector('.shots-grid');
      shots.forEach((shot, i) => {
        const cap = shot.caption || `Captura ${i + 1}`;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'shot-card';
        card.innerHTML = `
          <img src="${escapeHTML(shot.src)}" alt="${escapeHTML(cap)}" loading="lazy" />
          <span class="shot-caption">${escapeHTML(cap)}</span>
        `;
        card.addEventListener('click', () => openLightbox(shot.src, cap));
        grid.appendChild(card);
      });
      container.appendChild(shotWrap);
    }

    if (route.tip) {
      const tip = document.createElement('div');
      tip.className = 'tip-box';
      tip.innerHTML = `
        <span class="tip-icon">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
        </span>
        <div>
          <strong>Consejo docente</strong>
          <p>${escapeHTML(route.tip)}</p>
        </div>
      `;
      container.appendChild(tip);
    }

    // Quick Helpfulness Feedback ("¿Te ha servido esta ruta?")
    const currentVote = state.routeVotes && state.routeVotes[route.id];
    const fbBar = document.createElement('div');
    fbBar.className = 'feedback-strip';
    fbBar.innerHTML = currentVote === 'up'
      ? `<span class="fb-thanks">✓ ¡Genial! Gracias por confirmar que esta ruta te ha servido.</span>`
      : `
        <span class="fb-prompt">¿Te ha servido esta ruta?</span>
        <span class="fb-actions">
          <button type="button" data-vote="up" class="fb-btn">👍 Sí, perfecta</button>
          <button type="button" data-vote="down" class="fb-btn">👎 Algo cambió</button>
        </span>
      `;
    const upBtn = fbBar.querySelector('[data-vote="up"]');
    if (upBtn) {
      upBtn.addEventListener('click', () => {
        state.routeVotes[route.id] = 'up';
        saveJSON(STORAGE_ROUTE_VOTES, state.routeVotes);
        fbBar.innerHTML = '<span class="fb-thanks">✓ ¡Genial! Gracias por confirmar que esta ruta te ha servido.</span>';
        showToast('¡Gracias por tu valoración!');
      });
    }
    const downBtn = fbBar.querySelector('[data-vote="down"]');
    if (downBtn) {
      downBtn.addEventListener('click', () => openContributeModal('fix', route));
    }
    container.appendChild(fbBar);

    // Verification & Teacher Feedback Strip (owner gets 3-state editor switcher; teachers get clean trust bar)
    const verStrip = document.createElement('div');
    verStrip.className = 'verify-strip';
    if (ownerMode) {
      verStrip.innerHTML = `
        <span class="verify-strip-left">
          <span class="verify-dot is-${ver.status}" aria-hidden="true"></span>
          <span><strong style="color:var(--ink);">${escapeHTML(ver.shortLabel)}</strong> · Curso ${escapeHTML(ver.course)}</span>
        </span>
        <span class="status-switcher">
          <button type="button" data-set-status="verified" class="status-switch-btn${ver.status === 'verified' ? ' is-active-verified' : ''}" title="Marcar como comprobada hoy en Séneca">🟢 Comprobada</button>
          <button type="button" data-set-status="pending" class="status-switch-btn${ver.status === 'pending' ? ' is-active-pending' : ''}" title="Falta comprobar ruta exacta en Séneca">🟡 Pendiente</button>
          <button type="button" data-set-status="review" class="status-switch-btn${ver.status === 'review' ? ' is-active-review' : ''}" title="Puede haber cambiado en Séneca">🔴 Cambió</button>
          <button type="button" data-report-change class="ghost-btn" style="color:var(--accent);">Proponer ajuste</button>
        </span>
      `;
      verStrip.querySelectorAll('[data-set-status]').forEach((btn) => {
        btn.addEventListener('click', () => setRouteVerificationStatus(route, btn.dataset.setStatus));
      });
    } else {
      verStrip.innerHTML = `
        <span class="verify-strip-left">
          <span class="verify-dot is-${ver.status}" aria-hidden="true"></span>
          <span><strong style="color:var(--ink);">${escapeHTML(ver.shortLabel)}</strong> · Curso ${escapeHTML(ver.course)}</span>
        </span>
        <button type="button" data-report-change class="ghost-btn" style="color:var(--accent);">¿Cambió este menú? Avisar</button>
      `;
    }
    verStrip.querySelector('[data-report-change]').addEventListener('click', () => openContributeModal('fix', route));
    container.appendChild(verStrip);

    const rels = (route.related || []).map((id) => all.find((r) => r.id === id)).filter(Boolean);
    if (rels.length) {
      const relWrap = document.createElement('div');
      relWrap.innerHTML = '<h3 class="section-label">Relacionadas</h3>';
      const relList = document.createElement('div');
      relList.className = 'related-list';
      rels.forEach((rel) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'related-chip';
        chip.textContent = rel.title;
        chip.addEventListener('click', () => selectAndShowRoute(rel.id, isSheet));
        relList.appendChild(chip);
      });
      relWrap.appendChild(relList);
      container.appendChild(relWrap);
    }

    // Footer actions (teachers see WhatsApp Share + Guardar + Imprimir; owner also sees Editar / Restaurar / Eliminar)
    const footer = document.createElement('div');
    footer.className = 'detail-footer';
    footer.innerHTML = `
      <div class="btn-group">
        <button type="button" data-share-wa class="btn btn-whatsapp">
          ${WA_ICON_SVG}
          <span>Compartir por WhatsApp</span>
        </button>
        <button type="button" data-fav class="btn btn-secondary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="${isFav ? 'color:var(--star)' : ''}">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          <span>${isFav ? 'Guardada' : 'Guardar'}</span>
        </button>
        <button type="button" data-print class="btn btn-secondary hide-mobile" title="Imprimir o guardar ficha en PDF">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="6 9 6 2 18 2 18 9"></polyline>
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
            <rect x="6" y="14" width="12" height="8"></rect>
          </svg>
          <span>Imprimir</span>
        </button>
        ${ownerMode ? `
        <button type="button" data-edit class="btn btn-secondary">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
          </svg>
          <span>${shots.length ? 'Editar' : 'Editar / + Captura'}</span>
        </button>` : ''}
      </div>
      ${ownerMode ? `
      <div class="btn-group">
        ${route.edited ? '<button type="button" data-restore class="btn btn-secondary">Restaurar</button>' : ''}
        ${route.custom ? '<button type="button" data-delete class="btn btn-danger">Eliminar</button>' : ''}
      </div>` : ''}
    `;

    footer.querySelector('[data-share-wa]').addEventListener('click', () => shareRouteWhatsApp(route));
    footer.querySelector('[data-fav]').addEventListener('click', () => toggleFavorite(route.id));
    const printBtn = footer.querySelector('[data-print]');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
    const editBtn = footer.querySelector('[data-edit]');
    if (editBtn) editBtn.addEventListener('click', () => openEditorModal(route.id));

    const restoreBtn = footer.querySelector('[data-restore]');
    if (restoreBtn) {
      restoreBtn.addEventListener('click', () => {
        delete state.overrides[route.id];
        saveJSON(STORAGE_OVERRIDES, state.overrides);
        render();
        if (isSheet) openMobileDetailSheet(route.id);
        showToast('Ruta restaurada al original');
      });
    }

    const delBtn = footer.querySelector('[data-delete]');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        if (delBtn.dataset.confirm !== '1') {
          delBtn.dataset.confirm = '1';
          delBtn.textContent = '¿Seguro? Pulsa de nuevo';
          return;
        }
        state.customRoutes = state.customRoutes.filter((r) => r.id !== route.id);
        state.favorites = state.favorites.filter((fid) => fid !== route.id);
        saveJSON(STORAGE_CUSTOM, state.customRoutes);
        saveJSON(STORAGE_FAVS, state.favorites);
        state.selectedRouteId = null;
        closeMobileDetailSheet();
        render();
        showToast('Ruta eliminada');
      });
    }

    container.appendChild(footer);
  }

  function openMobileDetailSheet(routeId) {
    const route = getAllRoutes().find((r) => r.id === routeId);
    if (!route) return;
    state.selectedRouteId = route.id;
    mobileDetailCat.textContent = route.category;
    mobileDetailTitle.textContent = route.title;
    renderRouteDetailInto(route, mobileDetailBody, true);
    detailModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDetailSheet() {
    detailModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function recordRecentRoute(routeId) {
    if (!routeId) return;
    state.recents = [routeId, ...state.recents.filter((id) => id !== routeId)].slice(0, 16);
    saveJSON(STORAGE_RECENTS, state.recents);
  }

  function selectAndShowRoute(routeId, forceSheet = false) {
    const route = getAllRoutes().find((r) => r.id === routeId);
    if (!route) return;
    state.selectedRouteId = route.id;
    recordRecentRoute(route.id);

    if (forceSheet || !isDesktop()) {
      openMobileDetailSheet(route.id);
      return;
    }

    // On desktop: if route isn't in current filtered list, jump to its category so Master-Detail shows it cleanly
    if (state.view === 'home' || !getFilteredRoutes().some((r) => r.id === route.id)) {
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.onlyRecents = false;
      state.query = '';
      searchInput.value = '';
      state.category = route.category;
      state.profile = 'all';
      state.platform = 'all';
      profileSelect.value = 'all';
      platformSelect.value = 'all';
    }
    render();
  }

  // =========================================================================
  // Home Hub & Master-Detail Renderers
  // =========================================================================
  function renderQuickChips() {
    quickSuggestions.innerHTML = '';
    QUICK_CHIPS.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip';
      btn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${chip.icon || ''}</svg>
        <span>${escapeHTML(chip.label)}</span>
      `;
      btn.addEventListener('click', () => {
        state.query = chip.query;
        state.view = 'workspace';
        state.onlyFavorites = false;
        state.onlyRecents = false;
        state.category = 'Todas';
        state.selectedRouteId = null;
        searchInput.value = chip.query;
        render();
      });
      quickSuggestions.appendChild(btn);
    });

    // Mobile "..." explore-all pill matching Mockup 2
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'quick-chip quick-chip-more';
    moreBtn.setAttribute('aria-label', 'Ver todas las rutas');
    moreBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="19" cy="12" r="2"></circle></svg>';
    moreBtn.addEventListener('click', () => {
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.onlyRecents = false;
      state.category = 'Todas';
      state.selectedRouteId = null;
      render();
    });
    quickSuggestions.appendChild(moreBtn);
  }

  function populateCategorySelect() {
    categorySelect.innerHTML = '<option value="Todas">Todas las áreas</option>' +
      CATEGORY_META.map((c) => `<option value="${escapeHTML(c.name)}">${escapeHTML(c.name)}</option>`).join('');
  }

  function getCategoryMeta(catName) {
    return CATEGORY_META.find((c) => c.name === catName) || CATEGORY_META[0];
  }

  function recordRecentQuery(raw) {
    const clean = String(raw || '').trim();
    if (clean.length < 2) return;
    const normNew = normalize(clean);
    state.recentQueries = [
      clean,
      ...(Array.isArray(state.recentQueries) ? state.recentQueries : []).filter((q) => normalize(q) !== normNew)
    ].slice(0, 5);
    saveJSON(STORAGE_RECENT_QUERIES, state.recentQueries);
    renderRecentSearches();
  }

  function renderRecentSearches() {
    const row = document.getElementById('recentSearchesRow');
    const strip = document.getElementById('recentSearchesStrip');
    if (!row || !strip) return;
    const list = Array.isArray(state.recentQueries) ? state.recentQueries : [];
    row.classList.toggle('hidden', list.length === 0);
    strip.innerHTML = '';
    list.forEach((q) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'recent-query-chip';
      chip.textContent = q;
      chip.addEventListener('click', () => {
        state.query = q;
        searchInput.value = q;
        state.view = 'workspace';
        state.onlyFavorites = false;
        state.onlyRecents = false;
        state.category = 'Todas';
        state.selectedRouteId = null;
        render();
      });
      strip.appendChild(chip);
    });
  }

  const clearRecentSearchesBtn = document.getElementById('clearRecentSearchesBtn');
  if (clearRecentSearchesBtn) {
    clearRecentSearchesBtn.addEventListener('click', () => {
      state.recentQueries = [];
      saveJSON(STORAGE_RECENT_QUERIES, []);
      renderRecentSearches();
      showToast('Historial de búsquedas borrado');
    });
  }

  function renderSeasonalStrip(all) {
    const sec = document.getElementById('seasonalSection');
    const heading = document.getElementById('seasonalHeading');
    const sub = document.getElementById('seasonalSubtitle');
    const grid = document.getElementById('seasonalGrid');
    if (!sec || !grid) return;
    const m = new Date().getMonth();
    const cfg = SEASONAL_CALENDAR[m] || SEASONAL_CALENDAR[11];
    const items = (cfg.ids || [])
      .map((id) => all.find((r) => r.id === id))
      .filter(Boolean);
    if (!items.length) {
      sec.classList.add('hidden');
      return;
    }
    sec.classList.remove('hidden');
    if (heading) heading.textContent = `Lo que toca en ${cfg.month}`;
    if (sub) sub.textContent = cfg.label;
    grid.innerHTML = '';
    items.forEach((route) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const profLower = (route.profile || '').toLowerCase();
      let tone = 'emerald';
      if (profLower.includes('direcci') || profLower.includes('secretar')) tone = 'navy';
      else if (profLower.includes('orientaci')) tone = 'amber';
      else if (profLower.includes('profesor')) tone = 'sky';
      btn.className = `seasonal-card seasonal-tone-${tone}`;
      const pathArr = Array.isArray(route.path) && route.path.length ? route.path : [route.category];
      const previewPath = pathArr.length > 2
        ? `${pathArr[0]} › … › ${pathArr[pathArr.length - 1]}`
        : pathArr.join(' › ');
      btn.innerHTML = `
        <span class="seasonal-card-top">
          <span class="seasonal-tag"><span class="seasonal-tag-dot" aria-hidden="true"></span>${escapeHTML(route.profile)}</span>
          <span class="seasonal-card-arrow" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </span>
        <strong class="seasonal-card-title">${escapeHTML(route.title)}</strong>
        <span class="seasonal-card-step">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 10 20 15 15 20"></polyline><path d="M4 4v7a4 4 0 0 0 4 4h12"></path></svg>
          <span class="seasonal-card-step-text">${escapeHTML(previewPath)}</span>
        </span>
      `;
      btn.addEventListener('click', () => selectAndShowRoute(route.id, false));
      grid.appendChild(btn);
    });
  }

  function renderHomeHub() {
    const all = getAllRoutes();
    totalCatalogCount.textContent = `${all.length} rutas`;
    renderSeasonalStrip(all);

    // Mobile Horizontal Pastel Carousel Cards + Pagination Dots
    const favRoutes = state.favorites
      .map((id) => all.find((r) => r.id === id))
      .filter(Boolean)
      .slice(0, 4);

    pinnedSection.classList.toggle('hidden', favRoutes.length === 0);
    pinnedGrid.innerHTML = '';
    const pinnedDots = document.getElementById('pinnedDots');
    if (pinnedDots) pinnedDots.innerHTML = '';

    favRoutes.forEach((route, idx) => {
      const catMeta = getCategoryMeta(route.category);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pinned-tile';
      btn.innerHTML = `
        <span class="pinned-card-top">
          <span class="pinned-card-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${catMeta.icon}</svg>
          </span>
          <span class="pinned-card-arrow" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </span>
        </span>
        <span class="pinned-card-copy">
          <span class="pinned-title">${escapeHTML(route.title)}</span>
          <span class="pinned-path">${escapeHTML(catMeta.short || route.category)}</span>
        </span>
      `;
      btn.addEventListener('click', () => selectAndShowRoute(route.id, false));
      pinnedGrid.appendChild(btn);

      if (pinnedDots) {
        const dot = document.createElement('span');
        dot.className = 'pinned-dot' + (idx === 0 ? ' is-active' : '');
        pinnedDots.appendChild(dot);
      }
    });

    // Category Directory (Desktop 3-col cards with "N gestiones" pill + Mobile sleek rows with compact count)
    categoryDirectory.innerHTML = '';
    CATEGORY_META.forEach((cat) => {
      const count = all.filter((r) => r.category === cat.name).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tile';
      btn.innerHTML = `
        <span class="cat-tile-icon">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${cat.icon}</svg>
        </span>
        <span class="cat-tile-body">
          <span class="cat-tile-name">${escapeHTML(cat.name)}</span>
          <span class="cat-tile-desc">${escapeHTML(cat.short)}</span>
          <span class="cat-tile-pill"><strong>${count}</strong> gestiones</span>
        </span>
        <span class="cat-tile-mob-count" aria-hidden="true">${count}</span>
        <span class="cat-tile-chevron" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </span>
      `;
      btn.addEventListener('click', () => {
        state.view = 'workspace';
        state.onlyFavorites = false;
        state.onlyRecents = false;
        state.category = cat.name;
        state.selectedRouteId = null;
        render();
      });
      categoryDirectory.appendChild(btn);
    });
  }

  function renderWorkspace() {
    const items = getFilteredRoutesWithMeta();
    const list = items.map((x) => x.route);
    const isSpecialFilter = state.onlyFavorites || state.onlyRecents;
    categorySelect.value = isSpecialFilter ? 'Todas' : state.category;
    categorySelect.classList.toggle('hidden', isSpecialFilter);

    if (state.onlyFavorites) workspaceTitle.textContent = 'Favoritas';
    else if (state.onlyRecents) workspaceTitle.textContent = 'Recientes';
    else if (state.query.trim()) workspaceTitle.textContent = `«${state.query.trim()}»`;
    else if (state.category !== 'Todas') workspaceTitle.textContent = state.category;
    else workspaceTitle.textContent = 'Todas las rutas';

    workspaceCount.textContent = list.length === 1 ? '1 ruta' : `${list.length} rutas`;

    // Ensure valid selection on desktop
    if (list.length > 0 && !list.some((r) => r.id === state.selectedRouteId)) {
      state.selectedRouteId = list[0].id;
    } else if (list.length === 0) {
      state.selectedRouteId = null;
    }

    listPane.innerHTML = '';

    if (list.length === 0) {
      const qTrim = state.query.trim();
      const qShort = qTrim.length > 28 ? `${qTrim.slice(0, 27)}…` : qTrim;
      const askLabel = qShort ? `Pedir «${escapeHTML(qShort)}»` : 'Pedir esta ruta';
      listPane.innerHTML = `
        <div class="empty-state">
          <h2>Sin resultados</h2>
          <p>${state.onlyFavorites ? 'Todavía no tienes rutas guardadas con este filtro.' : '¿No encuentras este trámite en Séneca? Prueba con otras palabras o pídenos que la añadamos verificada.'}</p>
          <div class="empty-actions" style="flex-wrap:wrap;">
            ${!state.onlyFavorites ? `<button id="wsContribBtn" type="button" class="btn btn-primary">${askLabel}</button>` : ''}
            <button id="wsResetBtn" type="button" class="btn btn-secondary">Volver al inicio</button>
            <button id="wsAddBtn" type="button" class="btn btn-secondary owner-only">+ Nueva ruta</button>
          </div>
        </div>
      `;
      listPane.querySelector('#wsResetBtn').addEventListener('click', goHome);
      const wsContribBtn = listPane.querySelector('#wsContribBtn');
      if (wsContribBtn) wsContribBtn.addEventListener('click', () => openContributeModal('new', null, qTrim));
      const wsAddBtn = listPane.querySelector('#wsAddBtn');
      if (wsAddBtn) wsAddBtn.addEventListener('click', () => openEditorModal(null));

      inspectorPane.innerHTML = `
        <div class="inspector-empty">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.5;">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <span style="font-size:13.5px;">Selecciona una ruta o pídenos la que necesites para añadirla al catálogo.</span>
        </div>
      `;
      return;
    }

    const frag = document.createDocumentFragment();
    items.forEach(({ route, meta }) => {
      const isFav = state.favorites.includes(route.id);
      const isSelected = isDesktop() && route.id === state.selectedRouteId;
      const hasPhases = Array.isArray(route.phases) && route.phases.length > 0;
      const locked = isRouteLocked(route);
      const licMode = getLicenseMode();
      const trialInfo = getTrialInfo();
      const isTrialUnlocked = !locked && (licMode === 'trial' || licMode === 'trial_exhausted');
      const extraTerms = (meta && meta.matchedTerms) || [];
      const hasShots = Array.isArray(route.screenshots) && route.screenshots.length > 0;
      const ver = getVerificationInfo(route);

      const lockedLine = licMode === 'trial'
        ? `<span style="opacity:0.84;">🔍 Pulsar para ver ruta exacta (te quedan ${trialInfo.remaining}/${trialInfo.max} búsquedas gratis)</span>`
        : (licMode === 'trial_exhausted'
          ? '<span style="opacity:0.84;">🔒 Prueba agotada (0/5) · Solicita tu código de licencia</span>'
          : '<span style="opacity:0.84;">🔒 Inicia sesión con @g.educaand.es · 5 búsquedas gratis</span>');

      const lockPill = locked
        ? (licMode === 'trial'
          ? '<span class="mini-pill mini-pill-trial">1 búsqueda</span>'
          : (licMode === 'trial_exhausted'
            ? '<span class="mini-pill mini-pill-lock">🔒 Licencia</span>'
            : '<span class="mini-pill mini-pill-lock">🔒 5 gratis</span>'))
        : (isTrialUnlocked ? '<span class="mini-pill mini-pill-trial">✓ Consultada</span>' : '');

      const row = document.createElement('div');
      row.className = `route-row${isSelected ? ' selected' : ''}`;
      row.setAttribute('role', 'button');
      row.tabIndex = 0;
      row.dataset.id = route.id;

      row.innerHTML = `
        <div class="route-row-main">
          <div class="route-row-top">
            <span class="route-row-title">${highlightText(route.title, state.query, extraTerms)}</span>
          </div>
          <div class="route-row-path">${locked ? lockedLine : formatInlinePathHTML(route.path, state.query, extraTerms)}</div>
          <div class="route-row-meta">
            <span class="mini-pill">${escapeHTML(route.profile)}</span>
            <span class="${platformMiniClass(route.platform)}">${escapeHTML(route.platform)}</span>
            ${ver.miniHTML}
            ${state.query.trim() && meta && meta.intentLabel ? `<span class="mini-pill mini-pill-semantic">✦ ${escapeHTML(meta.intentLabel)}</span>` : (state.query.trim() && meta && meta.viaSynonym ? '<span class="mini-pill mini-pill-semantic">✦ Sinónimo</span>' : '')}
            ${lockPill}
            ${!locked && hasPhases ? `<span class="mini-pill mini-pill-accent">${route.phases.length} pasos</span>` : ''}
            ${!locked && hasShots ? `<span class="mini-pill">🖼 ${route.screenshots.length}</span>` : ''}
            ${route.custom ? '<span class="mini-pill mini-pill-accent">Tuya</span>' : ''}
            ${route.edited ? '<span class="mini-pill mini-pill-warning">Editada</span>' : ''}
          </div>
        </div>
        <div class="route-row-right">
          <button type="button" data-action="copy" class="row-icon-btn" title="Copiar ruta" aria-label="Copiar ruta">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
          </button>
          <button type="button" data-action="fav" class="row-icon-btn${isFav ? ' is-fav' : ''}" title="${isFav ? 'Quitar de guardadas' : 'Guardar'}" aria-label="Guardar ruta">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </button>
          <svg class="row-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </div>
      `;

      row.addEventListener('click', (e) => {
        const act = e.target.closest('[data-action]');
        if (act) {
          e.stopPropagation();
          if (act.dataset.action === 'copy') {
            if (locked) {
              if (licMode === 'trial') {
                state.selectedRouteId = route.id;
                if (isDesktop()) renderWorkspaceSelectionOnly(route);
                else openMobileDetailSheet(route.id);
              } else if (licMode === 'trial_exhausted') {
                window.AulyaLicense && window.AulyaLicense.openRequestModal('Has agotado tus 5 búsquedas gratuitas. Solicita tu código de licencia para copiar y consultar sin límites.');
              } else {
                window.AulyaLicense && window.AulyaLicense.openAuthModal('Inicia sesión con tu cuenta @g.educaand.es para disfrutar de 5 búsquedas gratuitas o introduce tu código de centro.');
              }
            } else {
              copyText(formatRouteCopyText(route));
            }
          }
          if (act.dataset.action === 'fav') toggleFavorite(route.id);
          return;
        }
        state.selectedRouteId = route.id;
        if (isDesktop()) {
          renderWorkspaceSelectionOnly(route);
        } else {
          openMobileDetailSheet(route.id);
        }
      });

      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          row.click();
        }
      });

      frag.appendChild(row);
    });

    listPane.appendChild(frag);

    // Populate Desktop Inspector
    const activeRoute = list.find((r) => r.id === state.selectedRouteId) || list[0];
    renderInspector(activeRoute);
  }

  function renderWorkspaceSelectionOnly(route) {
    listPane.querySelectorAll('.route-row').forEach((el) => {
      el.classList.toggle('selected', el.dataset.id === route.id);
    });
    renderInspector(route);
  }

  function renderInspector(route) {
    if (!route) return;
    inspectorPane.scrollTop = 0;
    inspectorPane.innerHTML = '<div class="inspector-content"></div>';
    renderRouteDetailInto(route, inspectorPane.firstElementChild, false);
  }

  function render() {
    const hasQuery = state.query.trim().length > 0;
    clearSearchBtn.classList.toggle('hidden', !hasQuery);
    kbdHint.classList.toggle('hidden', hasQuery);

    // Header favorites badge
    favCountBadge.textContent = String(state.favorites.length);
    const favActive = state.view === 'workspace' && state.onlyFavorites;
    toggleFavoritesBtn.setAttribute('aria-pressed', String(favActive));
    toggleFavoritesBtn.classList.toggle('active', favActive);
    favHeaderIcon.setAttribute('fill', favActive ? 'currentColor' : 'none');

    if (state.view === 'home') {
      homeHub.classList.remove('hidden');
      workspaceView.classList.add('hidden');
      renderHomeHub();
    } else {
      homeHub.classList.add('hidden');
      workspaceView.classList.remove('hidden');
      renderWorkspace();
    }
    syncMobileTabBar();
  }

  function goHome() {
    state.view = 'home';
    state.query = '';
    state.category = 'Todas';
    state.profile = 'all';
    state.platform = 'all';
    state.status = 'all';
    state.onlyFavorites = false;
    state.onlyRecents = false;
    state.selectedRouteId = null;
    searchInput.value = '';
    profileSelect.value = 'all';
    platformSelect.value = 'all';
    statusSelect.value = 'all';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // Route Editor Modal (Create & Edit Single or Multi-Phase)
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

  const edScreenshotsList = document.getElementById('edScreenshotsList');
  const edScreenshotInput = document.getElementById('edScreenshotInput');

  function compressScreenshotFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 1080;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.78);
          resolve(dataUrl);
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
  }

  function renderEditorScreenshots() {
    edScreenshotsList.innerHTML = '';
    edScreenshotsList.classList.toggle('hidden', state.editorScreenshots.length === 0);
    state.editorScreenshots.forEach((shot, idx) => {
      const row = document.createElement('div');
      row.className = 'ed-shot-item';
      row.innerHTML = `
        <img src="${escapeHTML(shot.src)}" alt="" />
        <input type="text" class="input" placeholder="Pie de captura (ej. Paso 1 · Menú Alumnado)" value="${escapeHTML(shot.caption || '')}" />
        <button type="button" class="ghost-btn" style="color:var(--danger);flex-shrink:0;" aria-label="Quitar captura">Quitar</button>
      `;
      row.querySelector('input').addEventListener('input', (e) => {
        state.editorScreenshots[idx].caption = e.target.value;
      });
      row.querySelector('button').addEventListener('click', () => {
        state.editorScreenshots.splice(idx, 1);
        renderEditorScreenshots();
      });
      edScreenshotsList.appendChild(row);
    });
  }

  edScreenshotInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    for (const file of files) {
      if (state.editorScreenshots.length >= 6) {
        showToast('Máximo 6 capturas por ruta');
        break;
      }
      try {
        const src = await compressScreenshotFile(file);
        state.editorScreenshots.push({ src, caption: `Paso ${state.editorScreenshots.length + 1}` });
      } catch {
        showToast('No se pudo procesar una imagen');
      }
    }
    edScreenshotInput.value = '';
    renderEditorScreenshots();
  });

  function openEditorModal(routeId = null) {
    if (!isOwnerUser()) return;
    if (!isAppUnlocked()) {
      if (window.AulyaLicense) {
        window.AulyaLicense.openAuthModal('Crear o editar rutas personalizadas está disponible con la licencia activa de tu centro.');
      }
      return;
    }
    closeMobileDetailSheet();
    state.editingRouteId = routeId;
    state.editorScreenshots = [];
    edPhasesList.innerHTML = '';
    document.getElementById('routeEditorForm').reset();

    if (routeId) {
      const route = getAllRoutes().find((r) => r.id === routeId);
      if (!route) return;
      document.getElementById('editorModalTitle').textContent = 'Editar ruta';
      document.getElementById('editorSubtitle').textContent = route.custom ? 'Ruta personalizada' : 'Se guarda tu versión editada (restaurable)';
      document.getElementById('edTitle').value = route.title || '';
      document.getElementById('edCategory').value = route.category || CATEGORY_META[0].name;
      document.getElementById('edProfile').value = route.profile || 'Profesorado';
      document.getElementById('edPlatform').value = route.platform || 'Solo Web';
      document.getElementById('edDesc').value = route.description || '';
      document.getElementById('edKeywords').value = (route.keywords || []).join(', ');
      document.getElementById('edTip').value = route.tip || '';
      document.getElementById('edStatus').value = getVerificationInfo(route).status;
      document.getElementById('edVerifiedAt').value = route.verifiedAt || DEFAULT_VERIFIED_AT;
      state.editorScreenshots = Array.isArray(route.screenshots)
        ? route.screenshots.map((s) => ({ src: s.src, caption: s.caption || '' }))
        : [];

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
      document.getElementById('editorSubtitle').textContent = 'Se guarda al instante en tu dispositivo';
      setEditorMode('single');
      document.getElementById('edStatus').value = 'verified';
      document.getElementById('edVerifiedAt').value = todayISO();
      if (state.query.trim()) document.getElementById('edTitle').value = state.query.trim();
      if (state.category !== 'Todas') document.getElementById('edCategory').value = state.category;
    }

    renderEditorScreenshots();
    editorModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('edTitle').focus(), 40);
  }

  function closeEditorModal() {
    editorModal.classList.add('hidden');
    state.editingRouteId = null;
    state.editorScreenshots = [];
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
    const status = normalizeRouteStatus(document.getElementById('edStatus').value);
    const verifiedAt = document.getElementById('edVerifiedAt').value || todayISO();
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

    const screenshots = state.editorScreenshots
      .filter((s) => s && s.src)
      .map((s, idx) => ({ src: s.src, caption: (s.caption || '').trim() || `Paso ${idx + 1}` }));

    const payload = {
      title,
      category,
      profile,
      platform,
      path,
      ...(phases ? { phases } : { phases: undefined }),
      description,
      tip,
      status,
      verifiedAt,
      ...(screenshots.length ? { screenshots } : { screenshots: [] }),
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
      state.selectedRouteId = editedId;
      render();
      showToast('Ruta actualizada');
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
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.category = newRoute.category;
      state.query = '';
      searchInput.value = '';
      state.selectedRouteId = newRoute.id;
      render();
      showToast('Nueva ruta guardada');
    }
  });

  // =========================================================================
  // Teacher Contributions Modal (Propose New Route or Report Change in Séneca)
  // =========================================================================
  const contributeModal = document.getElementById('contributeModal');
  const contribNewBtn = document.getElementById('contribNewBtn');
  const contribFixBtn = document.getElementById('contribFixBtn');

  function setContribMode(mode) {
    state.contribMode = mode;
    const isFix = mode === 'fix';
    contribNewBtn.classList.toggle('active', !isFix);
    contribNewBtn.setAttribute('aria-selected', String(!isFix));
    contribFixBtn.classList.toggle('active', isFix);
    contribFixBtn.setAttribute('aria-selected', String(isFix));
    document.getElementById('contributeTitle').textContent = isFix
      ? 'Sugerir corrección en Séneca'
      : 'Proponer nueva ruta';
  }

  function openContributeModal(mode = 'new', route = null, initialQuery = '') {
    closeManageModal();
    closeMobileDetailSheet();
    document.getElementById('contributeForm').reset();
    state.contribRouteId = route ? route.id : null;
    setContribMode(mode);

    const savedEmail = (window.AulyaLicense && window.AulyaLicense.getStatus().license?.email) || '';
    if (savedEmail) document.getElementById('contribEmail').value = savedEmail;

    if (route) {
      document.getElementById('contribTitle').value = route.title || '';
      document.getElementById('contribProfile').value = route.profile || 'Profesorado';
      document.getElementById('contribPath').value = (route.path || []).join(' > ');
      document.getElementById('contributeSubtitle').textContent = `Ruta #${route.id}`;
    } else {
      document.getElementById('contributeSubtitle').textContent = 'Aportaciones del profesorado · Base de conocimiento Aulya';
      if (initialQuery) document.getElementById('contribTitle').value = initialQuery;
    }

    contributeModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('contribTitle').focus(), 40);
  }

  function closeContributeModal() {
    contributeModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function buildContributionPayload() {
    const title = document.getElementById('contribTitle').value.trim();
    const profile = document.getElementById('contribProfile').value;
    const email = document.getElementById('contribEmail').value.trim();
    const pathArr = splitPathInput(document.getElementById('contribPath').value);
    const notes = document.getElementById('contribNotes').value.trim();
    const entry = {
      type: state.contribMode === 'fix' ? 'correccion' : 'nueva_ruta',
      routeId: state.contribRouteId || undefined,
      title,
      profile,
      path: pathArr,
      notes,
      contributorEmail: email || undefined,
      submittedAt: todayISO()
    };
    const text = [
      `[${entry.type === 'correccion' ? 'CORRECCIÓN SÉNECA CLIC' : 'NUEVA RUTA SÉNECA CLIC'}]`,
      `Tarea: ${entry.title}`,
      `Perfil necesario: ${entry.profile}`,
      `Ruta en Séneca: ${entry.path.join(' > ')}`,
      entry.routeId ? `ID ruta existente: ${entry.routeId}` : null,
      entry.notes ? `Detalles / cambios: ${entry.notes}` : null,
      entry.contributorEmail ? `Propuesto por: ${entry.contributorEmail}` : null,
      '',
      '--- Bloque JSON para importar en Séneca Clic ---',
      JSON.stringify(entry, null, 2)
    ].filter((l) => l !== null).join('\n');
    return { entry, text };
  }

  contribNewBtn.addEventListener('click', () => setContribMode('new'));
  contribFixBtn.addEventListener('click', () => setContribMode('fix'));
  document.getElementById('closeContributeBtn').addEventListener('click', closeContributeModal);
  contributeModal.addEventListener('click', (e) => { if (e.target === contributeModal) closeContributeModal(); });
  document.getElementById('openContributeFromManageBtn').addEventListener('click', () => openContributeModal('new'));
  document.getElementById('openContributeFooterBtn').addEventListener('click', () => openContributeModal('new'));

  document.getElementById('contribCopyBtn').addEventListener('click', () => {
    const { entry, text } = buildContributionPayload();
    if (!entry.title || !entry.path.length) {
      showToast('Completa la tarea y la ruta con >');
      return;
    }
    state.contributions.unshift(entry);
    saveJSON(STORAGE_CONTRIBS, state.contributions.slice(0, 50));
    copyText(text, 'Propuesta copiada para enviar');
  });

  document.getElementById('contributeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const { entry, text } = buildContributionPayload();
    if (!entry.title || !entry.path.length) {
      showToast('Completa la tarea y la ruta con >');
      return;
    }
    state.contributions.unshift(entry);
    saveJSON(STORAGE_CONTRIBS, state.contributions.slice(0, 50));
    const to = (window.AULYA_LICENSE_CONFIG && window.AULYA_LICENSE_CONFIG.contributeEmail) || 'info@aulya.es';
    const subject = encodeURIComponent(
      `${entry.type === 'correccion' ? '[Corrección Séneca Clic]' : '[Nueva ruta Séneca Clic]'} ${entry.title}`
    );
    const body = encodeURIComponent(text);
    closeContributeModal();
    showToast('Aportación guardada · abriendo correo...');
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });

  // =========================================================================
  // Manage Catalog, 3-State Summary, Batch JSON Import & PWA Install
  // =========================================================================
  function openManageModal() {
    const all = getAllRoutes();
    let nVer = 0, nPen = 0, nRev = 0;
    all.forEach((r) => {
      const st = getVerificationInfo(r).status;
      if (st === 'pending') nPen++;
      else if (st === 'review') nRev++;
      else nVer++;
    });
    document.getElementById('statTotal').textContent = String(all.length);
    document.getElementById('statCustom').textContent = String(state.customRoutes.length);
    document.getElementById('statEdited').textContent = String(Object.keys(state.overrides).length);
    document.getElementById('statVerified').textContent = String(nVer);
    document.getElementById('statPending').textContent = String(nPen);
    document.getElementById('statReview').textContent = String(nRev);
    manageModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeManageModal() {
    manageModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function mapImportedCategory(rawCat) {
    const s = normalize(rawCat);
    if (!s) return 'Centro y Secretaría';
    const exact = CATEGORY_META.find((c) => normalize(c.name) === s);
    if (exact) return exact.name;
    if (s.includes('evaluac') || s.includes('calific') || s.includes('boletin') || s.includes('recogida')) return 'Evaluación y Punto de Recogida';
    if (s.includes('cuaderno')) return 'Cuaderno de Clase';
    if (s.includes('ausenc') || s.includes('falta') || s.includes('asistenc') || s.includes('matricul') || s.includes('alumn')) return 'Asistencia y Alumnado';
    if (s.includes('diversid') || s.includes('neae') || s.includes('orientac') || s.includes('convivenc') || s.includes('tutor')) return 'Convivencia y Orientación';
    if (s.includes('comunic') || s.includes('pasen') || s.includes('mensaj')) return 'Comunicaciones y PASEN';
    if (s.includes('personal') || s.includes('docente') || s.includes('formac') || s.includes('permiso')) return 'Personal y Formación';
    if (s.includes('document') || s.includes('firma') || s.includes('informe')) return 'Documentos y Firmas';
    if (s.includes('fp') || s.includes('empresa') || s.includes('dual')) return 'FP y Empresa';
    return 'Centro y Secretaría';
  }

  function mapImportedProfile(rawProfile) {
    const s = normalize(rawProfile);
    if (s.includes('direc') || s.includes('jefat') || s.includes('secret')) return 'Dirección / Secretaría';
    if (s.includes('orient') || s.includes('eoe') || s.includes('pt') || s.includes('al')) return 'Orientación / PT-AL';
    if (s.includes('tutor')) return 'Tutoría';
    if (s.includes('coord')) return 'Coordinación';
    return 'Profesorado';
  }

  function mapImportedPlatform(rawApp) {
    const s = normalize(rawApp);
    if (s.includes('portal')) return 'Portal Docente';
    if (s.includes('iseneca')) return 'Séneca Web · iSéneca';
    return 'Solo Web';
  }

  function normalizeImportedRoute(raw, idx) {
    if (!raw || typeof raw !== 'object') return null;
    const title = String(raw.title || raw.titulo || raw.título || '').trim();
    const rawPath = raw.path || raw.ruta;
    const path = Array.isArray(rawPath)
      ? rawPath.map((x) => String(x || '').trim()).filter(Boolean)
      : splitPathInput(rawPath);
    if (!title || !path.length) return null;

    const rawKw = raw.keywords || raw.palabras_clave || raw.palabrasClave || [];
    const keywords = Array.isArray(rawKw)
      ? rawKw.map((k) => String(k || '').trim()).filter(Boolean)
      : String(rawKw || '').split(',').map((k) => k.trim()).filter(Boolean);

    const rawPhases = raw.phases || raw.fases;
    const phases = Array.isArray(rawPhases) && rawPhases.length
      ? rawPhases.map((p, i) => ({
          title: String(p.title || p.titulo || `Paso ${i + 1}`).trim(),
          path: Array.isArray(p.path || p.ruta) ? (p.path || p.ruta) : splitPathInput(p.path || p.ruta),
          note: String(p.note || p.nota || '').trim()
        })).filter((p) => p.path.length > 0)
      : undefined;

    const desc = String(raw.description || raw.descripcion || raw.descripción || '').trim();
    const extraSteps = typeof raw.pasos === 'string' ? raw.pasos.trim() : '';
    const tip = String(raw.tip || raw.consejo || extraSteps || '').trim();
    const status = normalizeRouteStatus(raw.status || raw.verificacion || raw.verificación || raw.estado || 'pending');
    const verifiedAt = String(raw.verifiedAt || raw.fecha_revision || raw.fechaRevision || todayISO()).trim().slice(0, 10);

    const slug = normalize(title).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
    const id = String(raw.id || `lote-${slug || Date.now()}-${idx}`).trim();

    return {
      id,
      title,
      category: mapImportedCategory(raw.category || raw.categoria || raw.categoría),
      profile: mapImportedProfile(raw.profile || raw.perfil),
      platform: mapImportedPlatform(raw.platform || raw.aplicacion || raw.aplicación),
      path,
      ...(phases && phases.length ? { phases } : {}),
      description: desc,
      tip,
      status,
      verifiedAt,
      keywords: keywords.length ? keywords : [title, ...path],
      screenshots: Array.isArray(raw.screenshots) ? raw.screenshots : [],
      related: Array.isArray(raw.related) ? raw.related : [],
      custom: true
    };
  }

  document.getElementById('openManageBtn').addEventListener('click', openManageModal);
  document.getElementById('closeManageBtn').addEventListener('click', closeManageModal);
  manageModal.addEventListener('click', (e) => { if (e.target === manageModal) closeManageModal(); });

  document.getElementById('exportJsonBtn').addEventListener('click', () => {
    const data = {
      app: 'Séneca Clic',
      version: 4,
      exportedAt: new Date().toISOString(),
      customRoutes: state.customRoutes,
      overrides: state.overrides,
      favorites: state.favorites
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seneca-clic-copia-${new Date().toISOString().slice(0, 10)}.json`;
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

        const baseIds = new Set(BASE_ROUTES.map((r) => r.id));
        const customMap = new Map(state.customRoutes.map((r, i) => [r.id, i]));
        const batchList = Array.isArray(parsed)
          ? parsed
          : (Array.isArray(parsed.customRoutes)
            ? parsed.customRoutes
            : (Array.isArray(parsed.routes) ? parsed.routes : (Array.isArray(parsed.rutas) ? parsed.rutas : [])));

        if (batchList.length > 0) {
          batchList.forEach((raw, idx) => {
            const norm = normalizeImportedRoute(raw, idx);
            if (!norm) return;
            if (baseIds.has(norm.id)) {
              const { id, custom, ...rest } = norm;
              state.overrides[id] = { ...(state.overrides[id] || {}), ...rest };
              updated++;
            } else {
              const existingIdx = state.customRoutes.findIndex((r) => r.id === norm.id);
              if (existingIdx !== -1) {
                state.customRoutes[existingIdx] = { ...state.customRoutes[existingIdx], ...norm, custom: true };
                updated++;
              } else {
                state.customRoutes.unshift(norm);
                added++;
              }
            }
          });
          saveJSON(STORAGE_CUSTOM, state.customRoutes);
          saveJSON(STORAGE_OVERRIDES, state.overrides);
        }

        if (parsed && !Array.isArray(parsed) && parsed.overrides && typeof parsed.overrides === 'object') {
          Object.entries(parsed.overrides).forEach(([k, v]) => {
            state.overrides[k] = v;
            updated++;
          });
          saveJSON(STORAGE_OVERRIDES, state.overrides);
        }

        if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.favorites)) {
          state.favorites = Array.from(new Set([...state.favorites, ...parsed.favorites]));
          saveJSON(STORAGE_FAVS, state.favorites);
        }

        render();
        openManageModal();
        showToast(`Lote importado (+${added} nuevas, ${updated} actualizadas)`);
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
    copyText(`window.SENECA_BASE_ROUTES = ${JSON.stringify(cleanAll, null, 2)};\n`, 'Código routes-data.js copiado');
  });

  // PWA Install Prompt + Dismissible Home Install Tip Banner
  const installBtn = document.getElementById('installPwaBtn');
  const installTipBanner = document.getElementById('installTipBanner');
  const installTipText = document.getElementById('installTipText');
  const installTipActionBtn = document.getElementById('installTipActionBtn');
  const installTipCloseBtn = document.getElementById('installTipCloseBtn');

  function syncInstallTipBanner() {
    if (!installTipBanner) return;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    let dismissed = false;
    try { dismissed = localStorage.getItem(STORAGE_INSTALL_TIP) === '1'; } catch {}
    if (isStandalone || dismissed) {
      installTipBanner.classList.add('hidden');
      return;
    }
    const isIOS = /iPad|iPhone|iPod/i.test(navigator.userAgent || '');
    if (installTipText) {
      installTipText.textContent = isIOS
        ? 'En Safari: pulsa Compartir ↑ y elige «Añadir a pantalla de inicio» para abrirla como app.'
        : 'Ábrela en 1 toque sin navegador y consulta tus rutas incluso sin cobertura.';
    }
    if (installTipActionBtn) {
      installTipActionBtn.classList.toggle('hidden', !deferredInstallPrompt);
    }
    installTipBanner.classList.remove('hidden');
  }

  async function triggerPwaInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    if (installBtn) installBtn.classList.add('hidden');
    syncInstallTipBanner();
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.classList.remove('hidden');
    syncInstallTipBanner();
  });

  if (installBtn) installBtn.addEventListener('click', triggerPwaInstall);
  if (installTipActionBtn) installTipActionBtn.addEventListener('click', triggerPwaInstall);
  if (installTipCloseBtn) {
    installTipCloseBtn.addEventListener('click', () => {
      try { localStorage.setItem(STORAGE_INSTALL_TIP, '1'); } catch {}
      syncInstallTipBanner();
    });
  }

  // =========================================================================
  // Event Wiring & Keyboard Navigation (⌘K, ↑/↓, Esc)
  // =========================================================================
  searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    if (state.query.trim()) {
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.selectedRouteId = null;
    } else if (state.category === 'Todas' && !state.onlyFavorites && state.profile === 'all' && state.platform === 'all' && state.status === 'all') {
      state.view = 'home';
    }
    render();
  });

  clearSearchBtn.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    if (state.category === 'Todas' && !state.onlyFavorites && state.profile === 'all' && state.platform === 'all' && state.status === 'all') {
      state.view = 'home';
    }
    searchInput.focus();
    render();
  });

  categorySelect.addEventListener('change', (e) => {
    state.category = e.target.value;
    state.onlyFavorites = false;
    state.onlyRecents = false;
    state.selectedRouteId = null;
    render();
  });

  profileSelect.addEventListener('change', (e) => {
    state.profile = e.target.value;
    state.selectedRouteId = null;
    render();
  });

  platformSelect.addEventListener('change', (e) => {
    state.platform = e.target.value;
    state.selectedRouteId = null;
    render();
  });

  statusSelect.addEventListener('change', (e) => {
    state.status = e.target.value;
    state.selectedRouteId = null;
    render();
  });

  toggleFavoritesBtn.addEventListener('click', () => {
    if (state.view === 'workspace' && state.onlyFavorites) {
      goHome();
    } else {
      state.view = 'workspace';
      state.onlyFavorites = true;
      state.onlyRecents = false;
      state.query = '';
      searchInput.value = '';
      state.selectedRouteId = null;
      render();
    }
  });

  document.getElementById('openAllFavsLink').addEventListener('click', () => {
    state.view = 'workspace';
    state.onlyFavorites = true;
    state.onlyRecents = false;
    state.selectedRouteId = null;
    render();
  });

  document.getElementById('browseAllLink').addEventListener('click', () => {
    state.view = 'workspace';
    state.onlyFavorites = false;
    state.onlyRecents = false;
    state.category = 'Todas';
    state.selectedRouteId = null;
    render();
  });

  document.getElementById('brandReset').addEventListener('click', goHome);
  document.getElementById('backHomeBtn').addEventListener('click', goHome);

  // Search pill CTA button ("Buscar" on desktop, arrow circle on mobile)
  const searchSubmitBtn = document.getElementById('searchSubmitBtn');
  if (searchSubmitBtn) {
    searchSubmitBtn.addEventListener('click', () => {
      const q = searchInput.value.trim();
      if (!q) {
        searchInput.focus();
        return;
      }
      recordRecentQuery(q);
      state.query = q;
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.onlyRecents = false;
      state.selectedRouteId = null;
      render();
    });
  }

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
      e.preventDefault();
      const q = searchInput.value.trim();
      recordRecentQuery(q);
      state.query = q;
      state.view = 'workspace';
      state.onlyFavorites = false;
      state.onlyRecents = false;
      state.selectedRouteId = null;
      render();
    }
  });

  // Voice Search (Web Speech API, es-ES) — shown only when browser supports SpeechRecognition
  const voiceSearchBtn = document.getElementById('voiceSearchBtn');
  const SpeechRecCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (voiceSearchBtn && SpeechRecCtor) {
    voiceSearchBtn.classList.remove('hidden');
    let voiceRec = null;
    let voiceActive = false;

    const stopVoiceUI = () => {
      voiceActive = false;
      voiceSearchBtn.classList.remove('is-listening');
      voiceSearchBtn.setAttribute('aria-pressed', 'false');
    };

    voiceSearchBtn.addEventListener('click', () => {
      if (voiceActive && voiceRec) {
        try { voiceRec.stop(); } catch {}
        stopVoiceUI();
        return;
      }
      try {
        voiceRec = new SpeechRecCtor();
        voiceRec.lang = 'es-ES';
        voiceRec.interimResults = true;
        voiceRec.maxAlternatives = 1;
        voiceRec.onstart = () => {
          voiceActive = true;
          voiceSearchBtn.classList.add('is-listening');
          voiceSearchBtn.setAttribute('aria-pressed', 'true');
          showToast('Escuchando… di qué buscas en Séneca');
        };
        voiceRec.onresult = (ev) => {
          let transcript = '';
          for (let i = 0; i < ev.results.length; i++) {
            transcript += ev.results[i][0].transcript;
          }
          const clean = transcript.trim();
          if (!clean) return;
          searchInput.value = clean;
          state.query = clean;
          state.view = 'workspace';
          state.onlyFavorites = false;
          state.onlyRecents = false;
          state.selectedRouteId = null;
          render();
        };
        voiceRec.onerror = (ev) => {
          if (ev && (ev.error === 'not-allowed' || ev.error === 'service-not-allowed')) {
            showToast('Activa el permiso de micrófono para buscar por voz');
          } else if (ev && ev.error === 'no-speech') {
            showToast('No se detectó voz. Inténtalo de nuevo');
          }
          stopVoiceUI();
        };
        voiceRec.onend = () => stopVoiceUI();
        voiceRec.start();
      } catch {
        stopVoiceUI();
      }
    });
  }

  // Aulya Gestión-style Header Avatar & Account Popover Menu
  const openAccountBtn = document.getElementById('openAccountBtn');
  const accountGuestIcon = document.getElementById('accountGuestIcon');
  const accountAvatarInitials = document.getElementById('accountAvatarInitials');
  const accountPopover = document.getElementById('accountPopover');
  const accountPopAvatar = document.getElementById('accountPopAvatar');
  const accountPopSchool = document.getElementById('accountPopSchool');
  const accountPopEmail = document.getElementById('accountPopEmail');
  const accountPopPlan = document.getElementById('accountPopPlan');
  const accountPopProfileSelect = document.getElementById('accountPopProfileSelect');
  const manageProfileSelect = document.getElementById('manageProfileSelect');
  const accountPopThemeBtn = document.getElementById('accountPopThemeBtn');
  const accountPopThemeLabel = document.getElementById('accountPopThemeLabel');
  const accountPopLicenseBtn = document.getElementById('accountPopLicenseBtn');
  const accountPopSignOutBtn = document.getElementById('accountPopSignOutBtn');

  function setPreferredProfile(val, announce = true) {
    const clean = ['all', 'docente', 'orientacion', 'direccion'].includes(val) ? val : 'all';
    state.preferredProfile = clean;
    try { localStorage.setItem(STORAGE_USER_PROFILE, clean); } catch {}
    if (accountPopProfileSelect && accountPopProfileSelect.value !== clean) accountPopProfileSelect.value = clean;
    if (manageProfileSelect && manageProfileSelect.value !== clean) manageProfileSelect.value = clean;
    if (announce) {
      const names = {
        all: 'Todos los perfiles',
        docente: 'Profesorado y Tutoría',
        orientacion: 'Orientación / PT-AL',
        direccion: 'Dirección y Secretaría'
      };
      showToast(`Perfil habitual: ${names[clean]}`);
    }
    render();
  }

  if (accountPopProfileSelect) {
    accountPopProfileSelect.value = state.preferredProfile;
    accountPopProfileSelect.addEventListener('change', (e) => setPreferredProfile(e.target.value, true));
  }
  if (manageProfileSelect) {
    manageProfileSelect.value = state.preferredProfile;
    manageProfileSelect.addEventListener('change', (e) => setPreferredProfile(e.target.value, true));
  }

  function computeInitials(name, email) {
    const cleanName = String(name || '').trim();
    if (cleanName) {
      const parts = cleanName.split(/\s+/).filter(Boolean);
      if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
      return parts[0].slice(0, 2).toUpperCase();
    }
    const local = String(email || '').split('@')[0].replace(/[^a-zA-Z0-9._-]/g, '');
    const tokens = local.split(/[._-]+/).filter(Boolean);
    if (tokens.length >= 2) return (tokens[0][0] + tokens[1][0]).toUpperCase();
    if (local.length >= 2) return local.slice(0, 2).toUpperCase();
    return 'AU';
  }

  function closeAccountPopover() {
    if (!accountPopover || !openAccountBtn) return;
    accountPopover.classList.add('hidden');
    openAccountBtn.setAttribute('aria-expanded', 'false');
  }

  function syncAccountHeaderUI() {
    const mode = getLicenseMode();
    const status = (window.AulyaLicense && typeof window.AulyaLicense.getStatus === 'function')
      ? window.AulyaLicense.getStatus()
      : null;
    const lic = (status && status.license) ? status.license : (status || {});
    const isSignedIn = mode === 'licensed' || mode === 'trial' || mode === 'trial_exhausted';
    const email = lic.email || (status && status.email) || '';
    const displayName = lic.displayName || (status && status.displayName) || '';
    const school = lic.schoolName || (status && status.schoolName) || (mode === 'licensed' ? 'Centro autorizado' : 'Cuenta docente');
    const plan = lic.plan || (status && status.plan) || '';
    const planLabel = (plan === 'superlicencia')
      ? '✓ Superlicencia'
      : ((plan === 'vitalicia')
        ? '✓ Licencia vitalicia'
        : (mode === 'licensed'
          ? '✓ Licencia activa'
          : (mode === 'trial'
            ? `Prueba · ${getTrialInfo().remaining}/5 gratis`
            : '0/5 búsquedas gratis')));
    const initials = computeInitials(displayName, email);

    document.body.classList.toggle('is-licensed', mode === 'licensed');
    document.body.classList.toggle('is-owner-mode', isOwnerUser());

    if (accountPopProfileSelect && accountPopProfileSelect.value !== state.preferredProfile) {
      accountPopProfileSelect.value = state.preferredProfile;
    }
    if (manageProfileSelect && manageProfileSelect.value !== state.preferredProfile) {
      manageProfileSelect.value = state.preferredProfile;
    }

    if (openAccountBtn) {
      openAccountBtn.classList.toggle('is-signed-in', isSignedIn);
    }
    if (accountGuestIcon && accountAvatarInitials) {
      accountGuestIcon.classList.toggle('hidden', isSignedIn);
      accountAvatarInitials.classList.toggle('hidden', !isSignedIn);
      accountAvatarInitials.textContent = initials;
    }
    if (accountPopAvatar) accountPopAvatar.textContent = initials;
    if (accountPopSchool) accountPopSchool.textContent = displayName || school;
    if (accountPopEmail) accountPopEmail.textContent = email || 'Sesión activa';
    if (accountPopPlan) accountPopPlan.textContent = planLabel;
    if (accountPopLicenseBtn) accountPopLicenseBtn.classList.toggle('hidden', mode === 'licensed');
    if (accountPopThemeLabel) {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      accountPopThemeLabel.textContent = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
    }

    // Mobile Hero Licensed Pill (cleanly replaces generic eyebrow when licensed!)
    const mobEyebrow = document.getElementById('mobileHeroEyebrow');
    const mobLicPill = document.getElementById('mobileHeroLicensePill');
    if (mobEyebrow && mobLicPill) {
      if (mode === 'licensed') {
        const tag = (plan === 'superlicencia')
          ? '✓ Superlicencia'
          : ((plan === 'vitalicia') ? '✓ Licencia vitalicia' : '✓ Licencia activa');
        mobEyebrow.classList.add('hidden');
        mobLicPill.classList.remove('hidden');
        mobLicPill.innerHTML = `<span class="mob-lic-tag">${escapeHTML(tag)}</span><span class="mob-lic-sep">·</span><span class="mob-lic-school">${escapeHTML(school)}</span>`;
      } else {
        mobEyebrow.classList.remove('hidden');
        mobLicPill.classList.add('hidden');
        mobLicPill.innerHTML = '';
      }
    }
  }

  if (openAccountBtn) {
    openAccountBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!window.AulyaLicense) return;
      const mode = getLicenseMode();
      const isSignedIn = mode === 'licensed' || mode === 'trial' || mode === 'trial_exhausted';
      if (!isSignedIn) {
        closeAccountPopover();
        window.AulyaLicense.openAuthModal('');
        return;
      }
      if (!accountPopover) return;
      const willOpen = accountPopover.classList.contains('hidden');
      syncAccountHeaderUI();
      accountPopover.classList.toggle('hidden', !willOpen);
      openAccountBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  document.addEventListener('click', (e) => {
    if (accountPopover && !accountPopover.classList.contains('hidden')) {
      if (!accountPopover.contains(e.target) && e.target !== openAccountBtn && !openAccountBtn.contains(e.target)) {
        closeAccountPopover();
      }
    }
  });

  if (accountPopThemeBtn) {
    accountPopThemeBtn.addEventListener('click', () => {
      themeToggleBtn.click();
      syncAccountHeaderUI();
    });
  }

  if (accountPopLicenseBtn) {
    accountPopLicenseBtn.addEventListener('click', () => {
      closeAccountPopover();
      if (!window.AulyaLicense) return;
      const mode = getLicenseMode();
      if (mode === 'trial_exhausted') window.AulyaLicense.openRequestModal('');
      else window.AulyaLicense.openAuthModal('');
    });
  }

  if (accountPopSignOutBtn) {
    accountPopSignOutBtn.addEventListener('click', () => {
      closeAccountPopover();
      if (window.AulyaLicense && typeof window.AulyaLicense.signOut === 'function') {
        window.AulyaLicense.signOut();
      }
    });
  }

  // Mobile horizontal carousel pagination dots sync
  pinnedGrid.addEventListener('scroll', () => {
    const pinnedDots = document.getElementById('pinnedDots');
    if (!pinnedDots) return;
    const dots = pinnedDots.querySelectorAll('.pinned-dot');
    if (!dots.length) return;
    const step = 163;
    const idx = Math.max(0, Math.min(dots.length - 1, Math.round(pinnedGrid.scrollLeft / step)));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  }, { passive: true });

  // Relocate #aulyaLicenseBannerSlot cleanly between Desktop Hero & Mobile Host
  const licenseSlot = document.getElementById('aulyaLicenseBannerSlot');
  const desktopLicenseHost = document.querySelector('.hero-license-desktop-wrap');
  const mobileLicenseHost = document.getElementById('mobileLicenseBarHost');
  const footerLicenseLabel = document.getElementById('footerLicenseLabel');

  function syncLicenseBannerPlacement() {
    if (!licenseSlot || !desktopLicenseHost || !mobileLicenseHost) return;
    const isMob = window.matchMedia('(max-width: 767px)').matches;
    const target = isMob ? mobileLicenseHost : desktopLicenseHost;
    if (licenseSlot.parentElement !== target) {
      target.appendChild(licenseSlot);
    }
  }

  // 5-Slot Native Mobile Bottom Dock (Inicio · Favoritas · [Search FAB] · Recientes · Áreas)
  const tabHomeBtn = document.getElementById('tabHomeBtn');
  const tabFavsBtn = document.getElementById('tabFavsBtn');
  const tabSearchFab = document.getElementById('tabSearchFab');
  const tabRecentsBtn = document.getElementById('tabRecentsBtn');
  const tabExploreBtn = document.getElementById('tabExploreBtn');
  const mobileFavBadge = document.getElementById('mobileFavBadge');
  const closeMobileSearchBtn = document.getElementById('closeMobileSearchBtn');

  function syncMobileTabBar() {
    syncLicenseBannerPlacement();
    syncAccountHeaderUI();
    document.documentElement.classList.toggle('show-welcome-gate', getLicenseMode() === 'anonymous');
    const isHome = state.view === 'home';
    document.body.classList.toggle('is-home', isHome);
    if (!isHome) {
      document.body.classList.remove('mobile-search-open');
    }

    if (footerLicenseLabel) {
      const mode = getLicenseMode();
      const status = (window.AulyaLicense && typeof window.AulyaLicense.getStatus === 'function')
        ? window.AulyaLicense.getStatus()
        : null;
      if (mode === 'licensed') {
        footerLicenseLabel.textContent = (status && status.plan === 'superlicencia')
          ? 'Superlicencia'
          : ((status && status.plan === 'vitalicia') ? 'Licencia Vitalicia' : 'Licencia Activa');
      } else if (mode === 'trial') footerLicenseLabel.textContent = `Prueba · ${getTrialInfo().remaining}/5 gratis`;
      else if (mode === 'trial_exhausted') footerLicenseLabel.textContent = 'Activar licencia';
      else footerLicenseLabel.textContent = '5 búsquedas gratis';
    }
    if (!tabHomeBtn) return;
    const isFavs = state.view === 'workspace' && state.onlyFavorites;
    const isRecents = state.view === 'workspace' && state.onlyRecents;
    const isExplore = state.view === 'workspace' && !state.onlyFavorites && !state.onlyRecents;
    tabHomeBtn.classList.toggle('is-active', isHome);
    if (tabFavsBtn) tabFavsBtn.classList.toggle('is-active', isFavs);
    if (tabRecentsBtn) tabRecentsBtn.classList.toggle('is-active', isRecents);
    if (tabExploreBtn) tabExploreBtn.classList.toggle('is-active', isExplore);
    if (mobileFavBadge) {
      mobileFavBadge.textContent = String(state.favorites.length);
      mobileFavBadge.hidden = state.favorites.length === 0;
    }
  }

  if (tabHomeBtn) tabHomeBtn.addEventListener('click', () => {
    document.body.classList.remove('mobile-search-open');
    goHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (tabFavsBtn) tabFavsBtn.addEventListener('click', () => {
    document.body.classList.remove('mobile-search-open');
    state.view = 'workspace';
    state.onlyFavorites = true;
    state.onlyRecents = false;
    state.query = '';
    searchInput.value = '';
    state.selectedRouteId = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (tabSearchFab) tabSearchFab.addEventListener('click', () => {
    closeAccountPopover();
    document.body.classList.add('mobile-search-open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      searchInput.focus();
      searchInput.select();
    }, 60);
  });
  if (closeMobileSearchBtn) closeMobileSearchBtn.addEventListener('click', () => {
    document.body.classList.remove('mobile-search-open');
    searchInput.blur();
    if (state.query.trim()) {
      goHome();
    }
  });
  if (tabRecentsBtn) tabRecentsBtn.addEventListener('click', () => {
    document.body.classList.remove('mobile-search-open');
    state.view = 'workspace';
    state.onlyFavorites = false;
    state.onlyRecents = true;
    state.query = '';
    searchInput.value = '';
    state.selectedRouteId = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  if (tabExploreBtn) tabExploreBtn.addEventListener('click', () => {
    document.body.classList.remove('mobile-search-open');
    state.view = 'workspace';
    state.onlyFavorites = false;
    state.onlyRecents = false;
    state.category = 'Todas';
    state.selectedRouteId = null;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('openAddModalBtn').addEventListener('click', () => openEditorModal(null));
  document.getElementById('closeEditorBtn').addEventListener('click', closeEditorModal);
  document.getElementById('cancelEditorBtn').addEventListener('click', closeEditorModal);
  editorModal.addEventListener('click', (e) => { if (e.target === editorModal) closeEditorModal(); });

  const legalModal = document.getElementById('legalModal');
  function openLegalModal() {
    legalModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeLegalModal() {
    legalModal.classList.add('hidden');
    document.body.style.overflow = '';
  }
  document.getElementById('openLegalBtn').addEventListener('click', openLegalModal);
  document.getElementById('closeLegalBtn').addEventListener('click', closeLegalModal);
  legalModal.addEventListener('click', (e) => { if (e.target === legalModal) closeLegalModal(); });

  document.getElementById('closeDetailBtn').addEventListener('click', closeMobileDetailSheet);
  detailModal.addEventListener('click', (e) => { if (e.target === detailModal) closeMobileDetailSheet(); });

  // Keyboard shortcuts: ⌘K focus search, ↑/↓ navigate list on desktop, Esc close/go home
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      closeLightbox();
      closeMobileDetailSheet();
      closeEditorModal();
      closeContributeModal();
      closeManageModal();
      closeLegalModal();
      searchInput.focus();
      searchInput.select();
      return;
    }

    if (e.key === 'Escape') {
      if (!lightboxModal.classList.contains('hidden')) closeLightbox();
      else if (!contributeModal.classList.contains('hidden')) closeContributeModal();
      else if (!editorModal.classList.contains('hidden')) closeEditorModal();
      else if (!detailModal.classList.contains('hidden')) closeMobileDetailSheet();
      else if (!manageModal.classList.contains('hidden')) closeManageModal();
      else if (!legalModal.classList.contains('hidden')) closeLegalModal();
      else if (state.view === 'workspace') goHome();
      return;
    }

    if (
      state.view === 'workspace' &&
      isDesktop() &&
      lightboxModal.classList.contains('hidden') &&
      contributeModal.classList.contains('hidden') &&
      editorModal.classList.contains('hidden') &&
      manageModal.classList.contains('hidden') &&
      legalModal.classList.contains('hidden') &&
      (e.key === 'ArrowDown' || e.key === 'ArrowUp')
    ) {
      const list = getFilteredRoutes();
      if (!list.length) return;
      e.preventDefault();
      const idx = list.findIndex((r) => r.id === state.selectedRouteId);
      const nextIdx = e.key === 'ArrowDown'
        ? (idx + 1) % list.length
        : (idx - 1 + list.length) % list.length;
      const next = list[nextIdx];
      state.selectedRouteId = next.id;
      renderWorkspaceSelectionOnly(next);
      const el = listPane.querySelector(`[data-id="${CSS.escape(next.id)}"]`);
      if (el) el.scrollIntoView({ block: 'nearest' });
    }
  });

  // Re-sync layout on viewport resize across breakpoints
  window.matchMedia('(min-width: 900px)').addEventListener('change', () => {
    if (state.view === 'workspace') render();
  });
  window.matchMedia('(max-width: 767px)').addEventListener('change', syncLicenseBannerPlacement);

  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => reg.update().catch(() => {}))
        .catch(() => {});
    });
  }

  // =========================================================================
  // Full-Screen Welcome, Access & License Purchase Gate (v34)
  // =========================================================================
  (function initWelcomeGate() {
    const screen = document.getElementById('aulyaWelcomeScreen');
    if (!screen) return;
    const tabLogin = document.getElementById('wTabLogin');
    const tabBuy = document.getElementById('wTabBuy');
    const paneLogin = document.getElementById('wPaneLogin');
    const paneBuy = document.getElementById('wPaneBuy');
    const jumpToBuyBtn = document.getElementById('wJumpToBuyBtn');

    const emailForm = document.getElementById('wEmailForm');
    const emailInput = document.getElementById('wEmailInput');
    const passWrap = document.getElementById('wPassWrap');
    const passInput = document.getElementById('wPassInput');
    const codeWrap = document.getElementById('wCodeWrap');
    const codeInput = document.getElementById('wCodeInput');
    const togglePassBtn = document.getElementById('wTogglePassBtn');
    const toggleCodeBtn = document.getElementById('wToggleCodeBtn');
    const submitLoginBtn = document.getElementById('wSubmitLoginBtn');
    const googleDirectBtn = document.getElementById('wGoogleDirectBtn');
    const authStatus = document.getElementById('wAuthStatus');

    const planCards = Array.from(screen.querySelectorAll('.w-plan-card'));
    const buyForm = document.getElementById('wBuyForm');
    const buyEmailInput = document.getElementById('wBuyEmail');
    const buySubmitBtn = document.getElementById('wBuySubmitBtn');
    const buySuccess = document.getElementById('wBuySuccess');

    function setWelcomeStatus(msg, type) {
      if (!authStatus) return;
      if (!msg) {
        authStatus.textContent = '';
        authStatus.className = 'w-status hidden';
        return;
      }
      authStatus.textContent = msg;
      authStatus.className = 'w-status ' + (type === 'error' ? 'is-error' : 'is-info');
    }

    function switchWelcomeTab(tab) {
      const isBuy = tab === 'buy';
      if (tabLogin) {
        tabLogin.classList.toggle('is-active', !isBuy);
        tabLogin.setAttribute('aria-selected', String(!isBuy));
      }
      if (tabBuy) {
        tabBuy.classList.toggle('is-active', isBuy);
        tabBuy.setAttribute('aria-selected', String(isBuy));
      }
      if (paneLogin) paneLogin.classList.toggle('hidden', isBuy);
      if (paneBuy) paneBuy.classList.toggle('hidden', !isBuy);
      setWelcomeStatus('', '');
      if (isBuy && buyEmailInput && !buyEmailInput.value && emailInput && emailInput.value.trim()) {
        buyEmailInput.value = emailInput.value.trim();
      }
    }

    if (tabLogin) tabLogin.addEventListener('click', () => switchWelcomeTab('login'));
    if (tabBuy) tabBuy.addEventListener('click', () => switchWelcomeTab('buy'));
    if (jumpToBuyBtn) jumpToBuyBtn.addEventListener('click', () => switchWelcomeTab('buy'));

    if (togglePassBtn && passWrap) {
      togglePassBtn.addEventListener('click', () => {
        const willShow = passWrap.classList.contains('hidden');
        passWrap.classList.toggle('hidden', !willShow);
        togglePassBtn.textContent = willShow ? 'Usar acceso rápido con Google' : 'Entrar con contraseña';
        if (willShow && passInput) passInput.focus();
      });
    }

    if (toggleCodeBtn && codeWrap) {
      toggleCodeBtn.addEventListener('click', () => {
        const willShow = codeWrap.classList.contains('hidden');
        codeWrap.classList.toggle('hidden', !willShow);
        toggleCodeBtn.textContent = willShow ? 'Ocultar código' : 'Tengo un código de licencia';
        if (willShow && codeInput) codeInput.focus();
      });
    }

    async function runLogin(mode) {
      if (!window.AulyaLicense) return;
      const email = (emailInput ? emailInput.value : '').trim();
      const code = (codeInput ? codeInput.value : '').trim().toUpperCase();
      const usingPass = mode === 'form' && passWrap && !passWrap.classList.contains('hidden') && passInput && passInput.value;

      if (submitLoginBtn) submitLoginBtn.disabled = true;
      if (googleDirectBtn) googleDirectBtn.disabled = true;
      try {
        if (usingPass) {
          await window.AulyaLicense.signInWithEmail(email, passInput.value, {
            code,
            onStatus: (m, t) => setWelcomeStatus(m, t)
          });
        } else {
          await window.AulyaLicense.signInWithGoogle({
            loginHint: email,
            code,
            onStatus: (m, t) => setWelcomeStatus(m, t)
          });
        }
        render();
      } catch (err) {
        setWelcomeStatus(err && err.message ? err.message : 'No se pudo iniciar sesión. Inténtalo de nuevo.', 'error');
      } finally {
        if (submitLoginBtn) submitLoginBtn.disabled = false;
        if (googleDirectBtn) googleDirectBtn.disabled = false;
      }
    }

    if (emailForm) {
      emailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        runLogin('form');
      });
    }

    if (googleDirectBtn) {
      googleDirectBtn.addEventListener('click', () => runLogin('google'));
    }

    // Plan selection cards
    planCards.forEach((card) => {
      card.addEventListener('click', () => {
        planCards.forEach((c) => c.classList.remove('is-selected'));
        card.classList.add('is-selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });

    const buyStripeBtn = document.getElementById('wBuyStripeBtn');
    const buyStripeStatus = document.getElementById('wBuyStripeStatus');
    function setBuyStripeStatus(msg, type) {
      if (!buyStripeStatus) return;
      if (!msg) {
        buyStripeStatus.textContent = '';
        buyStripeStatus.className = 'w-status hidden';
        return;
      }
      buyStripeStatus.textContent = msg;
      buyStripeStatus.className = 'w-status ' + (type === 'error' ? 'is-error' : 'is-info');
    }

    if (buyStripeBtn) {
      buyStripeBtn.addEventListener('click', async () => {
        setBuyStripeStatus('', '');
        const emailEl = document.getElementById('wBuyEmail');
        const schoolEl = document.getElementById('wBuySchool');
        const nameEl = document.getElementById('wBuyName');
        const emailVal = (emailEl ? emailEl.value : '').trim();
        if (!emailVal || !emailVal.includes('@')) {
          setBuyStripeStatus('Introduce primero tu correo @g.educaand.es para enviarte el código al instante tras el pago.', 'error');
          if (emailEl) emailEl.focus();
          return;
        }
        if (!window.AulyaLicense || typeof window.AulyaLicense.startStripeCheckout !== 'function') return;
        const checked = screen.querySelector('input[name="wPlan"]:checked');
        const planCode = checked ? checked.value : 'individual_anual';
        buyStripeBtn.disabled = true;
        setBuyStripeStatus('Conectando con pasarela segura Stripe…', 'info');
        try {
          const res = await window.AulyaLicense.startStripeCheckout({
            planCode,
            email: emailVal,
            schoolName: schoolEl ? schoolEl.value : '',
            name: nameEl ? nameEl.value : ''
          });
          if (res.ok && res.url) {
            window.location.href = res.url;
            return;
          }
          setBuyStripeStatus('El pago instantáneo con tarjeta se está activando. Pulsa «Solicitar factura / transferencia» debajo y te enviaremos el código hoy mismo.', 'error');
        } finally {
          buyStripeBtn.disabled = false;
        }
      });
    }

    // Handle return from Stripe Checkout (?pago=ok or ?pago=cancelado)
    try {
      const qs = new URLSearchParams(window.location.search);
      const pago = qs.get('pago');
      if (pago === 'ok') {
        switchWelcomeTab('login');
        if (codeWrap) codeWrap.classList.remove('hidden');
        if (toggleCodeBtn) toggleCodeBtn.textContent = 'Ocultar código';
        setWelcomeStatus('✓ ¡Pago completado con éxito! Revisa tu correo: te hemos enviado tu código de licencia oficial. Pégalo arriba y entra con tu cuenta @g.educaand.es.', 'info');
        if (codeInput) codeInput.focus();
        qs.delete('pago');
        const cleanUrl = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
      } else if (pago === 'cancelado') {
        switchWelcomeTab('buy');
        setBuyStripeStatus('Pago cancelado. Puedes reintentarlo o solicitar tu licencia por factura/transferencia.', 'info');
        qs.delete('pago');
        const cleanUrl = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
      }
    } catch {}

    if (buyForm) {
      buyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setBuyStripeStatus('', '');
        if (!window.AulyaLicense || typeof window.AulyaLicense.submitLicenseRequest !== 'function') return;
        const checked = screen.querySelector('input[name="wPlan"]:checked');
        const planCode = checked ? checked.value : 'individual_anual';
        if (buySubmitBtn) buySubmitBtn.disabled = true;
        try {
          const res = await window.AulyaLicense.submitLicenseRequest({
            planCode,
            name: document.getElementById('wBuyName').value,
            email: document.getElementById('wBuyEmail').value,
            schoolName: document.getElementById('wBuySchool').value,
            city: document.getElementById('wBuyCity').value,
            role: document.getElementById('wBuyRole').value,
            phone: document.getElementById('wBuyPhone').value
          });
          buyForm.classList.add('hidden');
          if (buySuccess) {
            if (res.ok) {
              buySuccess.innerHTML = `
                <strong>✓ ¡Solicitud registrada correctamente!</strong>
                <span>Hemos recibido tu pedido para <b>${escapeHTML(res.payload.schoolName)}</b>. Te enviaremos el enlace de activación y tu código de licencia a <b>${escapeHTML(res.payload.email)}</b>.</span>
                <button type="button" id="wSuccessHaveCodeBtn" class="w-buy-banner-btn" style="align-self:flex-start;">Ya tengo un código →</button>
              `;
            } else {
              buySuccess.innerHTML = `
                <strong>Tu solicitud de licencia está lista</strong>
                <span>Envíala en un clic desde tu correo para recibir tu código de acceso cuanto antes en <b>${escapeHTML(res.payload.email)}</b>.</span>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  <a href="${res.mailtoHref}" class="w-buy-banner-btn" style="text-decoration:none;display:inline-flex;align-items:center;">Enviar por correo (${escapeHTML(res.supportEmail)})</a>
                  <button type="button" id="wSuccessHaveCodeBtn" class="w-text-link">Ya tengo código</button>
                </div>
              `;
            }
            buySuccess.classList.remove('hidden');
            const backBtn = document.getElementById('wSuccessHaveCodeBtn');
            if (backBtn) {
              backBtn.addEventListener('click', () => {
                buySuccess.classList.add('hidden');
                buyForm.classList.remove('hidden');
                switchWelcomeTab('login');
                if (codeWrap) codeWrap.classList.remove('hidden');
                if (codeInput) codeInput.focus();
              });
            }
          }
        } finally {
          if (buySubmitBtn) buySubmitBtn.disabled = false;
        }
      });
    }
  })();

  // Deep Link ?ruta=<id> handler (supports both signed-in direct jump & Welcome preview banner)
  function captureIncomingRouteParam() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const rutaId = (qs.get('ruta') || '').trim();
      if (!rutaId) return;
      const found = getAllRoutes().find((r) => r.id === rutaId);
      if (found) {
        sessionStorage.setItem(SESSION_PENDING_ROUTE, found.id);
      }
    } catch {}
  }

  function syncSharedRouteBanner() {
    const banner = document.getElementById('wSharedRouteBanner');
    if (!banner) return;
    let pendingId = '';
    try { pendingId = sessionStorage.getItem(SESSION_PENDING_ROUTE) || ''; } catch {}
    const route = pendingId ? getAllRoutes().find((r) => r.id === pendingId) : null;
    if (!route) {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }
    banner.innerHTML = `
      <span class="w-shared-icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      </span>
      <span class="w-shared-copy">
        <strong>Te han compartido la ruta: ${escapeHTML(route.title)}</strong>
        <span>Entra con tu @g.educaand.es para abrirla al instante (5 búsquedas gratis).</span>
      </span>
    `;
    banner.classList.remove('hidden');
  }

  function tryConsumePendingRoute() {
    let pendingId = '';
    try { pendingId = sessionStorage.getItem(SESSION_PENDING_ROUTE) || ''; } catch {}
    if (!pendingId) return;
    if (getLicenseMode() === 'anonymous') {
      syncSharedRouteBanner();
      return;
    }
    const route = getAllRoutes().find((r) => r.id === pendingId);
    try { sessionStorage.removeItem(SESSION_PENDING_ROUTE); } catch {}
    syncSharedRouteBanner();
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.has('ruta')) {
        qs.delete('ruta');
        const cleanUrl = window.location.pathname + (qs.toString() ? '?' + qs.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
      }
    } catch {}
    if (route) {
      selectAndShowRoute(route.id, !isDesktop());
    }
  }

  syncThemeIcons();
  populateCategorySelect();
  captureIncomingRouteParam();
  syncSharedRouteBanner();
  if (window.AulyaLicense) {
    window.AulyaLicense.onChange(() => {
      render();
      tryConsumePendingRoute();
    });
  }
  renderQuickChips();
  renderRecentSearches();
  syncInstallTipBanner();
  render();
  tryConsumePendingRoute();
})();
