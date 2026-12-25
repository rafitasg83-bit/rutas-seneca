/* ==========================================================================
   Aulya Suite · Unified Firebase Auth (@g.educaand.es) + 5-Search Trial Gate
   + Integrated License Request Screen
   © 2026 Rafael Sánchez Guzmán. Todos los derechos reservados.
   ========================================================================== */
(function () {
  const cfg = window.AULYA_LICENSE_CONFIG || {};
  const APP_ID = cfg.appId || 'seneca';
  const STORAGE_KEY = `aulya_license_state_${APP_ID}_v2`;
  const LEGACY_STORAGE_KEY = `aulya_license_state_${APP_ID}_v1`;
  const PENDING_CODE_KEY = `aulya_pending_code_${APP_ID}_v1`;
  const MAX_TRIAL_SEARCHES = Number(cfg.maxTrialSearches || 5);
  const ALLOWED_DOMAINS = Array.isArray(cfg.allowedTrialDomains) && cfg.allowedTrialDomains.length
    ? cfg.allowedTrialDomains.map((d) => String(d).toLowerCase())
    : ['g.educaand.es'];
  const SUPER_LICENSE_EMAILS = Array.isArray(cfg.superLicenseEmails)
    ? cfg.superLicenseEmails.map((e) => String(e || '').trim().toLowerCase()).filter(Boolean)
    : [];

  let firebaseAuth = null;
  let firebaseLoadedPromise = null;
  const listeners = new Set();

  function isEducaandEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    const parts = clean.split('@');
    return parts.length === 2 && ALLOWED_DOMAINS.includes(parts[1]);
  }

  function isSuperLicenseEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    return Boolean(clean && SUPER_LICENSE_EMAILS.includes(clean));
  }

  function loadStoredLicense() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          const legacyParsed = JSON.parse(legacyRaw);
          if (legacyParsed && legacyParsed.allowed === true) {
            legacyParsed.mode = 'licensed';
            raw = JSON.stringify(legacyParsed);
            localStorage.setItem(STORAGE_KEY, raw);
          }
          localStorage.removeItem(LEGACY_STORAGE_KEY);
        }
      }
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.expiresAt && Date.now() > new Date(parsed.expiresAt).getTime()) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
      }
      if (parsed && !parsed.mode) {
        parsed.mode = parsed.allowed === true ? 'licensed' : 'anonymous';
      }
      if (parsed && !Array.isArray(parsed.unlockedRouteIds)) {
        parsed.unlockedRouteIds = [];
      }
      return parsed;
    } catch {
      return null;
    }
  }

  let licenseState = loadStoredLicense();

  function saveLicense(data) {
    licenseState = data;
    try {
      if (data) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      else {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(LEGACY_STORAGE_KEY);
      }
    } catch {}
    notifyListeners();
  }

  function isFirebaseConfigured() {
    const fc = cfg.firebaseConfig || {};
    return Boolean(fc.apiKey && fc.authDomain && fc.projectId);
  }

  function isBackendConfigured() {
    return Boolean(cfg.backendUrl);
  }

  function getAccessMode() {
    if (cfg.demoModeEnabled === false) return 'licensed';
    if (!licenseState) return 'anonymous';
    if (licenseState.mode === 'licensed' || (licenseState.allowed === true && licenseState.mode !== 'trial' && licenseState.mode !== 'trial_exhausted')) {
      return 'licensed';
    }
    if (licenseState.mode === 'trial') {
      const rem = Number(licenseState.remainingSearches);
      return rem > 0 ? 'trial' : 'trial_exhausted';
    }
    if (licenseState.mode === 'trial_exhausted') return 'trial_exhausted';
    return 'anonymous';
  }

  function isUnlocked() {
    return getAccessMode() === 'licensed';
  }

  function getTrialInfo() {
    const max = Number((licenseState && licenseState.maxSearches) || MAX_TRIAL_SEARCHES);
    const unlockedRouteIds = Array.isArray(licenseState && licenseState.unlockedRouteIds)
      ? licenseState.unlockedRouteIds
      : [];
    const remaining = licenseState && typeof licenseState.remainingSearches === 'number'
      ? Math.max(0, licenseState.remainingSearches)
      : (getAccessMode() === 'trial_exhausted' ? 0 : max);
    const used = Math.max(0, max - remaining);
    return {
      mode: getAccessMode(),
      email: (licenseState && licenseState.email) || '',
      displayName: (licenseState && licenseState.displayName) || '',
      remaining,
      used,
      max,
      unlockedRouteIds
    };
  }

  function isRouteAccessible(routeId) {
    if (isUnlocked()) return true;
    if (!routeId || !licenseState) return false;
    const ids = Array.isArray(licenseState.unlockedRouteIds) ? licenseState.unlockedRouteIds : [];
    return ids.includes(routeId);
  }

  function notifyListeners() {
    renderDemoBanner();
    listeners.forEach((fn) => {
      try { fn(getStatus()); } catch {}
    });
  }

  function getStatus() {
    const lic = licenseState || {};
    return {
      unlocked: isUnlocked(),
      mode: getAccessMode(),
      trial: getTrialInfo(),
      configured: isFirebaseConfigured() && isBackendConfigured(),
      email: lic.email || '',
      displayName: lic.displayName || '',
      schoolName: lic.schoolName || '',
      plan: lic.plan || '',
      license: licenseState
    };
  }

  function ensureFirebase() {
    if (firebaseAuth) return Promise.resolve(firebaseAuth);
    if (!isFirebaseConfigured()) {
      return Promise.reject(new Error('Falta configurar firebaseConfig en aulya-license-config.js.'));
    }
    if (firebaseLoadedPromise) return firebaseLoadedPromise;

    const loadScript = (src) => new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = () => reject(new Error('No se pudo cargar Firebase Auth. Comprueba tu conexión a internet.'));
      document.head.appendChild(s);
    });

    firebaseLoadedPromise = loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js')
      .then(() => loadScript('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js'))
      .then(() => {
        const fb = window.firebase;
        const app = fb.apps.length ? fb.app() : fb.initializeApp(cfg.firebaseConfig);
        firebaseAuth = app.auth();
        return firebaseAuth;
      });
    return firebaseLoadedPromise;
  }

  async function waitForCurrentUser(timeoutMs = 2500) {
    const auth = await ensureFirebase();
    if (auth.currentUser) return auth.currentUser;
    return new Promise((resolve) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          try { unsub(); } catch {}
          resolve(auth.currentUser || null);
        }
      }, timeoutMs);
      const unsub = auth.onAuthStateChanged((u) => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          try { unsub(); } catch {}
          resolve(u || null);
        }
      });
    });
  }

  async function verifyWithCloudRun(idToken, schoolCode, userEmail) {
    if (!isBackendConfigured()) {
      throw new Error(`Sesión iniciada (${userEmail || 'usuario'}), pero falta configurar backendUrl en aulya-license-config.js.`);
    }
    const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
    const endpoint = cfg.verifyEndpoint || '/api/suite/verify-access';
    const cleanCode = (schoolCode || '').trim().toUpperCase();
    let res;
    try {
      res = await fetch(`${base}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify({
          app: APP_ID,
          code: cleanCode || undefined,
          trialMode: cfg.trialMode || 'searches'
        })
      });
    } catch {
      throw new Error(`Sesión verificada (${userEmail || 'cuenta'}), pero no se pudo conectar con ${base}${endpoint}.`);
    }
    if (res.status === 404) {
      throw new Error(`No se encontró la ruta ${endpoint} en el servidor de Aulya.`);
    }
    const data = await res.json().catch(() => ({}));

    // Handle trial_exhausted explicitly (even if status is 200 or 403)
    if (data && data.mode === 'trial_exhausted') {
      return {
        allowed: false,
        mode: 'trial_exhausted',
        remainingSearches: 0,
        maxSearches: Number(data.maxSearches || MAX_TRIAL_SEARCHES),
        unlockedRouteIds: Array.isArray(data.unlockedRouteIds) ? data.unlockedRouteIds : [],
        message: data.message || `Ya has consumido tus ${MAX_TRIAL_SEARCHES} búsquedas gratuitas con esta cuenta @g.educaand.es.`
      };
    }

    if (!res.ok || !data.allowed) {
      const msg = data.message || (
        !isEducaandEmail(userEmail) && !cleanCode
          ? 'La prueba gratuita de 5 búsquedas es exclusiva para cuentas corporativas @g.educaand.es. Inicia sesión con tu cuenta docente o introduce un código de licencia.'
          : 'Tu cuenta aún no tiene licencia activa para Séneca Clic. Introduce el código de tu centro o solicítalo desde la pestaña «Solicitar licencia».'
      );
      throw new Error(msg);
    }
    return data;
  }

  async function consumeSearch(routeId) {
    if (!routeId) return { allowed: false, message: 'Ruta no válida.' };
    if (isUnlocked()) return { allowed: true, mode: 'licensed' };
    if (isRouteAccessible(routeId)) {
      return { allowed: true, mode: getAccessMode(), alreadyUnlocked: true };
    }

    const mode = getAccessMode();
    if (mode === 'anonymous') {
      openAuthModal('Inicia sesión con tu cuenta @g.educaand.es para activar tus 5 búsquedas gratuitas.');
      return { allowed: false, mode: 'anonymous' };
    }
    if (mode === 'trial_exhausted') {
      openRequestModal(`Has completado tus ${MAX_TRIAL_SEARCHES} búsquedas gratuitas con ${licenseState.email || 'tu cuenta'}. Solicita un código de licencia o introduce el tuyo para acceso ilimitado.`);
      return { allowed: false, mode: 'trial_exhausted' };
    }

    const user = await waitForCurrentUser(3000);
    if (!user) {
      openAuthModal('Tu sesión ha caducado. Vuelve a iniciar sesión con tu cuenta @g.educaand.es.');
      return { allowed: false, mode: 'anonymous' };
    }

    const idToken = await user.getIdToken(true);
    const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
    const endpoint = cfg.consumeSearchEndpoint || '/api/suite/seneca-consume-search';

    let res;
    try {
      res = await fetch(`${base}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`
        },
        body: JSON.stringify({
          app: APP_ID,
          routeId: String(routeId)
        })
      });
    } catch {
      throw new Error('No se pudo conectar con el servidor de Aulya para validar tu búsqueda gratuita. Comprueba tu conexión.');
    }

    const data = await res.json().catch(() => ({}));

    if (res.status === 404) {
      throw new Error('El servidor de Aulya todavía está actualizando el contador de 5 búsquedas (falta el endpoint /api/suite/seneca-consume-search en app.aulya.es).');
    }

    if (data && data.mode === 'licensed' && data.allowed) {
      saveLicense({
        allowed: true,
        mode: 'licensed',
        email: user.email || licenseState.email || '',
        displayName: user.displayName || licenseState.displayName || '',
        schoolName: data.schoolName || 'Centro autorizado',
        plan: data.plan || 'licencia',
        expiresAt: data.expiresAt || null,
        unlockedRouteIds: [],
        verifiedAt: new Date().toISOString()
      });
      return { allowed: true, mode: 'licensed' };
    }

    if (!res.ok || !data.allowed) {
      const exhausted = data.mode === 'trial_exhausted' || res.status === 403;
      if (exhausted) {
        saveLicense({
          ...licenseState,
          allowed: false,
          mode: 'trial_exhausted',
          remainingSearches: 0,
          maxSearches: Number(data.maxSearches || MAX_TRIAL_SEARCHES),
          unlockedRouteIds: Array.isArray(data.unlockedRouteIds) ? data.unlockedRouteIds : (licenseState.unlockedRouteIds || []),
          verifiedAt: new Date().toISOString()
        });
        openRequestModal(data.message || `Has agotado tus ${MAX_TRIAL_SEARCHES} búsquedas gratuitas con ${user.email}. Solicita tu código de licencia para seguir usando las 357 rutas sin límites.`);
        return { allowed: false, mode: 'trial_exhausted' };
      }
      throw new Error(data.message || 'No se pudo validar tu consulta gratuita.');
    }

    const remaining = typeof data.remainingSearches === 'number'
      ? Math.max(0, data.remainingSearches)
      : Math.max(0, (licenseState.remainingSearches || 1) - 1);
    const unlockedIds = Array.isArray(data.unlockedRouteIds)
      ? data.unlockedRouteIds
      : Array.from(new Set([...(licenseState.unlockedRouteIds || []), routeId]));

    saveLicense({
      ...licenseState,
      allowed: remaining > 0,
      mode: remaining > 0 ? 'trial' : 'trial_exhausted',
      email: user.email || licenseState.email || '',
      displayName: user.displayName || licenseState.displayName || '',
      remainingSearches: remaining,
      maxSearches: Number(data.maxSearches || MAX_TRIAL_SEARCHES),
      unlockedRouteIds: unlockedIds,
      verifiedAt: new Date().toISOString()
    });

    return {
      allowed: true,
      mode: remaining > 0 ? 'trial' : 'trial_exhausted',
      remainingSearches: remaining,
      alreadyUnlocked: Boolean(data.alreadyUnlocked)
    };
  }

  let modalEl = null;
  function ensureModal() {
    if (modalEl) return modalEl;
    const wrap = document.createElement('div');
    wrap.id = 'aulyaAuthModal';
    wrap.className = 'aulya-auth-backdrop';
    wrap.hidden = true;
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'aulyaAuthTitle');

    const reqUrl = cfg.requestLicenseUrl || 'https://aulya.es/#contacto';
    const supportEmail = cfg.contributeEmail || 'info@aulya.es';

    wrap.innerHTML = `
      <div class="aulya-auth-sheet">
        <div class="aulya-auth-head">
          <div class="aulya-auth-head-icon">
            <img src="${cfg.iconUrl || './icons/icon-192.png'}" alt="" width="40" height="40" />
          </div>
          <div>
            <h2 id="aulyaAuthTitle" class="aulya-auth-head-title">${cfg.demoModalHeadline || 'Acceso Ecosistema Aulya'}</h2>
            <span class="aulya-auth-head-sub">${cfg.appName || 'Aulya Suite'} · @g.educaand.es y licencias</span>
          </div>
          <button type="button" id="aulyaAuthCloseBtn" class="aulya-auth-close" aria-label="Cerrar ventana">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="aulya-auth-body">
          <div class="aulya-auth-tabs" role="tablist">
            <button type="button" role="tab" id="aulyaTabAccess" class="aulya-auth-tab is-active" aria-selected="true">Acceder / Código</button>
            <button type="button" role="tab" id="aulyaTabRequest" class="aulya-auth-tab" aria-selected="false">Solicitar licencia</button>
          </div>

          <p id="aulyaAuthReason" class="aulya-auth-reason" hidden></p>
          <p id="aulyaAuthStatus" class="aulya-auth-status" role="alert"></p>

          <!-- PANE 1: ACCESS / REDEEM CODE -->
          <div id="aulyaPaneAccess" class="aulya-auth-pane">
            <div id="aulyaConnectedUserBox" class="aulya-user-pill" hidden>
              <div>
                <strong id="aulyaConnectedEmail"></strong>
                <span id="aulyaConnectedMeta"></span>
              </div>
              <button type="button" id="aulyaSwitchAccountBtn" class="aulya-user-pill-switch">Cambiar cuenta</button>
            </div>

            <p id="aulyaAccessIntro" class="aulya-auth-intro">${cfg.demoModalSubtitle || 'Inicia sesión con tu cuenta @g.educaand.es.'}</p>

            <div class="aulya-auth-field">
              <label for="aulyaSchoolCodeInput">Código de licencia <span style="font-weight:400;opacity:0.75;">(opcional para probar 5 búsquedas)</span></label>
              <input id="aulyaSchoolCodeInput" type="text" class="aulya-auth-input" autocomplete="off" placeholder="Ej. AULYA-2026-XXXX" style="text-transform:uppercase;" />
            </div>

            <button type="button" id="aulyaActivateCodeBtn" class="aulya-email-submit" hidden>Activar código de licencia</button>

            <button type="button" id="aulyaGoogleSignInBtn" class="aulya-google-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"/>
                <path fill="#FBBC05" d="M5.29 14.29A7.18 7.18 0 0 1 4.91 12c0-.8.14-1.57.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1z"/>
                <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76z"/>
              </svg>
              <span>Continuar con Google (@g.educaand.es)</span>
            </button>

            <details class="aulya-auth-details">
              <summary>¿Accedes con correo y contraseña registrados en Aulya? ▾</summary>
              <form id="aulyaEmailForm" style="display:flex;flex-direction:column;gap:9px;margin-top:10px;">
                <div class="aulya-auth-field">
                  <label for="aulyaEmailInput">Correo electrónico</label>
                  <input id="aulyaEmailInput" type="email" class="aulya-auth-input" autocomplete="email" required placeholder="nombre@g.educaand.es" />
                </div>
                <div class="aulya-auth-field">
                  <label for="aulyaPassInput">Contraseña</label>
                  <input id="aulyaPassInput" type="password" class="aulya-auth-input" autocomplete="current-password" required placeholder="••••••••" />
                </div>
                <button type="submit" id="aulyaEmailSubmitBtn" class="aulya-email-submit">Iniciar sesión y verificar</button>
              </form>
            </details>

            <div class="aulya-auth-footer">
              ¿Necesitas un código para tu centro o tu cuenta?
              <button type="button" id="aulyaGoRequestLink" style="background:none;border:none;padding:0;color:#0072e5;font-weight:700;cursor:pointer;font-family:inherit;font-size:inherit;">Solicitar código de licencia →</button>
            </div>
          </div>

          <!-- PANE 2: INTEGRATED TRIAL / WAITLIST REQUEST FORM -->
          <div id="aulyaPaneRequest" class="aulya-auth-pane" hidden>
            <p class="aulya-auth-intro"><strong>Séneca Clic</strong> está en fase de pruebas y aún no está a la venta. Solicita un código de prueba o apúntate a la lista de espera con tu correo <strong>@g.educaand.es</strong>.</p>

            <form id="aulyaLicenseReqForm" style="display:flex;flex-direction:column;gap:9px;">
              <div class="aulya-auth-field">
                <label>Modalidad de solicitud *</label>
                <div class="aulya-plan-cards">
                  <label class="aulya-plan-card">
                    <input type="radio" name="aulyaReqPlan" value="individual_4_99" checked />
                    <span class="aulya-plan-badge">Fase de prueba</span>
                    <span class="aulya-plan-name">Prueba Docente</span>
                    <span class="aulya-plan-price"><strong>Gratis</strong><span class="per"> · prueba</span></span>
                    <span class="aulya-plan-desc">1 cuenta @g.educaand.es · Prueba ampliada o lista de espera.</span>
                  </label>
                  <label class="aulya-plan-card">
                    <input type="radio" name="aulyaReqPlan" value="centro_29_00" />
                    <span class="aulya-plan-badge">Centro piloto</span>
                    <span class="aulya-plan-name">Centro Educativo</span>
                    <span class="aulya-plan-price"><strong>Lista</strong><span class="per"> de espera</span></span>
                    <span class="aulya-plan-desc">Evaluación para todo el claustro, dirección y secretaría.</span>
                  </label>
                </div>
              </div>

              <div class="aulya-req-grid">
                <div class="aulya-auth-field">
                  <label for="aulyaReqName">Nombre y apellidos *</label>
                  <input id="aulyaReqName" type="text" class="aulya-auth-input" required placeholder="Ej. María López Ruiz" />
                </div>
                <div class="aulya-auth-field">
                  <label for="aulyaReqEmail">Correo @g.educaand.es *</label>
                  <input id="aulyaReqEmail" type="email" class="aulya-auth-input" required placeholder="usuario@g.educaand.es" />
                </div>
              </div>

              <div class="aulya-req-grid">
                <div class="aulya-auth-field">
                  <label for="aulyaReqSchool">Centro educativo *</label>
                  <input id="aulyaReqSchool" type="text" class="aulya-auth-input" required placeholder="Ej. CEIP Andalucía" />
                </div>
                <div class="aulya-auth-field">
                  <label for="aulyaReqCity">Localidad / Provincia *</label>
                  <input id="aulyaReqCity" type="text" class="aulya-auth-input" required placeholder="Ej. Sevilla" />
                </div>
              </div>

              <div class="aulya-req-grid">
                <div class="aulya-auth-field">
                  <label for="aulyaReqRole">Perfil / Cargo *</label>
                  <select id="aulyaReqRole" class="aulya-auth-input">
                    <option value="Profesorado / Tutoría">Profesorado / Tutoría</option>
                    <option value="Equipo Directivo / Dirección">Equipo Directivo / Dirección</option>
                    <option value="Secretaría / Jefatura">Secretaría / Jefatura</option>
                    <option value="Orientación / PT-AL">Orientación / PT-AL</option>
                  </select>
                </div>
                <div class="aulya-auth-field">
                  <label for="aulyaReqPhone">Teléfono / WhatsApp (opcional)</label>
                  <input id="aulyaReqPhone" type="tel" class="aulya-auth-input" placeholder="Ej. 600 000 000" />
                </div>
              </div>

              <div class="aulya-auth-field">
                <label for="aulyaReqNotes">Comentarios (código de centro, dudas, etc.)</label>
                <textarea id="aulyaReqNotes" class="aulya-auth-textarea" placeholder="Opcional: cuéntanos si quieres probarla en tu centro o cualquier duda..."></textarea>
              </div>

              <button type="submit" id="aulyaReqSubmitBtn" class="aulya-email-submit">Enviar solicitud de prueba / lista de espera</button>
            </form>

            <div id="aulyaReqSuccessBox" class="aulya-req-success" hidden></div>

            <div class="aulya-auth-footer">
              También puedes escribir a <a href="mailto:${supportEmail}">${supportEmail}</a> o visitar <a href="${reqUrl}" target="_blank" rel="noopener noreferrer">aulya.es →</a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    modalEl = wrap;

    const statusEl = wrap.querySelector('#aulyaAuthStatus');
    const codeInput = wrap.querySelector('#aulyaSchoolCodeInput');
    const tabAccess = wrap.querySelector('#aulyaTabAccess');
    const tabRequest = wrap.querySelector('#aulyaTabRequest');
    const paneAccess = wrap.querySelector('#aulyaPaneAccess');
    const paneRequest = wrap.querySelector('#aulyaPaneRequest');
    const connectedBox = wrap.querySelector('#aulyaConnectedUserBox');
    const connectedEmail = wrap.querySelector('#aulyaConnectedEmail');
    const connectedMeta = wrap.querySelector('#aulyaConnectedMeta');
    const activateCodeBtn = wrap.querySelector('#aulyaActivateCodeBtn');
    const googleBtn = wrap.querySelector('#aulyaGoogleSignInBtn');
    const reqForm = wrap.querySelector('#aulyaLicenseReqForm');
    const reqSuccessBox = wrap.querySelector('#aulyaReqSuccessBox');

    const setStatus = (msg, type) => {
      statusEl.textContent = msg || '';
      statusEl.className = `aulya-auth-status${type ? ` is-${type}` : ''}`;
      if (msg) statusEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    wrap._setStatus = setStatus;

    const syncModalUserUI = () => {
      const mode = getAccessMode();
      const info = getTrialInfo();
      const hasSession = Boolean(info.email && (mode === 'trial' || mode === 'trial_exhausted' || mode === 'licensed'));
      connectedBox.hidden = !hasSession;
      activateCodeBtn.hidden = !hasSession;
      googleBtn.hidden = hasSession;

      if (hasSession) {
        connectedEmail.textContent = info.email;
        if (mode === 'licensed') {
          connectedMeta.textContent = 'Licencia activa';
        } else if (mode === 'trial') {
          connectedMeta.textContent = `Prueba gratuita · quedan ${info.remaining} de ${info.max} búsquedas`;
        } else {
          connectedMeta.textContent = `Prueba completada (0 de ${info.max} búsquedas restantes)`;
        }
        const reqEmailInput = wrap.querySelector('#aulyaReqEmail');
        const reqNameInput = wrap.querySelector('#aulyaReqName');
        if (reqEmailInput && !reqEmailInput.value) reqEmailInput.value = info.email;
        if (reqNameInput && !reqNameInput.value && info.displayName) reqNameInput.value = info.displayName;
      }
    };
    wrap._syncModalUserUI = syncModalUserUI;

    const switchTab = (tabName) => {
      const isReq = tabName === 'request';
      tabAccess.classList.toggle('is-active', !isReq);
      tabAccess.setAttribute('aria-selected', String(!isReq));
      tabRequest.classList.toggle('is-active', isReq);
      tabRequest.setAttribute('aria-selected', String(isReq));
      paneAccess.hidden = isReq;
      paneRequest.hidden = !isReq;
      setStatus('', '');
      syncModalUserUI();
    };
    wrap._switchTab = switchTab;

    tabAccess.addEventListener('click', () => switchTab('access'));
    tabRequest.addEventListener('click', () => switchTab('request'));
    wrap.querySelector('#aulyaGoRequestLink').addEventListener('click', () => switchTab('request'));

    const closeModal = () => {
      wrap.hidden = true;
      setStatus('', '');
    };

    wrap.querySelector('#aulyaAuthCloseBtn').addEventListener('click', closeModal);
    wrap.addEventListener('click', (e) => { if (e.target === wrap) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !wrap.hidden) closeModal();
    });

    wrap.querySelector('#aulyaSwitchAccountBtn').addEventListener('click', async () => {
      await signOut();
      syncModalUserUI();
      setStatus('Sesión cerrada. Ahora puedes iniciar sesión con otra cuenta @g.educaand.es.', 'info');
    });

    async function completeAuth(user, overrideCode) {
      if (!user) throw new Error('No se pudo completar el inicio de sesión.');
      const isPasswordProvider = (user.providerData || []).some((p) => p.providerId === 'password');
      if (isPasswordProvider && !user.emailVerified) {
        throw new Error('Debes verificar tu correo electrónico antes de acceder (revisa tu bandeja de entrada).');
      }

      const isSuperOwner = isSuperLicenseEmail(user.email);
      const code = (overrideCode !== undefined ? overrideCode : codeInput.value).trim().toUpperCase();
      if (!isEducaandEmail(user.email) && !isSuperOwner && !code) {
        try { if (firebaseAuth) await firebaseAuth.signOut(); } catch {}
        throw new Error('La prueba gratuita de 5 búsquedas requiere una cuenta corporativa @g.educaand.es. Inicia sesión con tu correo de EducaAnd o introduce un código de licencia.');
      }

      setStatus(`Conectado como ${user.email || 'usuario'}. Verificando acceso en Aulya...`, 'info');
      const idToken = await user.getIdToken(true);

      let verified = null;
      let backendError = null;
      try {
        verified = await verifyWithCloudRun(idToken, code, user.email);
      } catch (err) {
        backendError = err;
      }

      if (isSuperOwner && (!verified || verified.mode !== 'licensed' && !verified.allowed)) {
        saveLicense({
          allowed: true,
          mode: 'licensed',
          email: user.email || '',
          displayName: user.displayName || 'Rafael Sánchez Guzmán',
          schoolName: (verified && verified.schoolName) || 'Aulya · Propietario',
          plan: 'superlicencia',
          tabletToken: (verified && verified.tabletToken) || '',
          expiresAt: null,
          unlockedRouteIds: [],
          verifiedAt: new Date().toISOString()
        });
        syncModalUserUI();
        setStatus('¡Superlicencia Aulya verificada! Acceso total ilimitado.', 'info');
        setTimeout(closeModal, 650);
        return;
      }

      if (backendError) throw backendError;

      if (verified.mode === 'trial') {
        const remaining = typeof verified.remainingSearches === 'number'
          ? Math.max(0, verified.remainingSearches)
          : MAX_TRIAL_SEARCHES;
        saveLicense({
          allowed: remaining > 0,
          mode: remaining > 0 ? 'trial' : 'trial_exhausted',
          email: user.email || '',
          displayName: user.displayName || '',
          remainingSearches: remaining,
          maxSearches: Number(verified.maxSearches || MAX_TRIAL_SEARCHES),
          unlockedRouteIds: Array.isArray(verified.unlockedRouteIds) ? verified.unlockedRouteIds : [],
          verifiedAt: new Date().toISOString()
        });
        syncModalUserUI();
        setStatus(`¡Bienvenido/a! Tienes ${remaining} de ${Number(verified.maxSearches || MAX_TRIAL_SEARCHES)} búsquedas gratuitas activas.`, 'info');
        setTimeout(closeModal, 800);
        return;
      }

      if (verified.mode === 'trial_exhausted') {
        saveLicense({
          allowed: false,
          mode: 'trial_exhausted',
          email: user.email || '',
          displayName: user.displayName || '',
          remainingSearches: 0,
          maxSearches: Number(verified.maxSearches || MAX_TRIAL_SEARCHES),
          unlockedRouteIds: Array.isArray(verified.unlockedRouteIds) ? verified.unlockedRouteIds : [],
          verifiedAt: new Date().toISOString()
        });
        syncModalUserUI();
        switchTab('request');
        setStatus(verified.message || `Ya has consumido tus ${MAX_TRIAL_SEARCHES} búsquedas gratuitas con ${user.email}. Solicita tu código de licencia aquí debajo.`, 'error');
        return;
      }

      // Licensed full access
      saveLicense({
        allowed: true,
        mode: 'licensed',
        email: user.email || '',
        displayName: user.displayName || '',
        schoolName: verified.schoolName || (isSuperOwner ? 'Aulya · Propietario' : 'Centro autorizado'),
        plan: isSuperOwner ? 'superlicencia' : (verified.plan || 'licencia'),
        tabletToken: verified.tabletToken || '',
        expiresAt: verified.expiresAt || null,
        unlockedRouteIds: [],
        verifiedAt: new Date().toISOString()
      });
      syncModalUserUI();
      setStatus(`¡Acceso ilimitado concedido! ${verified.schoolName || (isSuperOwner ? 'Superlicencia Aulya' : 'Licencia activa')}.`, 'info');
      setTimeout(closeModal, 650);
    }
    wrap._completeAuth = completeAuth;

    activateCodeBtn.addEventListener('click', async () => {
      setStatus('', '');
      const code = (codeInput.value || '').trim().toUpperCase();
      if (!code) {
        setStatus('Introduce primero el código de licencia que te hemos enviado.', 'error');
        codeInput.focus();
        return;
      }
      try {
        const user = await waitForCurrentUser(3000);
        if (!user) {
          setStatus('Vuelve a pulsar «Continuar con Google (@g.educaand.es)» con el código escrito arriba.', 'info');
          googleBtn.hidden = false;
          return;
        }
        await completeAuth(user, code);
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Código no válido o ya utilizado.', 'error');
      }
    });

    googleBtn.addEventListener('click', async () => {
      setStatus('', '');
      if (!isFirebaseConfigured()) {
        setStatus('Falta configurar firebaseConfig en aulya-license-config.js.', 'error');
        return;
      }
      try {
        setStatus('Abriendo inicio de sesión de Google...', 'info');
        const auth = await ensureFirebase();
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        try {
          const result = await auth.signInWithPopup(provider);
          await completeAuth(result.user);
        } catch (popErr) {
          const code = popErr && popErr.code ? popErr.code : '';
          if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
            try { sessionStorage.setItem(PENDING_CODE_KEY, codeInput.value || ''); } catch {}
            setStatus('Redirigiendo a Google...', 'info');
            await auth.signInWithRedirect(provider);
            return;
          }
          if (code === 'auth/unauthorized-domain') {
            throw new Error(`El dominio ${window.location.hostname} aún no está autorizado en Firebase Console → Authentication → Configuración → Dominios autorizados.`);
          }
          if (code === 'auth/popup-closed-by-user') {
            setStatus('Ventana de Google cerrada antes de terminar.', 'error');
            return;
          }
          throw popErr;
        }
      } catch (err) {
        setStatus(err && err.message ? err.message : 'No se pudo iniciar sesión con Google.', 'error');
      }
    });

    wrap.querySelector('#aulyaEmailForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatus('', '');
      if (!isFirebaseConfigured()) {
        setStatus('Falta configurar firebaseConfig en aulya-license-config.js.', 'error');
        return;
      }
      const email = wrap.querySelector('#aulyaEmailInput').value.trim();
      const pass = wrap.querySelector('#aulyaPassInput').value;
      try {
        setStatus('Comprobando credenciales...', 'info');
        const auth = await ensureFirebase();
        const result = await auth.signInWithEmailAndPassword(email, pass);
        await completeAuth(result.user);
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Correo o contraseña incorrectos.', 'error');
      }
    });

    reqForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setStatus('', '');
      reqSuccessBox.hidden = true;

      const name = wrap.querySelector('#aulyaReqName').value.trim();
      const email = wrap.querySelector('#aulyaReqEmail').value.trim().toLowerCase();
      const schoolName = wrap.querySelector('#aulyaReqSchool').value.trim();
      const city = wrap.querySelector('#aulyaReqCity').value.trim();
      const role = wrap.querySelector('#aulyaReqRole').value;
      const phone = wrap.querySelector('#aulyaReqPhone').value.trim();
      const notes = wrap.querySelector('#aulyaReqNotes').value.trim();
      const selectedPlanEl = wrap.querySelector('input[name="aulyaReqPlan"]:checked');
      const planCode = selectedPlanEl ? selectedPlanEl.value : 'individual_4_99';
      const planLabel = planCode === 'centro_29_00'
        ? 'Centro Educativo (Prueba / Lista de espera)'
        : 'Docente Individual (Prueba / Lista de espera)';
      const apps = ['seneca'];

      const payload = {
        sourceApp: APP_ID,
        planCode,
        planLabel,
        name,
        email,
        schoolName,
        city,
        role,
        phone,
        apps,
        notes
      };

      const mailSubject = encodeURIComponent(`[Séneca Clic] Solicitud ${planLabel} · ${schoolName}`);
      const mailBody = encodeURIComponent(
        `Solicitud de licencia Séneca Clic\n` +
        `-------------------------------------\n` +
        `Modalidad: ${planLabel}\n` +
        `Nombre: ${name}\n` +
        `Correo: ${email}\n` +
        `Centro: ${schoolName} (${city})\n` +
        `Perfil: ${role}\n` +
        `Teléfono: ${phone || 'No indicado'}\n` +
        `Comentarios: ${notes || 'Ninguno'}\n`
      );
      const mailtoHref = `mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`;

      const submitBtn = wrap.querySelector('#aulyaReqSubmitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando solicitud...';

      try {
        const headers = { 'Content-Type': 'application/json' };
        try {
          const user = firebaseAuth ? firebaseAuth.currentUser : null;
          if (user) headers.Authorization = `Bearer ${await user.getIdToken()}`;
        } catch {}

        const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
        const endpoint = cfg.requestLicenseEndpoint || '/api/suite/request-license';
        const res = await fetch(`${base}${endpoint}`, {
          method: 'POST',
          headers,
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          reqForm.hidden = true;
          reqSuccessBox.innerHTML = `
            <strong>✓ ¡Solicitud recibida correctamente!</strong>
            <span>Hemos registrado tu petición para <b>${schoolName}</b>. Revisaremos los datos y te enviaremos tu código de licencia a <b>${email}</b>.</span>
            <button type="button" id="aulyaBackToCodeBtn" class="aulya-demo-btn-primary" style="height:34px;align-self:flex-start;margin-top:4px;">Ya tengo un código</button>
          `;
          reqSuccessBox.hidden = false;
          reqSuccessBox.querySelector('#aulyaBackToCodeBtn').addEventListener('click', () => {
            reqForm.hidden = false;
            reqSuccessBox.hidden = true;
            switchTab('access');
          });
          return;
        }
        throw new Error(`HTTP_${res.status}`);
      } catch {
        reqSuccessBox.innerHTML = `
          <strong>Tu solicitud está lista para enviar</strong>
          <span>Envíala con un clic desde tu correo para recibir tu código de licencia cuanto antes en <b>${email}</b>.</span>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;">
            <a href="${mailtoHref}" class="aulya-demo-btn-primary" style="text-decoration:none;height:34px;padding:0 14px;">Enviar por correo (${supportEmail})</a>
            <a href="${reqUrl}" target="_blank" rel="noopener noreferrer" class="aulya-user-pill-switch" style="text-decoration:none;display:inline-flex;align-items:center;">Abrir aulya.es →</a>
          </div>
        `;
        reqSuccessBox.hidden = false;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar solicitud de código';
      }
    });

    return wrap;
  }

  function openAuthModal(reasonText, initialTab) {
    const m = ensureModal();
    const reasonEl = m.querySelector('#aulyaAuthReason');
    if (reasonText) {
      reasonEl.textContent = reasonText;
      reasonEl.hidden = false;
    } else {
      reasonEl.hidden = true;
    }
    const reqForm = m.querySelector('#aulyaLicenseReqForm');
    const reqSuccessBox = m.querySelector('#aulyaReqSuccessBox');
    if (reqForm) reqForm.hidden = false;
    if (reqSuccessBox) reqSuccessBox.hidden = true;

    m._switchTab(initialTab === 'request' ? 'request' : 'access');
    m.hidden = false;
  }

  function openRequestModal(reasonText) {
    openAuthModal(reasonText || '', 'request');
  }

  async function signOut() {
    if (firebaseAuth) {
      try { await firebaseAuth.signOut(); } catch {}
    }
    saveLicense(null);
  }

  function buildTrialDotsHTML(remaining, max) {
    let html = '<span class="aulya-trial-dots" aria-hidden="true">';
    for (let i = 0; i < max; i += 1) {
      html += `<span class="aulya-trial-dot${i < remaining ? ' is-left' : ''}"></span>`;
    }
    html += '</span>';
    return html;
  }

  function renderDemoBanner() {
    const slot = document.getElementById('aulyaLicenseBannerSlot');
    if (!slot) return;
    if (cfg.demoModeEnabled === false) {
      slot.innerHTML = '';
      return;
    }

    const mode = getAccessMode();
    const info = getTrialInfo();

    if (mode === 'licensed') {
      const school = (licenseState && licenseState.schoolName) || 'Centro autorizado';
      const planLabel = (licenseState && licenseState.plan === 'superlicencia')
        ? 'Superlicencia'
        : ((licenseState && licenseState.plan === 'vitalicia') ? 'Licencia vitalicia' : 'Licencia activa');
      slot.innerHTML = `
        <div class="aulya-demo-bar is-unlocked">
          <div class="aulya-demo-left">
            <span class="aulya-demo-pill">✓ ${planLabel}</span>
            <span class="aulya-demo-text">${school}</span>
          </div>
        </div>
      `;
      return;
    }

    if (mode === 'trial') {
      slot.innerHTML = `
        <div class="aulya-demo-bar is-trial">
          <div class="aulya-demo-left">
            <span class="aulya-demo-pill">Prueba · ${info.remaining}/${info.max}</span>
            <span class="aulya-demo-text">Te quedan <strong>${info.remaining} de ${info.max} búsquedas gratis</strong> (${info.email})${buildTrialDotsHTML(info.remaining, info.max)}</span>
          </div>
          <div class="aulya-demo-actions">
            <button type="button" id="aulyaOpenAuthBannerBtn" class="aulya-demo-btn-primary">Tengo código</button>
            <button type="button" id="aulyaOpenReqBannerBtn" class="aulya-demo-btn-ghost">Solicitar licencia</button>
          </div>
        </div>
      `;
      slot.querySelector('#aulyaOpenAuthBannerBtn').addEventListener('click', () => openAuthModal('Introduce el código de licencia para activar el acceso ilimitado.'));
      slot.querySelector('#aulyaOpenReqBannerBtn').addEventListener('click', () => openRequestModal(''));
      return;
    }

    if (mode === 'trial_exhausted') {
      slot.innerHTML = `
        <div class="aulya-demo-bar is-exhausted">
          <div class="aulya-demo-left">
            <span class="aulya-demo-pill">0/${info.max} búsquedas</span>
            <span class="aulya-demo-text">Has agotado tus ${info.max} búsquedas gratuitas con <strong>${info.email}</strong>. Solicita tu código para acceso ilimitado.</span>
          </div>
          <div class="aulya-demo-actions">
            <button type="button" id="aulyaOpenReqBannerBtn" class="aulya-demo-btn-primary">Solicitar código</button>
            <button type="button" id="aulyaOpenAuthBannerBtn" class="aulya-demo-btn-ghost">Tengo código</button>
          </div>
        </div>
      `;
      slot.querySelector('#aulyaOpenReqBannerBtn').addEventListener('click', () => openRequestModal('Has completado tus 5 búsquedas gratuitas. Rellena tus datos y te enviaremos el código de licencia.'));
      slot.querySelector('#aulyaOpenAuthBannerBtn').addEventListener('click', () => openAuthModal('Introduce el código de licencia que te hemos enviado para desbloquear Séneca Clic.'));
      return;
    }

    // Anonymous mode
    const text = typeof cfg.getDemoBannerText === 'function'
      ? cfg.getDemoBannerText()
      : (cfg.demoBannerText || 'Inicia sesión con @g.educaand.es para disfrutar de 5 búsquedas gratuitas');

    slot.innerHTML = `
      <div class="aulya-demo-bar">
        <div class="aulya-demo-left">
          <span class="aulya-demo-pill">5 búsquedas gratis</span>
          <span class="aulya-demo-text">${text}</span>
        </div>
        <div class="aulya-demo-actions">
          <button type="button" id="aulyaOpenAuthBannerBtn" class="aulya-demo-btn-primary">Entrar con @g.educaand.es</button>
          <button type="button" id="aulyaOpenReqBannerBtn" class="aulya-demo-btn-ghost">Solicitar licencia</button>
        </div>
      </div>
    `;
    slot.querySelector('#aulyaOpenAuthBannerBtn').addEventListener('click', () => openAuthModal(''));
    slot.querySelector('#aulyaOpenReqBannerBtn').addEventListener('click', () => openRequestModal(''));
  }

  async function silentSyncTrialState() {
    if (!isFirebaseConfigured() || !isBackendConfigured()) return;
    const mode = getAccessMode();
    if (mode !== 'trial' && mode !== 'trial_exhausted') return;
    try {
      const user = await waitForCurrentUser(3000);
      if (!user) return;
      const idToken = await user.getIdToken();
      const verified = await verifyWithCloudRun(idToken, '', user.email);
      if (verified.mode === 'trial' || verified.mode === 'trial_exhausted') {
        const rem = typeof verified.remainingSearches === 'number' ? Math.max(0, verified.remainingSearches) : 0;
        saveLicense({
          ...licenseState,
          allowed: rem > 0,
          mode: rem > 0 ? 'trial' : 'trial_exhausted',
          email: user.email || licenseState.email || '',
          displayName: user.displayName || licenseState.displayName || '',
          remainingSearches: rem,
          maxSearches: Number(verified.maxSearches || MAX_TRIAL_SEARCHES),
          unlockedRouteIds: Array.isArray(verified.unlockedRouteIds) ? verified.unlockedRouteIds : (licenseState.unlockedRouteIds || []),
          verifiedAt: new Date().toISOString()
        });
      } else if (verified.allowed) {
        saveLicense({
          allowed: true,
          mode: 'licensed',
          email: user.email || '',
          displayName: user.displayName || '',
          schoolName: verified.schoolName || 'Centro autorizado',
          plan: verified.plan || 'licencia',
          tabletToken: verified.tabletToken || '',
          expiresAt: verified.expiresAt || null,
          unlockedRouteIds: [],
          verifiedAt: new Date().toISOString()
        });
      }
    } catch {}
  }

  async function silentVerifyTabletIfNeeded() {
    if (!isBackendConfigured() || !licenseState || !licenseState.tabletToken) return;
    try {
      const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
      const res = await fetch(`${base}/api/suite/verify-tablet`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ app: APP_ID, tabletToken: licenseState.tabletToken })
      });
      if (res.status === 401 || res.status === 403) {
        saveLicense(null);
      }
    } catch {}
  }

  async function bootFirebaseAndRedirect() {
    if (!isFirebaseConfigured()) return;
    try {
      const auth = await ensureFirebase();
      const res = await auth.getRedirectResult();
      if (res && res.user) {
        let pendingCode = '';
        try {
          pendingCode = sessionStorage.getItem(PENDING_CODE_KEY) || '';
          sessionStorage.removeItem(PENDING_CODE_KEY);
        } catch {}
        const m = ensureModal();
        try {
          await m._completeAuth(res.user, pendingCode);
        } catch (err) {
          m.hidden = false;
          m._setStatus(err && err.message ? err.message : 'No se pudo verificar el acceso.', 'error');
        }
      }
    } catch {}
  }

  async function signInWithGoogle(options = {}) {
    const { loginHint = '', code = '', onStatus = null } = options;
    const report = (msg, type) => { if (typeof onStatus === 'function') onStatus(msg, type); };
    if (!isFirebaseConfigured()) {
      throw new Error('Falta configurar firebaseConfig en aulya-license-config.js.');
    }
    const cleanHint = String(loginHint || '').trim().toLowerCase();
    const cleanCode = String(code || '').trim().toUpperCase();
    report(cleanHint ? `Abriendo acceso de Google para ${cleanHint}...` : 'Abriendo inicio de sesión de Google...', 'info');
    const auth = await ensureFirebase();
    const provider = new window.firebase.auth.GoogleAuthProvider();
    const params = { prompt: 'select_account' };
    if (cleanHint) params.login_hint = cleanHint;
    provider.setCustomParameters(params);
    try {
      const result = await auth.signInWithPopup(provider);
      const m = ensureModal();
      report('Verificando acceso y licencia en Aulya...', 'info');
      await m._completeAuth(result.user, cleanCode);
      return getStatus();
    } catch (popErr) {
      const errCode = popErr && popErr.code ? popErr.code : '';
      if (errCode === 'auth/popup-blocked' || errCode === 'auth/operation-not-supported-in-this-environment') {
        try { sessionStorage.setItem(PENDING_CODE_KEY, cleanCode); } catch {}
        report('Redirigiendo a Google...', 'info');
        await auth.signInWithRedirect(provider);
        return null;
      }
      if (errCode === 'auth/unauthorized-domain') {
        throw new Error(`El dominio ${window.location.hostname} aún no está autorizado en Firebase Console.`);
      }
      if (errCode === 'auth/popup-closed-by-user') {
        throw new Error('Has cerrado la ventana de Google antes de completar el acceso.');
      }
      throw popErr;
    }
  }

  async function signInWithEmail(email, password, options = {}) {
    const { code = '', onStatus = null } = options;
    const report = (msg, type) => { if (typeof onStatus === 'function') onStatus(msg, type); };
    if (!isFirebaseConfigured()) {
      throw new Error('Falta configurar firebaseConfig en aulya-license-config.js.');
    }
    const cleanEmail = String(email || '').trim();
    const cleanCode = String(code || '').trim().toUpperCase();
    report('Comprobando credenciales...', 'info');
    const auth = await ensureFirebase();
    const result = await auth.signInWithEmailAndPassword(cleanEmail, String(password || ''));
    const m = ensureModal();
    report('Verificando licencia en Aulya...', 'info');
    await m._completeAuth(result.user, cleanCode);
    return getStatus();
  }

  async function submitLicenseRequest(data) {
    const planCode = data.planCode === 'centro_anual' ? 'centro_anual' : 'individual_anual';
    const planLabel = planCode === 'centro_anual'
      ? 'Séneca Clic · Prueba de Centro / Lista de espera'
      : 'Séneca Clic · Prueba Docente / Lista de espera';
    const supportEmail = cfg.contributeEmail || 'info@aulya.es';
    const reqUrl = cfg.requestLicenseUrl || 'https://aulya.es/#contacto';
    const payload = {
      app: APP_ID,
      sourceApp: APP_ID,
      planCode,
      planLabel,
      name: String(data.name || '').trim(),
      email: String(data.email || '').trim().toLowerCase(),
      schoolName: String(data.schoolName || '').trim(),
      city: String(data.city || '').trim(),
      role: String(data.role || 'Docente / Tutoría'),
      phone: String(data.phone || '').trim(),
      notes: String(data.notes || '').trim(),
      requestedAt: new Date().toISOString()
    };

    const subject = `[Séneca Clic · ${planCode === 'centro_anual' ? 'Centro Piloto' : 'Prueba Docente'}] Solicitud de prueba / lista de espera — ${payload.schoolName || payload.name}`;
    const body =
      `Solicitud de prueba / lista de espera — Séneca Clic\n` +
      `-------------------------------------\n` +
      `Modalidad: ${planLabel}\n` +
      `Nombre: ${payload.name}\n` +
      `Correo: ${payload.email}\n` +
      `Centro: ${payload.schoolName} (${payload.city})\n` +
      `Perfil: ${payload.role}\n` +
      `Teléfono: ${payload.phone || 'No indicado'}\n` +
      `Comentarios: ${payload.notes || 'Ninguno'}\n`;
    const mailtoHref = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      if (!isBackendConfigured()) throw new Error('NO_BACKEND');
      const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
      const ep = cfg.requestLicenseEndpoint || '/api/suite/request-license';
      let idToken = '';
      try {
        const user = await waitForCurrentUser(1500);
        if (user) idToken = await user.getIdToken();
      } catch {}
      const headers = { 'Content-Type': 'application/json' };
      if (idToken) headers.Authorization = `Bearer ${idToken}`;
      const res = await fetch(`${base}${ep}`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return { ok: true, via: 'backend', payload, supportEmail, mailtoHref, reqUrl };
      }
      throw new Error(`HTTP_${res.status}`);
    } catch {
      return { ok: false, via: 'mailto', payload, supportEmail, mailtoHref, reqUrl };
    }
  }

  async function startStripeCheckout(data) {
    const stripePlan = data.planCode === 'centro_anual' ? 'seneca_centro' : 'seneca_individual';
    const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
    if (!base) return { ok: false, error: 'Pasarela de pago aún no configurada.' };
    try {
      const res = await fetch(`${base}/api/stripe/create-checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planCode: stripePlan,
          email: String(data.email || '').trim().toLowerCase(),
          schoolName: String(data.schoolName || '').trim(),
          name: String(data.name || '').trim(),
          successUrl: `${window.location.origin}${window.location.pathname}?pago=ok`,
          cancelUrl: `${window.location.origin}${window.location.pathname}?pago=cancelado`
        })
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json && json.url) {
        return { ok: true, url: json.url };
      }
      return { ok: false, error: (json && json.error) || 'El pago automático con tarjeta se está activando.' };
    } catch {
      return { ok: false, error: 'No se pudo conectar con la pasarela de pago.' };
    }
  }

  window.AulyaLicense = {
    isUnlocked,
    getAccessMode,
    getTrialInfo,
    isRouteAccessible,
    consumeSearch,
    isConfigured: () => isFirebaseConfigured() && isBackendConfigured(),
    getStatus,
    openAuthModal,
    openRequestModal,
    signInWithGoogle,
    signInWithEmail,
    submitLicenseRequest,
    startStripeCheckout,
    signOut,
    refreshBanner: renderDemoBanner,
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };

  async function silentSyncUserProfile() {
    if (!isFirebaseConfigured() || !licenseState) return;
    if (licenseState.displayName && licenseState.email) return;
    try {
      const user = await waitForCurrentUser(3000);
      if (!user) return;
      const nextEmail = user.email || licenseState.email || '';
      const nextName = user.displayName || licenseState.displayName || '';
      if (nextEmail !== licenseState.email || nextName !== licenseState.displayName) {
        saveLicense({
          ...licenseState,
          email: nextEmail,
          displayName: nextName
        });
      }
    } catch {}
  }

  function trackVisitOnce() {
    if (!isBackendConfigured()) return;
    if (location.protocol !== 'https:' && location.protocol !== 'http:') return;
    const key = `aulya_visit_tracked_${APP_ID}`;
    try {
      if (sessionStorage.getItem(key) === '1') return;
      sessionStorage.setItem(key, '1');
    } catch {}
    const base = String(cfg.backendUrl || '').replace(/\/+$/, '');
    fetch(`${base}/api/suite/track-visit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ app: APP_ID }),
      keepalive: true
    }).catch(() => {});
  }

  function start() {
    renderDemoBanner();
    silentVerifyTabletIfNeeded();
    bootFirebaseAndRedirect();
    silentSyncTrialState();
    silentSyncUserProfile();
    trackVisitOnce();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
