/* UzhavarMithran — Interactive Mobile-First Prototype (Phase 1)
 * Pure client-side prototype using clearly labeled sample data.
 * No real passwords, API keys, backend auth, live sensors, or live AI models.
 */

(function () {
  'use strict';

  var STORAGE_KEY = 'uzhavar_mithran_state_v1';
  var DATA = window.UZHAVAR_DATA;

  /* ---------------- Inline Crisp Icons (zero external dependencies) ---------------- */
  var ICONS = {
    sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 12C12 7 7.5 4 3 4c0 5 3.5 8 9 8z"/><path d="M12 14c0-4 3.5-7 8-7 0 4.5-3 7-8 7z"/><path d="M6 21h12"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9 20v-6h6v6"/></svg>',
    field: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/><path d="M3 12h18"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    soil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><path d="M8 14c1.2 1.2 2.8 1.8 4 1.8"/></svg>',
    market: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>',
    volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    thumbUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>',
    thumbDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    rainHeavy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="m8 19-1 3"/><path d="m12 19-1 3"/><path d="m16 19-1 3"/></svg>',
    rainLight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.9A7 7 0 1 1 15.7 8h1.8a4.5 4.5 0 0 1 2.5 8.2"/><path d="m10 19-1 2"/><path d="m15 19-1 2"/></svg>',
    partlyCloudy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="M17.5 19H9a5 5 0 1 1 1.4-9.8A6 6 0 0 1 21 13a4 4 0 0 1-3.5 6Z"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>',
    eyeWatch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16.5" r="0.6" fill="currentColor"/></svg>',
    alertTriangle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10.29 3.86-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.71-3.14l-8-14a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>'
  };

  /* Inline SVG leaf illustrations for zero-broken-image sample cards */
  function sampleLeafSvg(type) {
    if (type === 'spot') {
      return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 52C14 26 28 12 52 10c0 24-12 38-36 42z" fill="#78b159" stroke="#2d5a27" stroke-width="2.5"/><path d="M14 50 46 16" stroke="#2d5a27" stroke-width="2" fill="none"/><circle cx="30" cy="28" r="4" fill="#8b4513"/><circle cx="38" cy="23" r="3" fill="#7a3e16"/><circle cx="29" cy="39" r="3.2" fill="#8b4513"/><circle cx="40" cy="33" r="2.5" fill="#9c5a21"/></svg>';
    }
    if (type === 'yellow') {
      return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 52C14 26 28 12 52 10c0 24-12 38-36 42z" fill="#e6c84f" stroke="#8c6d1f" stroke-width="2.5"/><path d="M12 52C14 26 28 12 52 10c-6 12-16 20-26 24-6 2-10 8-14 18z" fill="#9dc65a" opacity="0.55"/><path d="M14 50 46 16" stroke="#7d6219" stroke-width="2" fill="none"/></svg>';
    }
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 52C14 26 28 12 52 10c0 24-12 38-36 42z" fill="#3fa35a" stroke="#1b5e34" stroke-width="2.5"/><path d="M14 50 46 16" stroke="#1b5e34" stroke-width="2.2" fill="none"/><path d="M25 38c3-1 6-1 9-1M32 30c3-1 5-1 8-1M24 38c0-3 0-6 1-9" stroke="#1b5e34" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
  }

  /* ---------------- Persistent App State ---------------- */
  var defaultState = {
    lang: 'ta', // Tamil-first interface
    session: null, // null = MUST show login screen first!
    loginTab: 'demo', // 'demo' | 'personal'
    loginShowPw: false,
    loginForm: {
      demoPhone: DATA.demoAccount.phoneDigits,
      demoPw: DATA.demoAccount.demoCodePrefill,
      personalName: '',
      personalPhone: '',
      personalPw: ''
    },
    loginErrors: {},
    route: 'home', // home | field | leaf | soil | market | about
    helpfulVote: null, // null | 'yes' | 'no'
    selectedZoneId: 'zone-c',
    fieldFilter: 'all', // all | action | watch | healthy
    leaf: {
      uploadedDataUrl: null,
      uploadedName: '',
      selectedSampleId: null,
      showResult: false
    },
    soil: {
      cropId: 'paddy',
      conditionId: 'wet'
    },
    market: {
      search: '',
      marketFilter: 'all'
    },
    tts: {
      speaking: false,
      activeKey: null,
      notice: ''
    }
  };

  var state = loadState();
  var appRoot = document.getElementById('app-root');
  var modalRoot = document.getElementById('modal-root');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultState);
      var saved = JSON.parse(raw);
      // Merge only safe non-secret preferences & session metadata (never store passwords!)
      var next = clone(defaultState);
      if (saved.lang === 'ta' || saved.lang === 'en') next.lang = saved.lang;
      if (saved.helpfulVote === 'yes' || saved.helpfulVote === 'no') next.helpfulVote = saved.helpfulVote;
      if (saved.session && (saved.session.type === 'demo' || saved.session.type === 'personal')) {
        next.session = saved.session;
      }
      return next;
    } catch (e) {
      return clone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        lang: state.lang,
        helpfulVote: state.helpfulVote,
        session: state.session
      }));
    } catch (e) {
      // Ignore storage errors (private browsing, etc.)
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function t(key) {
    var dict = window.I18N[state.lang] || window.I18N.ta;
    return dict[key] !== undefined ? dict[key] : key;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.add('hidden');
    }, 2800);
  }

  /* ---------------- Text-to-Speech (Tamil preferred with graceful fallback) ---------------- */
  function stopSpeech(shouldRender) {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
    if (state.tts.speaking || state.tts.notice) {
      state.tts.speaking = false;
      state.tts.activeKey = null;
      state.tts.notice = '';
      if (shouldRender) render();
    }
  }

  function speakText(textTa, textEn, key) {
    if (state.tts.speaking && state.tts.activeKey === key) {
      stopSpeech(true);
      return;
    }
    stopSpeech(false);

    if (!('speechSynthesis' in window)) {
      state.tts.speaking = false;
      state.tts.activeKey = null;
      state.tts.notice = t('ttsUnsupported');
      render();
      return;
    }

    var voices = [];
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var tamilVoice = voices.find(function (v) { return /^ta\b/i.test(v.lang); });
    var enInVoice = voices.find(function (v) { return /^en-IN/i.test(v.lang); });

    var textToRead = textTa;
    var utteranceLang = 'ta-IN';
    var notice = t('speakingLabel');

    if (state.lang === 'en' && !tamilVoice) {
      textToRead = textEn;
      utteranceLang = enInVoice ? 'en-IN' : 'en-US';
      notice = t('speakingFallback');
    } else if (!tamilVoice) {
      // No Tamil TTS voice installed on this OS/browser — fall back transparently
      textToRead = textEn || textTa;
      utteranceLang = enInVoice ? 'en-IN' : 'en-US';
      notice = t('speakingFallback');
    } else if (state.lang === 'en') {
      // Prefer Tamil if explicitly asked on Tamil-first app, or English if user switched to EN
      textToRead = textEn;
      utteranceLang = enInVoice ? 'en-IN' : 'en-US';
      notice = 'Reading aloud in English…';
    }

    try {
      var utter = new SpeechSynthesisUtterance(textToRead);
      utter.lang = utteranceLang;
      utter.rate = 0.92;
      if (tamilVoice && utteranceLang === 'ta-IN') utter.voice = tamilVoice;
      else if (enInVoice && utteranceLang === 'en-IN') utter.voice = enInVoice;

      utter.onend = function () {
        state.tts.speaking = false;
        state.tts.activeKey = null;
        render();
      };
      utter.onerror = function () {
        state.tts.speaking = false;
        state.tts.activeKey = null;
        state.tts.notice = t('ttsUnsupported');
        render();
      };

      state.tts.speaking = true;
      state.tts.activeKey = key;
      state.tts.notice = notice;
      render();
      window.speechSynthesis.speak(utter);
    } catch (e) {
      state.tts.speaking = false;
      state.tts.activeKey = null;
      state.tts.notice = t('ttsUnsupported');
      render();
    }
  }

  /* ---------------- Validation Helpers ---------------- */
  function validatePhone(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return t('errPhoneRequired');
    if (digits.length !== 10) return t('errPhoneInvalid');
    return '';
  }

  function validatePassword(raw) {
    var val = String(raw || '');
    if (!val.trim()) return t('errPasswordRequired');
    if (val.length < 4) return t('errPasswordShort');
    return '';
  }

  function performDemoSignIn() {
    state.session = {
      type: 'demo',
      nameTa: DATA.demoAccount.nameTa,
      nameEn: DATA.demoAccount.nameEn,
      phoneMasked: '••••• 00001',
      locationTa: DATA.demoAccount.locationTa,
      locationEn: DATA.demoAccount.locationEn
    };
    state.loginErrors = {};
    state.route = 'home';
    saveState();
    render();
    showToast(state.lang === 'ta' ? 'மாதிரி விவசாயி கணக்கில் நுழைந்தீர்கள்.' : 'Signed into Demo farmer account.');
  }

  function performPersonalSignIn() {
    var phoneErr = validatePhone(state.loginForm.personalPhone);
    var pwErr = validatePassword(state.loginForm.personalPw);
    state.loginErrors = {};
    if (phoneErr) state.loginErrors.personalPhone = phoneErr;
    if (pwErr) state.loginErrors.personalPw = pwErr;

    if (phoneErr || pwErr) {
      render();
      return;
    }

    var digits = state.loginForm.personalPhone.replace(/\D/g, '');
    var displayName = state.loginForm.personalName.trim() || (state.lang === 'ta' ? 'விவசாயி' : 'Farmer');

    // Never store password in state or localStorage!
    state.loginForm.personalPw = '';
    state.session = {
      type: 'personal',
      nameTa: displayName,
      nameEn: displayName,
      phoneMasked: '••••• ' + digits.slice(-5),
      locationTa: 'தமிழ்நாடு (மாதிரி இடம் — முன்மாதிரி)',
      locationEn: 'Tamil Nadu (Sample location — mock flow)'
    };
    state.loginErrors = {};
    state.route = 'home';
    saveState();
    render();
    showToast(state.lang === 'ta' ? 'தனிப்பட்ட மாதிரி கணக்கு திறக்கப்பட்டது.' : 'Personal mock session started.');
  }

  function performDemoCredentialLogin() {
    var phoneErr = validatePhone(state.loginForm.demoPhone);
    var pwErr = validatePassword(state.loginForm.demoPw);
    state.loginErrors = {};
    if (phoneErr) state.loginErrors.demoPhone = phoneErr;
    if (pwErr) state.loginErrors.demoPw = pwErr;
    if (phoneErr || pwErr) {
      render();
      return;
    }
    performDemoSignIn();
  }

  function logout() {
    stopSpeech(false);
    state.session = null;
    state.route = 'home';
    state.loginErrors = {};
    state.loginForm.personalPw = '';
    saveState();
    render();
    showToast(state.lang === 'ta' ? 'வெளியேறினீர்கள்.' : 'Logged out.');
  }

  /* ---------------- Modals ---------------- */
  function openForgotPasswordModal() {
    modalRoot.innerHTML =
      '<div class="modal-panel">' +
        '<h3 id="modal-title">' + esc(t('forgotTitle')) + '</h3>' +
        '<p>' + esc(t('forgotBody')) + '</p>' +
        '<div class="notice-banner green">' +
          ICONS.info +
          '<div>' + esc(t('forgotDemoHint')) + '</div>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button type="button" class="btn btn-primary" data-action="modal-demo-enter">' +
            esc(t('demoBtn')) +
          '</button>' +
          '<button type="button" class="btn btn-secondary" data-action="modal-clear-mock">' +
            esc(t('forgotResetMockBtn')) +
          '</button>' +
          '<button type="button" class="btn btn-ghost" data-action="modal-close">' +
            esc(t('forgotCloseBtn')) +
          '</button>' +
        '</div>' +
      '</div>';
    modalRoot.classList.remove('hidden');
    var firstBtn = modalRoot.querySelector('button');
    if (firstBtn) firstBtn.focus();
  }

  function closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }

  /* ---------------- Helper Renderers ---------------- */
  function statusMeta(status) {
    if (status === 'healthy') return { label: t('statusHealthy'), sub: t('statusHealthyEn'), icon: ICONS.checkCircle };
    if (status === 'watch') return { label: t('statusWatch'), sub: t('statusWatchEn'), icon: ICONS.eyeWatch };
    return { label: t('statusAction'), sub: t('statusActionEn'), icon: ICONS.alertTriangle };
  }

  function weatherIcon(name) {
    if (name === 'rain-heavy') return ICONS.rainHeavy;
    if (name === 'rain-light') return ICONS.rainLight;
    return ICONS.partlyCloudy;
  }

  /* ---------------- Screen 1: Login ---------------- */
  function renderLoginScreen() {
    var isDemo = state.loginTab === 'demo';
    var pwType = state.loginShowPw ? 'text' : 'password';

    return (
      '<div class="login-shell">' +
        '<header class="login-hero">' +
          '<div class="login-top-row">' +
            '<span class="phase-chip">' + esc(t('phaseBadge')) + '</span>' +
            '<button type="button" class="lang-btn" data-action="toggle-lang" aria-label="' + esc(t('langSwitchAria')) + '">' +
              esc(t('langSwitchLabel')) +
            '</button>' +
          '</div>' +
          '<div class="login-brand">' +
            '<div class="brand-mark">' + ICONS.sprout + '</div>' +
            '<div>' +
              '<h1>' + esc(t('appName')) + '</h1>' +
              '<p class="login-brand-sub">' + esc(t('appNameLocal')) + ' · Farmer’s Friend</p>' +
            '</div>' +
          '</div>' +
          '<div class="login-welcome">' +
            '<p><strong>' + esc(t('loginWelcomeTa')) + '</strong></p>' +
            '<p>' + esc(t('loginWelcomeEn')) + '</p>' +
          '</div>' +
        '</header>' +

        '<main id="main-content" class="login-body">' +
          '<div class="tab-group" role="tablist" aria-label="Login type">' +
            '<button type="button" role="tab" aria-selected="' + (isDemo ? 'true' : 'false') + '" class="tab-btn ' + (isDemo ? 'active' : '') + '" data-action="login-tab" data-tab="demo">' +
              '<span>' + esc(t('loginDemoTab')) + '</span>' +
              '<small>' + esc(t('loginDemoTabSub')) + '</small>' +
            '</button>' +
            '<button type="button" role="tab" aria-selected="' + (!isDemo ? 'true' : 'false') + '" class="tab-btn ' + (!isDemo ? 'active' : '') + '" data-action="login-tab" data-tab="personal">' +
              '<span>' + esc(t('loginPersonalTab')) + '</span>' +
              '<small>' + esc(t('loginPersonalTabSub')) + '</small>' +
            '</button>' +
          '</div>' +

          (isDemo ? renderDemoLoginPanel() : renderPersonalLoginPanel(pwType)) +

          '<div class="login-footer-row">' +
            '<button type="button" class="link-btn" data-action="open-forgot">' +
              esc(t('forgotPassword')) +
            '</button>' +
          '</div>' +

          '<p class="login-sdg-foot">' + esc(t('loginSdgFootnote')) + '</p>' +
        '</main>' +
      '</div>'
    );
  }

  function renderDemoLoginPanel() {
    var pwType = state.loginShowPw ? 'text' : 'password';
    var ePhone = state.loginErrors.demoPhone || '';
    var ePw = state.loginErrors.demoPw || '';

    return (
      '<section class="card demo-highlight-card" aria-label="Demo farmer account">' +
        '<div class="demo-perks">' + ICONS.checkCircle + '<span>' + esc(t('demoInfoTitle')) + '</span></div>' +
        '<p class="demo-info-text">' + esc(t('demoInfoBody')) + '</p>' +

        '<button type="button" class="btn btn-primary" data-action="demo-quick-login">' +
          ICONS.sprout +
          '<span>' + esc(t('demoBtn')) +
          '<span class="btn-subtext">' + esc(t('demoBtnSub')) + '</span></span>' +
        '</button>' +
      '</section>' +

      '<section class="card" aria-label="Prefilled login form">' +
        '<div class="demo-creds-box">' +
          '<strong>' + esc(t('demoCredsTitle')) + '</strong>' +
          '<div class="demo-cred-row"><span>' + esc(t('phoneLabelSub')) + '</span><code>' + esc(DATA.demoAccount.phoneDisplay) + '</code></div>' +
          '<div class="demo-cred-row"><span>' + esc(t('passwordLabelSub')) + '</span><code>' + esc(DATA.demoAccount.demoCodePrefill) + '</code></div>' +
        '</div>' +

        '<form class="form-stack" id="demo-login-form" novalidate>' +
          '<div class="field-group">' +
            '<label class="field-label" for="demo-phone">' +
              '<span>' + esc(t('phoneLabel')) + '</span>' +
              '<span class="sub">' + esc(t('phoneLabelSub')) + '</span>' +
            '</label>' +
            '<input id="demo-phone" class="text-input ' + (ePhone ? 'invalid' : '') + '" type="tel" inputmode="numeric" autocomplete="username" value="' + esc(state.loginForm.demoPhone) + '" placeholder="' + esc(t('phonePlaceholder')) + '" />' +
            (ePhone ? '<span class="field-error" role="alert">' + esc(ePhone) + '</span>' : '') +
          '</div>' +

          '<div class="field-group">' +
            '<label class="field-label" for="demo-pw">' +
              '<span>' + esc(t('passwordLabel')) + '</span>' +
              '<span class="sub">' + esc(t('passwordLabelSub')) + '</span>' +
            '</label>' +
            '<div class="input-wrap">' +
              '<input id="demo-pw" class="text-input ' + (ePw ? 'invalid' : '') + '" type="' + pwType + '" autocomplete="current-password" value="' + esc(state.loginForm.demoPw) + '" placeholder="' + esc(t('passwordPlaceholder')) + '" />' +
              '<button type="button" class="pw-toggle" data-action="toggle-pw">' + esc(state.loginShowPw ? t('hidePassword') : t('showPassword')) + '</button>' +
            '</div>' +
            (ePw ? '<span class="field-error" role="alert">' + esc(ePw) + '</span>' : '') +
          '</div>' +

          '<button type="submit" class="btn btn-secondary">' +
            esc(t('loginBtn')) +
          '</button>' +
        '</form>' +
      '</section>'
    );
  }

  function renderPersonalLoginPanel(pwType) {
    var ePhone = state.loginErrors.personalPhone || '';
    var ePw = state.loginErrors.personalPw || '';

    return (
      '<section class="card" aria-label="Personal account login">' +
        '<div class="notice-banner" style="margin-bottom:12px;">' +
          ICONS.alertTriangle +
          '<div><strong>' + esc(state.lang === 'ta' ? 'போலி உள்நுழைவு (Mock flow — Prototype only)' : 'Mock flow (Prototype only)') + '</strong>' + esc(t('personalMockNotice')) + '</div>' +
        '</div>' +

        '<form class="form-stack" id="personal-login-form" novalidate>' +
          '<div class="field-group">' +
            '<label class="field-label" for="personal-name">' +
              '<span>' + esc(t('personalNameLabel')) + '</span>' +
            '</label>' +
            '<input id="personal-name" class="text-input" type="text" value="' + esc(state.loginForm.personalName) + '" placeholder="' + esc(t('personalNamePlaceholder')) + '" />' +
          '</div>' +

          '<div class="field-group">' +
            '<label class="field-label" for="personal-phone">' +
              '<span>' + esc(t('phoneLabel')) + '</span>' +
              '<span class="sub">' + esc(t('phoneLabelSub')) + '</span>' +
            '</label>' +
            '<input id="personal-phone" class="text-input ' + (ePhone ? 'invalid' : '') + '" type="tel" inputmode="numeric" value="' + esc(state.loginForm.personalPhone) + '" placeholder="' + esc(t('phonePlaceholder')) + '" />' +
            (ePhone ? '<span class="field-error" role="alert">' + esc(ePhone) + '</span>' : '') +
          '</div>' +

          '<div class="field-group">' +
            '<label class="field-label" for="personal-pw">' +
              '<span>' + esc(t('passwordLabel')) + '</span>' +
              '<span class="sub">' + esc(t('passwordLabelSub')) + '</span>' +
            '</label>' +
            '<div class="input-wrap">' +
              '<input id="personal-pw" class="text-input ' + (ePw ? 'invalid' : '') + '" type="' + pwType + '" value="' + esc(state.loginForm.personalPw) + '" placeholder="' + esc(t('passwordPlaceholder')) + '" />' +
              '<button type="button" class="pw-toggle" data-action="toggle-pw">' + esc(state.loginShowPw ? t('hidePassword') : t('showPassword')) + '</button>' +
            '</div>' +
            (ePw ? '<span class="field-error" role="alert">' + esc(ePw) + '</span>' : '') +
            '<span class="field-hint">' + esc(t('personalLoginHint')) + '</span>' +
          '</div>' +

          '<button type="submit" class="btn btn-primary">' +
            ICONS.user +
            '<span>' + esc(t('loginBtn')) +
            '<span class="btn-subtext">' + esc(t('loginBtnSub')) + '</span></span>' +
          '</button>' +
        '</form>' +
      '</section>'
    );
  }

  /* ---------------- Authenticated App Shell ---------------- */
  function renderAppShell() {
    var isDemo = state.session.type === 'demo';
    var badgeText = isDemo ? t('demoBadge') : t('personalBadge');
    var pageHtml = '';

    if (state.route === 'home') pageHtml = renderHome();
    else if (state.route === 'field') pageHtml = renderField();
    else if (state.route === 'leaf') pageHtml = renderLeaf();
    else if (state.route === 'soil') pageHtml = renderSoil();
    else if (state.route === 'market') pageHtml = renderMarket();
    else if (state.route === 'about') pageHtml = renderAbout();
    else pageHtml = renderHome();

    return (
      '<header class="app-header">' +
        '<div class="header-brand">' +
          '<div class="header-logo">' + ICONS.sprout + '</div>' +
          '<div class="header-title-wrap">' +
            '<p class="header-app-name">' + esc(t('appName')) + '</p>' +
            '<span class="account-badge ' + (isDemo ? '' : 'personal') + '">' +
              esc(badgeText) +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="header-actions">' +
          '<button type="button" class="icon-pill-btn" data-action="toggle-lang" aria-label="' + esc(t('langSwitchAria')) + '">' +
            esc(t('langSwitchLabel')) +
          '</button>' +
          '<button type="button" class="icon-pill-btn" data-action="nav" data-route="about" aria-label="' + esc(t('aboutBtnAria')) + '">' +
            ICONS.info +
          '</button>' +
          '<button type="button" class="icon-pill-btn" data-action="logout" aria-label="' + esc(t('logoutBtnAria')) + '">' +
            ICONS.logout +
          '</button>' +
        '</div>' +
      '</header>' +

      '<main id="main-content" class="main-content">' +
        pageHtml +
      '</main>' +

      '<nav class="bottom-nav" aria-label="Primary navigation">' +
        navButton('home', ICONS.home, t('navHome'), false) +
        navButton('field', ICONS.field, t('navField'), true) +
        navButton('leaf', ICONS.leaf, t('navLeaf'), false) +
        navButton('soil', ICONS.soil, t('navSoil'), false) +
        navButton('market', ICONS.market, t('navMarket'), false) +
      '</nav>'
    );
  }

  function navButton(route, icon, label, showAlertDot) {
    var active = state.route === route;
    return (
      '<button type="button" class="nav-item ' + (active ? 'active' : '') + '" data-action="nav" data-route="' + route + '" aria-current="' + (active ? 'page' : 'false') + '">' +
        (showAlertDot ? '<span class="nav-alert-dot" aria-hidden="true"></span>' : '') +
        icon +
        '<span>' + esc(label) + '</span>' +
      '</button>'
    );
  }

  /* ---------------- Screen 2: Home Dashboard ---------------- */
  function renderHome() {
    var farmerName = state.lang === 'ta' ? state.session.nameTa : state.session.nameEn;
    var loc = state.lang === 'ta' ? state.session.locationTa : state.session.locationEn;
    var w = DATA.todayWeather;
    var isSpeakingToday = state.tts.speaking && state.tts.activeKey === 'today';
    var adviceText = state.lang === 'ta' ? w.adviceTa : w.adviceEn;
    var extraText = state.lang === 'ta' ? w.extraTa : w.extraEn;

    var forecastHtml = DATA.forecast3Day.map(function (f) {
      return (
        '<div class="forecast-item">' +
          '<strong>' + esc(state.lang === 'ta' ? f.dayTa : f.dayEn) + '</strong>' +
          '<div class="fc-icon">' + weatherIcon(f.icon) + '</div>' +
          '<div class="fc-temp">' + esc(f.temp) + '</div>' +
          '<div class="fc-rain">' + esc(f.rain) + '</div>' +
        '</div>'
      );
    }).join('');

    return (
      '<section class="greeting-bar">' +
        '<div>' +
          '<h2 class="greeting-title">' + esc(t('greetingMorning')) + ', ' + esc(farmerName) + '!</h2>' +
          '<p class="greeting-location">' + ICONS.pin + '<span>' + esc(loc) + '</span></p>' +
        '</div>' +
        '<span class="sample-tag-inline">' + esc(t('sampleDataShort')) + '</span>' +
      '</section>' +

      '<section class="advice-card" aria-label="' + esc(t('todaysAdviceTitle')) + '">' +
        '<div class="advice-top">' +
          '<span class="advice-eyebrow">' + ICONS.rainHeavy + '<span>' + esc(t('todaysAdviceTitle')) + '</span></span>' +
          '<div class="weather-chip"><strong>' + w.tempC + '°C</strong>' + esc(t('weatherCondition')) + ' (' + w.rainChance + '%)</div>' +
        '</div>' +
        '<p class="advice-main-text">' + esc(adviceText) + '</p>' +
        '<p class="advice-sub-text">' + esc(extraText) + '</p>' +
        '<div class="advice-actions-row">' +
          '<button type="button" class="listen-btn ' + (isSpeakingToday ? 'speaking' : '') + '" data-action="listen-today">' +
            (isSpeakingToday ? ICONS.stop : ICONS.volume) +
            '<span>' + esc(isSpeakingToday ? t('stopBtn') : t('listenBtn')) + '</span>' +
          '</button>' +
        '</div>' +
        (state.tts.notice ? '<div class="tts-status" role="status">' + esc(state.tts.notice) + '</div>' : '') +
      '</section>' +

      '<section class="card feedback-card" aria-label="' + esc(t('helpfulPrompt')) + '">' +
        '<div class="feedback-row">' +
          '<div class="feedback-label">' +
            '<strong>' + esc(t('helpfulPrompt')) + '</strong>' +
            '<small>' + esc(t('helpfulPromptSub')) + '</small>' +
          '</div>' +
          '<div class="feedback-btns">' +
            '<button type="button" class="pill-choice-btn ' + (state.helpfulVote === 'yes' ? 'selected-yes' : '') + '" data-action="feedback" data-vote="yes" aria-pressed="' + (state.helpfulVote === 'yes') + '">' +
              ICONS.thumbUp + '<span>' + esc(t('helpfulYes')) + '</span>' +
            '</button>' +
            '<button type="button" class="pill-choice-btn ' + (state.helpfulVote === 'no' ? 'selected-no' : '') + '" data-action="feedback" data-vote="no" aria-pressed="' + (state.helpfulVote === 'no') + '">' +
              ICONS.thumbDown + '<span>' + esc(t('helpfulNo')) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        (state.helpfulVote ? '<p class="feedback-thanks" role="status">' + esc(state.helpfulVote === 'yes' ? t('helpfulThanksYes') : t('helpfulThanksNo')) + '</p>' : '') +
      '</section>' +

      '<section aria-label="' + esc(t('quickActionsTitle')) + '">' +
        '<div class="section-head">' +
          '<h3>' + esc(t('quickActionsTitle')) + '</h3>' +
          '<small>' + esc(t('quickActionsSub')) + '</small>' +
        '</div>' +
        '<div class="quick-grid">' +
          '<button type="button" class="quick-tile alert-tile" data-action="nav" data-route="field">' +
            '<div class="quick-icon red">' + ICONS.field + '</div>' +
            '<div><strong>' + esc(t('quickField')) + '</strong><span>' + esc(t('quickFieldDesc')) + '</span></div>' +
          '</button>' +
          '<button type="button" class="quick-tile" data-action="nav" data-route="leaf">' +
            '<div class="quick-icon">' + ICONS.leaf + '</div>' +
            '<div><strong>' + esc(t('quickLeaf')) + '</strong><span>' + esc(t('quickLeafDesc')) + '</span></div>' +
          '</button>' +
          '<button type="button" class="quick-tile" data-action="nav" data-route="soil">' +
            '<div class="quick-icon">' + ICONS.soil + '</div>' +
            '<div><strong>' + esc(t('quickSoil')) + '</strong><span>' + esc(t('quickSoilDesc')) + '</span></div>' +
          '</button>' +
          '<button type="button" class="quick-tile" data-action="nav" data-route="market">' +
            '<div class="quick-icon amber">' + ICONS.market + '</div>' +
            '<div><strong>' + esc(t('quickMarket')) + '</strong><span>' + esc(t('quickMarketDesc')) + '</span></div>' +
          '</button>' +
        '</div>' +
      '</section>' +

      '<section class="card" aria-label="' + esc(t('forecastTitle')) + '">' +
        '<div class="section-head">' +
          '<h3>' + esc(t('forecastTitle')) + '</h3>' +
          '<small>' + esc(t('forecastSub')) + '</small>' +
        '</div>' +
        '<div class="forecast-strip">' + forecastHtml + '</div>' +
      '</section>' +

      '<section class="notice-banner info">' +
        ICONS.info +
        '<div>' +
          '<strong>' + esc(t('officerReminderTitle')) + '</strong>' +
          esc(t('officerReminderBody')) +
          '<br /><span style="display:inline-block;margin-top:5px;font-weight:600;">' + esc(t('targetWaterNote')) + '</span>' +
        '</div>' +
      '</section>' +

      '<button type="button" class="btn btn-secondary" data-action="nav" data-route="about">' +
        ICONS.info + '<span>' + esc(t('openAboutLink')) + '</span>' +
      '</button>'
    );
  }

  /* ---------------- Screen 3: Field Zones ---------------- */
  function renderField() {
    var zones = DATA.fieldZones.filter(function (z) {
      return state.fieldFilter === 'all' || z.status === state.fieldFilter;
    });

    var selected = zones.find(function (z) { return z.id === state.selectedZoneId; }) || zones[0] || DATA.fieldZones[0];
    var selMeta = statusMeta(selected.status);
    var isSpeakingZone = state.tts.speaking && state.tts.activeKey === 'zone-' + selected.id;

    var gridHtml = zones.map(function (z) {
      var m = statusMeta(z.status);
      var isSel = z.id === selected.id;
      return (
        '<button type="button" class="map-zone-btn ' + z.status + (isSel ? ' selected' : '') + '" data-action="select-zone" data-zone="' + z.id + '" aria-pressed="' + isSel + '">' +
          '<div class="map-zone-top">' +
            '<span class="zone-letter">' + esc(z.code) + '</span>' +
            m.icon +
          '</div>' +
          '<div>' +
            '<strong>' + esc(state.lang === 'ta' ? z.nameTa : z.nameEn) + '</strong>' +
            '<span class="map-zone-state-text">' + esc(m.label) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    return (
      '<div class="page-heading">' +
        '<h2>' + esc(t('fieldTitle')) + '</h2>' +
        '<p>' + esc(t('fieldSub')) + '</p>' +
      '</div>' +

      '<div class="card">' +
        '<div class="section-head"><h3>' + esc(t('fieldLegendTitle')) + '</h3></div>' +
        '<div class="legend-row">' +
          '<span class="status-badge healthy">' + ICONS.checkCircle + '<span>' + esc(t('statusHealthy')) + '</span></span>' +
          '<span class="status-badge watch">' + ICONS.eyeWatch + '<span>' + esc(t('statusWatch')) + '</span></span>' +
          '<span class="status-badge action">' + ICONS.alertTriangle + '<span>' + esc(t('statusAction')) + '</span></span>' +
        '</div>' +
      '</div>' +

      '<div class="filter-pills" role="group" aria-label="Filter field zones">' +
        filterPill('all', t('fieldFilterAll')) +
        filterPill('action', t('statusAction')) +
        filterPill('watch', t('statusWatch')) +
        filterPill('healthy', t('statusHealthy')) +
      '</div>' +

      '<div class="field-map-grid">' + gridHtml + '</div>' +

      '<section class="card zone-detail-card ' + selected.status + '" aria-live="polite">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<h3 style="margin:0;font-size:1.05rem;">' + esc(selected.code) + ' · ' + esc(state.lang === 'ta' ? selected.nameTa : selected.nameEn) + '</h3>' +
          '<span class="status-badge ' + selected.status + '">' + selMeta.icon + '<span>' + esc(selMeta.label) + '</span></span>' +
        '</div>' +

        '<div class="zone-meta-grid">' +
          '<div><span>' + esc(t('fieldCropLabel')) + '</span><strong>' + esc(state.lang === 'ta' ? selected.cropTa : selected.cropEn) + '</strong></div>' +
          '<div><span>' + esc(t('fieldAreaLabel')) + '</span><strong>' + esc(state.lang === 'ta' ? selected.areaTa : selected.areaEn) + '</strong></div>' +
        '</div>' +

        '<div class="zone-action-box">' +
          '<strong>' + esc(t('fieldActionLabel')) + '</strong>' +
          '<p>' + esc(state.lang === 'ta' ? selected.actionTa : selected.actionEn) + '</p>' +
        '</div>' +

        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-secondary btn-small" data-action="listen-zone" data-zone="' + selected.id + '">' +
            (isSpeakingZone ? ICONS.stop : ICONS.volume) +
            '<span>' + esc(isSpeakingZone ? t('stopBtn') : t('fieldListenZone')) + '</span>' +
          '</button>' +
          '<small style="color:var(--text-muted);font-size:0.76rem;">' + esc(state.lang === 'ta' ? selected.updatedTa : selected.updatedEn) + '</small>' +
        '</div>' +
        (state.tts.activeKey === 'zone-' + selected.id && state.tts.notice ?
          '<div class="notice-banner info" style="margin-top:10px;padding:8px 10px;">' + ICONS.info + '<div>' + esc(state.tts.notice) + '</div></div>' : '') +
      '</section>' +

      '<div class="notice-banner info">' +
        ICONS.info +
        '<div>' + esc(t('fieldPhaseNote')) + '</div>' +
      '</div>'
    );
  }

  function filterPill(val, label) {
    var active = state.fieldFilter === val;
    return '<button type="button" class="filter-pill ' + (active ? 'active' : '') + '" data-action="filter-field" data-val="' + val + '" aria-pressed="' + active + '">' + esc(label) + '</button>';
  }

  /* ---------------- Screen 4: Leaf Check ---------------- */
  function renderLeaf() {
    var sampleCard = DATA.sampleLeafCards.find(function (c) { return c.id === state.leaf.selectedSampleId; }) || DATA.sampleLeafCards[0];
    var hasSelection = Boolean(state.leaf.uploadedDataUrl || state.leaf.selectedSampleId);

    var pickerHtml = DATA.sampleLeafCards.map(function (c) {
      var active = state.leaf.selectedSampleId === c.id;
      return (
        '<button type="button" class="sample-leaf-btn ' + (active ? 'active' : '') + '" data-action="pick-sample-leaf" data-id="' + c.id + '">' +
          sampleLeafSvg(c.svgType) +
          '<span>' + esc(state.lang === 'ta' ? c.labelTa : c.labelEn) + '</span>' +
        '</button>'
      );
    }).join('');

    var previewHtml = '';
    if (state.leaf.uploadedDataUrl) {
      previewHtml =
        '<div class="upload-preview-wrap">' +
          '<img src="' + state.leaf.uploadedDataUrl + '" alt="Uploaded leaf photo preview (not analyzed by AI)" />' +
        '</div>' +
        '<p style="margin:0;font-size:0.8rem;color:var(--text-muted);">' +
          esc(state.leaf.uploadedName) + ' · ' +
          esc(state.lang === 'ta' ? 'சாதனத்தில் மட்டுமே காட்டப்படும் (AI ஆய்வு இல்லை)' : 'Local preview only (not analyzed by AI)') +
        '</p>';
    } else if (state.leaf.selectedSampleId) {
      previewHtml =
        '<div style="width:92px;height:92px;">' + sampleLeafSvg(sampleCard.svgType) + '</div>' +
        '<p style="margin:0;font-size:0.84rem;font-weight:700;color:var(--green-800);">' +
          esc(state.lang === 'ta' ? sampleCard.labelTa : sampleCard.labelEn) +
        '</p>';
    }

    var resultHtml = '';
    if (!hasSelection) {
      resultHtml =
        '<section class="card empty-state">' +
          ICONS.leaf +
          '<h3>' + esc(t('leafEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('leafEmptyBody')) + '</p>' +
        '</section>';
    } else if (state.leaf.showResult) {
      var steps = state.lang === 'ta' ? sampleCard.stepsTa : sampleCard.stepsEn;
      resultHtml =
        '<section class="card leaf-result-card" aria-live="polite">' +
          '<span class="sample-tag-inline" style="margin-bottom:8px;">' + esc(t('leafResultTag')) + '</span>' +
          '<h3 style="margin:0 0 4px;font-size:1.05rem;color:var(--text-primary);">' +
            esc(state.lang === 'ta' ? sampleCard.resultTitleTa : sampleCard.resultTitleEn) +
          '</h3>' +
          '<p style="margin:0 0 8px;font-size:0.82rem;font-weight:700;color:var(--amber-banner-text);">' +
            esc(state.lang === 'ta' ? sampleCard.severityTa : sampleCard.severityEn) +
          '</p>' +
          '<p style="margin:0 0 10px;font-size:0.9rem;color:var(--text-secondary);">' +
            esc(state.lang === 'ta' ? sampleCard.explainTa : sampleCard.explainEn) +
          '</p>' +
          '<strong style="font-size:0.88rem;color:var(--green-900);">' + esc(t('leafNextStepsTitle')) + '</strong>' +
          '<ul class="clean-list">' +
            steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') +
          '</ul>' +
          '<div class="notice-banner info" style="margin-top:12px;">' +
            ICONS.info + '<div>' + esc(t('leafOfficerCallout')) + '</div>' +
          '</div>' +
        '</section>';
    }

    return (
      '<div class="page-heading">' +
        '<h2>' + esc(t('leafTitle')) + '</h2>' +
        '<p>' + esc(t('leafSub')) + '</p>' +
      '</div>' +

      '<div class="notice-banner">' +
        ICONS.alertTriangle +
        '<div><strong>' + esc(t('leafHonestyBannerTitle')) + '</strong>' + esc(t('leafHonestyBannerBody')) + '</div>' +
      '</div>' +

      '<section class="upload-box" id="leaf-dropzone">' +
        (hasSelection ? previewHtml : ICONS.upload) +
        '<h3 style="margin:0;font-size:1rem;color:var(--green-900);">' + esc(t('leafUploadTitle')) + '</h3>' +
        '<p style="margin:0;font-size:0.84rem;color:var(--text-secondary);">' + esc(t('leafUploadDesc')) + '</p>' +
        '<input type="file" id="leaf-file-input" accept="image/*" capture="environment" class="sr-only" />' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;width:100%;">' +
          '<button type="button" class="btn btn-primary btn-small" data-action="trigger-leaf-upload">' +
            ICONS.upload + '<span>' + esc(t('leafUploadBtn')) + '</span>' +
          '</button>' +
          (hasSelection ?
            '<button type="button" class="btn btn-secondary btn-small" data-action="clear-leaf">' +
              esc(t('leafClearBtn')) +
            '</button>' : '') +
        '</div>' +
        (hasSelection && !state.leaf.showResult ?
          '<button type="button" class="btn btn-amber" data-action="show-leaf-sample">' +
            esc(t('leafShowSampleBtn')) +
          '</button>' : '') +
      '</section>' +

      '<section class="card">' +
        '<div class="section-head"><h3>' + esc(t('leafSamplePickerTitle')) + '</h3></div>' +
        '<div class="sample-leaf-grid">' + pickerHtml + '</div>' +
      '</section>' +

      resultHtml
    );
  }

  /* ---------------- Screen 5: Soil Advice ---------------- */
  function renderSoil() {
    var guidance = DATA.soilGuidance[state.soil.conditionId].default;
    var cropNote = DATA.soilCropNote[state.soil.cropId];
    var adviceList = state.lang === 'ta' ? guidance.adviceTa : guidance.adviceEn;
    var avoidList = state.lang === 'ta' ? guidance.avoidTa : guidance.avoidEn;

    var cropButtons = DATA.soilCrops.map(function (c) {
      var active = state.soil.cropId === c.id;
      return (
        '<button type="button" class="select-tile ' + (active ? 'active' : '') + '" data-action="pick-soil-crop" data-id="' + c.id + '" aria-pressed="' + active + '">' +
          '<span>' + esc(state.lang === 'ta' ? c.nameTa : c.nameEn) + '</span>' +
          (active ? ICONS.checkCircle : '') +
        '</button>'
      );
    }).join('');

    var condButtons = DATA.soilConditions.map(function (c) {
      var active = state.soil.conditionId === c.id;
      return (
        '<button type="button" class="select-tile ' + (active ? 'active' : '') + '" data-action="pick-soil-cond" data-id="' + c.id + '" aria-pressed="' + active + '">' +
          '<span>' + esc(state.lang === 'ta' ? c.nameTa : c.nameEn) + '</span>' +
          (active ? ICONS.checkCircle : '') +
        '</button>'
      );
    }).join('');

    return (
      '<div class="page-heading">' +
        '<h2>' + esc(t('soilTitle')) + '</h2>' +
        '<p>' + esc(t('soilSub')) + '</p>' +
      '</div>' +

      '<div class="notice-banner info">' +
        ICONS.info +
        '<div><strong>' + esc(t('officerReminderTitle')) + '</strong>' + esc(t('soilHonestyBanner')) + '</div>' +
      '</div>' +

      '<section class="card">' +
        '<div class="section-head"><h3>' + esc(t('soilStepCrop')) + '</h3></div>' +
        '<div class="choice-grid">' + cropButtons + '</div>' +
      '</section>' +

      '<section class="card">' +
        '<div class="section-head"><h3>' + esc(t('soilStepFeel')) + '</h3></div>' +
        '<div class="choice-stack">' + condButtons + '</div>' +
      '</section>' +

      '<section class="card" aria-live="polite">' +
        '<h3 style="margin:0 0 6px;font-size:1rem;color:var(--green-900);">' + esc(t('soilAdviceHeading')) + '</h3>' +
        '<ul class="clean-list">' +
          adviceList.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') +
        '</ul>' +
        '<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--green-50);font-size:0.86rem;color:var(--green-900);font-weight:600;">' +
          esc(state.lang === 'ta' ? cropNote.ta : cropNote.en) +
        '</div>' +
        '<h4 style="margin:12px 0 4px;font-size:0.9rem;color:var(--action-text);">' + esc(t('soilAvoidHeading')) + '</h4>' +
        '<ul class="clean-list">' +
          avoidList.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') +
        '</ul>' +
        '<p style="margin:12px 0 0;font-size:0.8rem;color:var(--text-muted);font-weight:600;">' + esc(t('soilWaterGoalNote')) + '</p>' +
      '</section>' +

      '<section class="card future-card">' +
        '<span class="future-badge">' + esc(state.lang === 'ta' ? 'கட்டம் 2 · எதிர்காலம் (செயல்பாட்டில் இல்லை)' : 'Phase 2 · Future (Not live)') + '</span>' +
        '<h3>' + esc(t('soilFutureCardTitle')) + '</h3>' +
        '<p>' + esc(t('soilFutureCardBody')) + '</p>' +
      '</section>'
    );
  }

  /* ---------------- Screen 6: Market Prices ---------------- */
  function renderMarket() {
    var q = state.market.search.trim().toLowerCase();
    var mFilter = state.market.marketFilter;

    var marketOptions = [];
    DATA.marketPrices.forEach(function (p) {
      var key = p.marketEn.split(' ')[0];
      var labelTa = p.marketTa.split(' ')[0];
      if (!marketOptions.some(function (m) { return m.key === key; })) {
        marketOptions.push({ key: key, en: key, ta: labelTa });
      }
    });

    var filtered = DATA.marketPrices.filter(function (p) {
      var matchesMarket = mFilter === 'all' || p.marketEn.indexOf(mFilter) === 0;
      var matchesQuery = !q ||
        p.cropTa.toLowerCase().indexOf(q) !== -1 ||
        p.cropEn.toLowerCase().indexOf(q) !== -1 ||
        p.marketTa.toLowerCase().indexOf(q) !== -1 ||
        p.marketEn.toLowerCase().indexOf(q) !== -1;
      return matchesMarket && matchesQuery;
    });

    var rowsHtml = '';
    if (filtered.length === 0) {
      rowsHtml =
        '<div class="card empty-state">' +
          ICONS.market +
          '<h3>' + esc(t('marketEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('marketEmptyBody')) + '</p>' +
          '<button type="button" class="btn btn-secondary btn-small" style="margin-top:12px;" data-action="clear-market-filter">' +
            esc(t('marketClearFilter')) +
          '</button>' +
        '</div>';
    } else {
      rowsHtml = '<div class="price-list">' + filtered.map(function (p) {
        var trendText = p.trend === 'up' ? t('marketTrendUp') : (p.trend === 'down' ? t('marketTrendDown') : t('marketTrendFlat'));
        var arrow = p.trend === 'up' ? '↑ ' : (p.trend === 'down' ? '↓ ' : '→ ');
        return (
          '<article class="card price-card">' +
            '<div class="price-crop-info">' +
              '<strong>' + esc(state.lang === 'ta' ? p.cropTa : p.cropEn) + '</strong>' +
              '<span>' + esc(state.lang === 'ta' ? p.marketTa : p.marketEn) + '</span>' +
              '<span class="sample-tag-inline" style="margin-top:5px;">' + esc(t('sampleDataShort')) + '</span>' +
            '</div>' +
            '<div class="price-amount">' +
              '<strong>' + esc(p.price) + '</strong>' +
              '<small>' + esc(state.lang === 'ta' ? p.unitTa : p.unitEn) + '</small>' +
              '<span class="trend-pill ' + p.trend + '">' + arrow + esc(trendText) + ' (' + esc(p.changeTa) + ')</span>' +
            '</div>' +
          '</article>'
        );
      }).join('') + '</div>';
    }

    var filterButtons =
      '<button type="button" class="filter-pill ' + (mFilter === 'all' ? 'active' : '') + '" data-action="market-filter" data-val="all">' + esc(t('marketAllMarkets')) + '</button>' +
      marketOptions.map(function (m) {
        return '<button type="button" class="filter-pill ' + (mFilter === m.key ? 'active' : '') + '" data-action="market-filter" data-val="' + esc(m.key) + '">' + esc(state.lang === 'ta' ? m.ta : m.en) + '</button>';
      }).join('');

    return (
      '<div class="page-heading">' +
        '<h2>' + esc(t('marketTitle')) + '</h2>' +
        '<p>' + esc(t('marketSub')) + '</p>' +
      '</div>' +

      '<div class="market-prominent-banner" role="alert">' +
        ICONS.alertTriangle +
        '<div>' +
          '<strong>' + esc(t('marketSampleBannerTitle')) + '</strong>' +
          '<p>' + esc(t('marketSampleBannerBody')) + '</p>' +
        '</div>' +
      '</div>' +

      '<div class="field-group">' +
        '<label for="market-search" class="sr-only">' + esc(t('marketSearchPlaceholder')) + '</label>' +
        '<input type="search" id="market-search" class="text-input" value="' + esc(state.market.search) + '" placeholder="' + esc(t('marketSearchPlaceholder')) + '" />' +
      '</div>' +

      '<div class="filter-pills" role="group" aria-label="Filter by sample market">' + filterButtons + '</div>' +

      rowsHtml
    );
  }

  /* ---------------- Screen 7: About, SDG 2 & Phases ---------------- */
  function renderAbout() {
    var p1 = t('aboutPhase1Items');
    var p2 = t('aboutPhase2Items');

    return (
      '<button type="button" class="btn btn-ghost btn-small" style="align-self:flex-start;" data-action="nav" data-route="home">' +
        ICONS.back + '<span>' + esc(t('aboutBackBtn')) + '</span>' +
      '</button>' +

      '<div class="page-heading">' +
        '<h2>' + esc(t('aboutTitle')) + '</h2>' +
        '<p>' + esc(t('aboutSub')) + '</p>' +
      '</div>' +

      '<section class="card">' +
        '<h3 style="margin:0 0 6px;color:var(--green-900);">' + esc(t('aboutPurposeTitle')) + '</h3>' +
        '<p style="margin:0;font-size:0.92rem;color:var(--text-secondary);">' + esc(t('aboutPurposeBody')) + '</p>' +
      '</section>' +

      '<section class="card" style="background:var(--green-50);border-color:var(--green-600);">' +
        '<h3 style="margin:0 0 6px;color:var(--green-900);">' + esc(t('aboutSdgTitle')) + '</h3>' +
        '<p style="margin:0;font-size:0.9rem;color:var(--text-primary);">' + esc(t('aboutSdgBody')) + '</p>' +
      '</section>' +

      '<section class="card phase-card-1">' +
        '<span class="reviewer-badge" style="margin-bottom:6px;">' + esc(state.lang === 'ta' ? 'இப்போது உள்ளது · Available now' : 'Available now') + '</span>' +
        '<h3 style="margin:0 0 6px;font-size:1rem;color:var(--green-900);">' + esc(t('aboutPhase1Title')) + '</h3>' +
        '<ul class="clean-list">' + p1.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '</section>' +

      '<section class="card phase-card-2">' +
        '<span class="future-badge">' + esc(state.lang === 'ta' ? 'எதிர்காலம் · Future (Not operational)' : 'Future — Not operational') + '</span>' +
        '<h3 style="margin:0 0 6px;font-size:1rem;color:#4c1d95;">' + esc(t('aboutPhase2Title')) + '</h3>' +
        '<ul class="clean-list">' + p2.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>' +
      '</section>' +

      '<section class="notice-banner">' +
        ICONS.alertTriangle +
        '<div><strong>' + esc(t('aboutTargetTitle')) + '</strong>' + esc(t('aboutTargetBody')) + '</div>' +
      '</section>' +

      '<section class="notice-banner info">' +
        ICONS.info +
        '<div><strong>' + esc(t('aboutDisclaimerTitle')) + '</strong>' + esc(t('aboutDisclaimerBody')) + '</div>' +
      '</section>' +

      '<section class="card">' +
        '<h3 style="margin:0 0 4px;font-size:0.96rem;color:var(--green-900);">' + esc(t('aboutPrivacyTitle')) + '</h3>' +
        '<p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">' + esc(t('aboutPrivacyBody')) + '</p>' +
      '</section>'
    );
  }

  /* ---------------- Main Render ---------------- */
  function render() {
    document.documentElement.lang = state.lang;
    var skipLink = document.getElementById('skip-link');
    if (skipLink) skipLink.textContent = t('skipToContent');

    var mainEl = appRoot.querySelector('.main-content');
    var prevScroll = mainEl ? mainEl.scrollTop : 0;

    if (!state.session) {
      appRoot.innerHTML = renderLoginScreen();
    } else {
      appRoot.innerHTML = renderAppShell();
    }

    var nextMain = appRoot.querySelector('.main-content');
    if (nextMain && state.session) {
      nextMain.scrollTop = prevScroll;
    }

    bindDynamicInputs();
  }

  function bindDynamicInputs() {
    var demoForm = document.getElementById('demo-login-form');
    if (demoForm) {
      demoForm.addEventListener('submit', function (e) {
        e.preventDefault();
        performDemoCredentialLogin();
      });
    }

    var personalForm = document.getElementById('personal-login-form');
    if (personalForm) {
      personalForm.addEventListener('submit', function (e) {
        e.preventDefault();
        performPersonalSignIn();
      });
    }

    var demoPhone = document.getElementById('demo-phone');
    if (demoPhone) {
      demoPhone.addEventListener('input', function (e) {
        state.loginForm.demoPhone = e.target.value;
      });
    }
    var demoPw = document.getElementById('demo-pw');
    if (demoPw) {
      demoPw.addEventListener('input', function (e) {
        state.loginForm.demoPw = e.target.value;
      });
    }

    var pName = document.getElementById('personal-name');
    if (pName) {
      pName.addEventListener('input', function (e) {
        state.loginForm.personalName = e.target.value;
      });
    }
    var pPhone = document.getElementById('personal-phone');
    if (pPhone) {
      pPhone.addEventListener('input', function (e) {
        state.loginForm.personalPhone = e.target.value;
      });
    }
    var pPw = document.getElementById('personal-pw');
    if (pPw) {
      pPw.addEventListener('input', function (e) {
        state.loginForm.personalPw = e.target.value;
      });
    }

    var leafInput = document.getElementById('leaf-file-input');
    if (leafInput) {
      leafInput.addEventListener('change', function (e) {
        var file = e.target.files && e.target.files[0];
        if (!file) return;
        handleLeafFile(file);
      });
    }

    var dropzone = document.getElementById('leaf-dropzone');
    if (dropzone) {
      dropzone.addEventListener('dragover', function (e) {
        e.preventDefault();
        dropzone.classList.add('drag-over');
      });
      dropzone.addEventListener('dragleave', function () {
        dropzone.classList.remove('drag-over');
      });
      dropzone.addEventListener('drop', function (e) {
        e.preventDefault();
        dropzone.classList.remove('drag-over');
        var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file && file.type.indexOf('image/') === 0) {
          handleLeafFile(file);
        }
      });
    }

    var marketSearch = document.getElementById('market-search');
    if (marketSearch) {
      marketSearch.addEventListener('input', function (e) {
        var pos = e.target.selectionStart;
        state.market.search = e.target.value;
        render();
        var ref = document.getElementById('market-search');
        if (ref) {
          ref.focus();
          try { ref.setSelectionRange(pos, pos); } catch (err) {}
        }
      });
    }
  }

  function handleLeafFile(file) {
    var reader = new FileReader();
    reader.onload = function (evt) {
      state.leaf.uploadedDataUrl = evt.target.result;
      state.leaf.uploadedName = file.name;
      // Do NOT pretend AI analyzed it — show clearly labeled sample result!
      state.leaf.selectedSampleId = DATA.sampleLeafCards[0].id;
      state.leaf.showResult = true;
      render();
      showToast(state.lang === 'ta' ? 'மாதிரி முடிவு காட்டப்படுகிறது (AI ஆய்வு அல்ல).' : 'Showing labeled sample result (not analyzed by AI).');
    };
    reader.readAsDataURL(file);
  }

  /* ---------------- Global Event Delegation ---------------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) {
      if (e.target === modalRoot) closeModal();
      return;
    }

    var action = btn.getAttribute('data-action');

    if (action === 'toggle-lang') {
      stopSpeech(false);
      state.lang = state.lang === 'ta' ? 'en' : 'ta';
      saveState();
      render();
    } else if (action === 'login-tab') {
      state.loginTab = btn.getAttribute('data-tab');
      state.loginErrors = {};
      render();
    } else if (action === 'toggle-pw') {
      state.loginShowPw = !state.loginShowPw;
      render();
    } else if (action === 'demo-quick-login') {
      performDemoSignIn();
    } else if (action === 'open-forgot') {
      openForgotPasswordModal();
    } else if (action === 'modal-close') {
      closeModal();
    } else if (action === 'modal-demo-enter') {
      closeModal();
      performDemoSignIn();
    } else if (action === 'modal-clear-mock') {
      try { localStorage.removeItem(STORAGE_KEY); } catch (err) {}
      state.session = null;
      state.loginForm.personalName = '';
      state.loginForm.personalPhone = '';
      state.loginForm.personalPw = '';
      state.helpfulVote = null;
      closeModal();
      render();
      showToast(t('forgotClearedToast'));
    } else if (action === 'logout') {
      logout();
    } else if (action === 'nav') {
      stopSpeech(false);
      state.route = btn.getAttribute('data-route') || 'home';
      render();
      var main = appRoot.querySelector('.main-content');
      if (main) main.scrollTop = 0;
    } else if (action === 'listen-today') {
      speakText(
        DATA.todayWeather.adviceTa + ' ' + DATA.todayWeather.extraTa,
        DATA.todayWeather.adviceEn + ' ' + DATA.todayWeather.extraEn,
        'today'
      );
    } else if (action === 'feedback') {
      var vote = btn.getAttribute('data-vote');
      state.helpfulVote = vote;
      saveState();
      render();
      showToast(vote === 'yes' ? t('helpfulThanksYes') : t('helpfulThanksNo'));
    } else if (action === 'select-zone') {
      stopSpeech(false);
      state.selectedZoneId = btn.getAttribute('data-zone');
      render();
    } else if (action === 'filter-field') {
      state.fieldFilter = btn.getAttribute('data-val');
      var matching = DATA.fieldZones.filter(function (z) {
        return state.fieldFilter === 'all' || z.status === state.fieldFilter;
      });
      if (matching.length && !matching.some(function (z) { return z.id === state.selectedZoneId; })) {
        state.selectedZoneId = matching[0].id;
      }
      render();
    } else if (action === 'listen-zone') {
      var zid = btn.getAttribute('data-zone');
      var zone = DATA.fieldZones.find(function (z) { return z.id === zid; });
      if (zone) {
        speakText(zone.nameTa + '. ' + zone.actionTa, zone.nameEn + '. ' + zone.actionEn, 'zone-' + zone.id);
      }
    } else if (action === 'trigger-leaf-upload') {
      var inp = document.getElementById('leaf-file-input');
      if (inp) inp.click();
    } else if (action === 'pick-sample-leaf') {
      state.leaf.uploadedDataUrl = null;
      state.leaf.uploadedName = '';
      state.leaf.selectedSampleId = btn.getAttribute('data-id');
      state.leaf.showResult = true;
      render();
    } else if (action === 'show-leaf-sample') {
      state.leaf.showResult = true;
      render();
    } else if (action === 'clear-leaf') {
      state.leaf.uploadedDataUrl = null;
      state.leaf.uploadedName = '';
      state.leaf.selectedSampleId = null;
      state.leaf.showResult = false;
      render();
    } else if (action === 'pick-soil-crop') {
      state.soil.cropId = btn.getAttribute('data-id');
      render();
    } else if (action === 'pick-soil-cond') {
      state.soil.conditionId = btn.getAttribute('data-id');
      render();
    } else if (action === 'market-filter') {
      state.market.marketFilter = btn.getAttribute('data-val');
      render();
    } else if (action === 'clear-market-filter') {
      state.market.search = '';
      state.market.marketFilter = 'all';
      render();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modalRoot.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Preload TTS voices where supported
  if ('speechSynthesis' in window && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = function () {
      try { window.speechSynthesis.getVoices(); } catch (e) {}
    };
  }

  // Initial render — ALWAYS starts on Login screen if no active session
  render();
})();
