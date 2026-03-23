/* ═══════════════════════════════════════════
   HUDUMA ZETU v1.1 — APPLICATION LOGIC
   Full SW ↔ EN i18n · Navy + Red palette
═══════════════════════════════════════════ */
'use strict';

/* ── STATE ── */
const HZ = {
  lang: localStorage.getItem('hz_lang') || 'sw',
  assisted: false,
  offline: false,
  currentSlide: 0,
  currentView: 'landing',
  statsAnimated: false,
  nudgeSent: false,
};

/* ── SERVICES DATA ── */
const SERVICES = [
  { id:'passport',  cat:'id',        icon:'🛂', sw:'Passport',           en:'Passport',                    dept:'eCitizen / Immigration' },
  { id:'nid',       cat:'id',        icon:'🪪', sw:'Kitambulisho',        en:'National ID',                 dept:'NIIMS / Huduma Centre' },
  { id:'dci',       cat:'id',        icon:'🔍', sw:'Tabia Nzuri (DCI)',   en:'Good Conduct Cert',           dept:'DCI' },
  { id:'birth',     cat:'id',        icon:'👶', sw:'Cheti cha Kuzaliwa',  en:'Birth Certificate',           dept:'Vital Statistics' },
  { id:'death',     cat:'id',        icon:'📜', sw:'Cheti cha Kifo',      en:'Death Certificate',           dept:'Vital Statistics' },
  { id:'marriage',  cat:'id',        icon:'💍', sw:'Cheti cha Ndoa',      en:'Marriage Certificate',        dept:'Vital Statistics' },
  { id:'police',    cat:'id',        icon:'🚔', sw:'OB ya Polisi',        en:'Police Abstract',             dept:'National Police' },
  { id:'kra',       cat:'tax',       icon:'🧾', sw:'KRA PIN & Returns',   en:'KRA Tax Returns',             dept:'Kenya Revenue Authority' },
  { id:'nssf',      cat:'tax',       icon:'💼', sw:'NSSF',                en:'NSSF Pension',                dept:'NSSF' },
  { id:'ntsa',      cat:'transport', icon:'🚗', sw:'Leseni ya Gari',      en:'Driving Licence',             dept:'NTSA' },
  { id:'vehicle',   cat:'transport', icon:'🏎️', sw:'Usajili wa Gari',     en:'Vehicle Registration',        dept:'NTSA' },
  { id:'nhif',      cat:'health',    icon:'🏥', sw:'NHIF / SHA',          en:'Health Insurance',            dept:'NHIF / SHA' },
  { id:'helb',      cat:'edu',       icon:'🎓', sw:'HELB Mkopo',          en:'HELB Student Loan',           dept:'Higher Education Loans' },
  { id:'cbc',       cat:'edu',       icon:'📋', sw:'CBC / KCSE / KNEC',   en:'CBC / KCSE Results',          dept:'KNEC' },
  { id:'nemis',     cat:'edu',       icon:'🏫', sw:'Usajili Shule',       en:'School Registration',         dept:'NEMIS' },
  { id:'biz',       cat:'biz',       icon:'🏢', sw:'Biashara',            en:'Business Permit',             dept:'Business Registration' },
  { id:'county',    cat:'biz',       icon:'🎫', sw:'Kibali cha Kaunti',   en:'County Business Permit',      dept:'County Government' },
  { id:'court',     cat:'biz',       icon:'⚖️', sw:'Ada za Mahakama',     en:'Court Fees',                  dept:'Judiciary' },
  { id:'land',      cat:'land',      icon:'🏘️', sw:'Hati ya Ardhi',       en:'Land Title Deed',             dept:'Ministry of Lands' },
  { id:'mutation',  cat:'land',      icon:'📐', sw:'Mabadiliko ya Ardhi', en:'Land Mutation',               dept:'Land Registry' },
];

/* ── TRANSLATE ── */
function t(key) {
  return TRANSLATIONS[HZ.lang]?.[key] || TRANSLATIONS['sw'][key] || key;
}

/* ── APPLY ALL TRANSLATIONS TO DOM ── */
function applyTranslations() {
  const lang = HZ.lang;
  document.getElementById('html-root').lang = TRANSLATIONS[lang].htmlLang;
  document.title = t('metaTitle');

  // Simple text nodes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val !== undefined) el.textContent = val;
  });

  // innerHTML nodes (contain <strong>, <br> etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const val = t(key);
    if (val !== undefined) el.innerHTML = val;
  });

  // Placeholder attributes
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    const val = t(key);
    if (val !== undefined) el.placeholder = val;
  });

  // Title attributes
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const val = t(key);
    if (val !== undefined) el.title = val;
  });

  // Lang toggle buttons — all four toggles in page
  ['sw','en'].forEach(l => {
    document.querySelectorAll(`.ltb-${l}`).forEach(btn => {
      btn.classList.toggle('active', lang === l);
    });
  });

  // Update services grid with correct language
  renderServices('all');

  // Update chat welcome if visible
  const wb = document.getElementById('welcome-bubble');
  if (wb) wb.textContent = t('welcomeMsg');

  // Update offline banner
  document.getElementById('offline-text').textContent = t('offlineBanner');

  // Update assisted banner
  const ab = document.getElementById('assisted-banner-text');
  if (ab) ab.textContent = t('assistedOn');

  // Update sandbox info
  const si = document.getElementById('sandbox-info-text');
  if (si) si.innerHTML = t('sandboxInfo');

  // Update upsell
  const su = document.getElementById('sandbox-upsell-text');
  if (su) su.innerHTML = t('sandboxUpsell');
  const sub = document.getElementById('sandbox-upsell-btn');
  if (sub) sub.textContent = t('sandboxUpsellBtn');
}

/* ── SET LANGUAGE ── */
function setLang(lang) {
  HZ.lang = lang;
  localStorage.setItem('hz_lang', lang);
  applyTranslations();
}

/* ── ONBOARDING ── */
function goSlide(n) {
  const current = document.getElementById(`slide-${HZ.currentSlide}`);
  const next = document.getElementById(`slide-${n}`);
  if (current) current.classList.remove('active');
  if (next) next.classList.add('active');
  document.querySelectorAll('.ob-dot').forEach((d, i) => {
    d.classList.toggle('active', i === n);
  });
  HZ.currentSlide = n;
}

function skipOnboarding() {
  const ob = document.getElementById('onboarding');
  const app = document.getElementById('main-app');
  ob.style.opacity = '0';
  ob.style.transition = 'opacity .4s ease';
  setTimeout(() => {
    ob.classList.add('hidden');
    app.classList.remove('hidden');
    initApp();
  }, 400);
  localStorage.setItem('hz_onboarded', '1');
}

/* ── APP INIT ── */
function initApp() {
  applyTranslations();
  renderServices('all');
  setupScrollReveal();
  setupNavScroll();
  setupStatCounters();
  updatePhoneTime();
  setInterval(updatePhoneTime, 30000);
  setupOfflineDetection();
  showView('landing');
}

/* ── VIEWS ── */
function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${name}`);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    HZ.currentView = name;
  }
  document.querySelectorAll('.bnav-btn').forEach(b => b.classList.remove('active'));
  const map = { landing:'bn-home', sandbox:'bn-chat' };
  if (map[name]) document.getElementById(map[name])?.classList.add('active');
}

/* ── SERVICES ── */
function renderServices(filter) {
  const grid = document.getElementById('services-grid');
  if (!grid) return;
  document.querySelectorAll('.srv-chips .chip').forEach(c => {
    const f = c.dataset.filter;
    c.classList.toggle('active', f === filter);
  });
  const filtered = filter === 'all' ? SERVICES : SERVICES.filter(s => s.cat === filter);
  grid.innerHTML = filtered.map(s => `
    <div class="srv-item" onclick="openServiceModal('${s.id}')">
      <div class="srv-icon">${s.icon}</div>
      <div class="srv-name">${HZ.lang === 'sw' ? s.sw : s.en}</div>
      <div class="srv-dept">${s.dept}</div>
    </div>
  `).join('');
}

function filterServices(cat) { renderServices(cat); }

/* ── SERVICE MODAL ── */
function openServiceModal(id) {
  const svc = SERVICE_MODAL_CONTENT[id];
  if (!svc) { openSandbox(id); return; }
  const lang = HZ.lang;
  const body = document.getElementById('svc-modal-body');
  document.getElementById('svc-modal-title').textContent = `${svc.icon} ${svc.title[lang]}`;
  const steps = svc.steps[lang].map(st => `
    <div class="svc-step">
      <div class="svc-step-n">${st.n}</div>
      <p>${st.text}</p>
    </div>`).join('');
  body.innerHTML = `
    <p class="svc-intro">${svc.intro[lang]}</p>
    <div class="svc-steps">${steps}</div>
    <div class="svc-cost">${svc.cost[lang]}</div>
    <button class="btn-p svc-try-btn" onclick="closeModal('modal-service');openSandbox('${id}')">
      ${t('svcTryBtn')}
    </button>`;
  document.getElementById('modal-service').classList.remove('hidden');
}

/* ── SANDBOX / AI CHAT ── */
function openSandbox(serviceId) {
  showView('sandbox');
  document.getElementById('sandbox-service-name').textContent = t('sandboxDefaultName');
  if (serviceId) {
    const svc = SERVICES.find(s => s.id === serviceId);
    if (svc) {
      document.getElementById('sandbox-service-name').textContent = HZ.lang === 'sw' ? svc.sw : svc.en;
      setTimeout(() => addBotMessage(getAIResponse(serviceId)), 400);
    }
  }
}

function startSandboxService(id) {
  const svc = SERVICES.find(s => s.id === id);
  if (!svc) return;
  document.getElementById('sandbox-service-name').textContent = HZ.lang === 'sw' ? svc.sw : svc.en;
  addUserMessage(HZ.lang === 'sw' ? svc.sw : svc.en);
  showTyping();
  setTimeout(() => { removeTyping(); addBotMessage(getAIResponse(id)); nudgeSignup(); }, 1700);
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  addUserMessage(text);
  showTyping();
  const key = detectIntent(text);
  setTimeout(() => { removeTyping(); addBotMessage(getAIResponse(key)); nudgeSignup(); }, 1900);
}

function addUserMessage(text) {
  const area = document.getElementById('chat-area');
  const div = document.createElement('div');
  div.className = 'chat-msg usr';
  div.innerHTML = `<div class="cm-bubble">${escHtml(text)}</div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function addBotMessage(text) {
  const area = document.getElementById('chat-area');
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.innerHTML = `
    <div class="cm-name">${t('aiName')}</div>
    <div class="cm-bubble">${text.replace(/\n/g, '<br>')}</div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function showTyping() {
  const area = document.getElementById('chat-area');
  const div = document.createElement('div');
  div.id = 'typing-indicator';
  div.className = 'chat-msg bot';
  div.innerHTML = `
    <div class="cm-name">${t('aiName')}</div>
    <div class="typing-bubble"><div class="tdot"></div><div class="tdot"></div><div class="tdot"></div></div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function removeTyping() { document.getElementById('typing-indicator')?.remove(); }

function nudgeSignup() {
  if (HZ.nudgeSent) return;
  HZ.nudgeSent = true;
  const area = document.getElementById('chat-area');
  const div = document.createElement('div');
  div.className = 'nudge-pill';
  div.innerHTML = t('sandboxUpsell');
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function getAIResponse(key) {
  return AI_RESPONSES[HZ.lang]?.[key] || AI_RESPONSES[HZ.lang]?.default;
}

function detectIntent(text) {
  const t2 = text.toLowerCase();
  const map = {
    passport: ['passport','pasipoti','kitabu cha kusafiria'],
    kra: ['kra','tax','kodi','returns','itax','pin ya kra'],
    ntsa: ['ntsa','leseni','gari','tims','driving','licence'],
    helb: ['helb','mkopo','loan','chuo kikuu','university'],
    nhif: ['nhif','sha','bima','hospitali','afya','health'],
    cbc: ['cbc','matokeo','knec','kpsea','kcse','nemis','results'],
    biz: ['biashara','business','kibali','permit','kampuni'],
    nid: ['kitambulisho','national id','id card','identity'],
  };
  for (const [k, kws] of Object.entries(map)) {
    if (kws.some(kw => t2.includes(kw))) return k;
  }
  return 'default';
}

/* ── LANGUAGE TOGGLE ── */
function setLang(lang) {
  HZ.lang = lang;
  localStorage.setItem('hz_lang', lang);
  HZ.nudgeSent = false;
  applyTranslations();
}

/* ── ASSISTED MODE ── */
function toggleAssisted() {
  HZ.assisted = !HZ.assisted;
  document.getElementById('assisted-toggle').classList.toggle('active', HZ.assisted);
  document.getElementById('assisted-banner').classList.toggle('hidden', !HZ.assisted);
  document.body.classList.toggle('assisted', HZ.assisted);
  const style = document.getElementById('assisted-style') || document.createElement('style');
  style.id = 'assisted-style';
  style.textContent = HZ.assisted
    ? `.btn-p,.btn-s{font-size:18px!important;padding:18px 34px!important;}.srv-icon{font-size:36px!important;}.srv-item{padding:22px 12px!important;}`
    : '';
  document.head.appendChild(style);
  if (HZ.assisted) showToast(t('assistedToast'), 'success');
}

/* ── OFFLINE MODE ── */
function toggleOffline() {
  HZ.offline = !HZ.offline;
  document.getElementById('offline-indicator').textContent = HZ.offline ? '🔴' : '🟢';
  if (HZ.offline) {
    document.getElementById('offline-banner').classList.remove('hidden');
    showToast(t('toastOffMode'), 'info');
  } else {
    document.getElementById('offline-banner').classList.add('hidden');
    showToast(t('toastOnMode'), 'success');
  }
}

function dismissOfflineBanner() { document.getElementById('offline-banner').classList.add('hidden'); }

function setupOfflineDetection() {
  window.addEventListener('offline', () => { if (!HZ.offline) toggleOffline(); });
  window.addEventListener('online',  () => { if (HZ.offline)  toggleOffline(); });
}

/* ── CYBER FINDER ── */
function openCyberFinder() {
  document.getElementById('modal-cyber').classList.remove('hidden');
  document.getElementById('cyber-results').innerHTML = '';
  document.getElementById('cyber-modal-title').textContent = t('cyberTitle');
  document.getElementById('cyber-modal-sub').textContent  = t('cyberSub');
  document.getElementById('cyber-input').placeholder      = t('cyberPlaceholder');
  document.getElementById('cyber-search-btn').textContent = t('cyberSearchBtn');
}

function searchCyber() {
  const val = document.getElementById('cyber-input').value.trim();
  const results = document.getElementById('cyber-results');
  if (!val) { showToast(HZ.lang === 'sw' ? 'Weka jina la mji wako' : 'Enter your town name', 'info'); return; }
  results.innerHTML = `<div style="text-align:center;color:#94a3b8;padding:20px;">${t('cyberSearching')}</div>`;
  setTimeout(() => {
    const cybres = [
      { name:`${val} Cyber Zone`,    dist:'0.3 km', hours:'8am–10pm',  services:'eCitizen, KRA, Printing' },
      { name:`${val} Digital Hub`,   dist:'0.7 km', hours:'7am–9pm',   services:'Printing, Scanning, eCitizen' },
      { name:`Huduma Centre ${val}`, dist:'1.2 km', hours:'8am–5pm',   services:'All Govt, M-Pesa' },
    ];
    results.innerHTML = cybres.map(c => `
      <div class="cyber-card">
        <div class="cyber-icon">🖥️</div>
        <div class="cyber-info">
          <strong>${c.name}</strong>
          <span>🕐 ${c.hours} · ${c.services}</span>
        </div>
        <span class="cyber-dist">${c.dist}</span>
      </div>`).join('');
    showToast(`${cybres.length} ${t('cyberFound')}`, 'success');
  }, 1200);
}

/* ── SIGN UP ── */
function openSignup() {
  const body = document.getElementById('auth-body');
  document.getElementById('auth-modal-title').textContent = t('authTitle');
  document.getElementById('auth-modal-sub').textContent   = t('authSub');
  // rebuild form with current translations
  body.innerHTML = buildAuthForm();
  document.getElementById('modal-signup').classList.remove('hidden');
}

function buildAuthForm() {
  return `
    <div class="soc-row">
      <button class="soc-btn" onclick="doSignupSuccess()"><span style="font-weight:900;color:#4285f4;">G</span> ${t('authGoogle')}</button>
      <button class="soc-btn" onclick="doSignupSuccess()"><span>📱</span> ${t('authMpesa')}</button>
    </div>
    <div class="fdiv"><span>${t('authOr')}</span></div>
    <div class="form-row">
      <div class="fg"><label class="flabel">${t('authFirstName')}</label><input class="finput" type="text" placeholder="Grace"/></div>
      <div class="fg"><label class="flabel">${t('authLastName')}</label><input class="finput" type="text" placeholder="Mutua"/></div>
    </div>
    <div class="fg"><label class="flabel">${t('authNationalId')}</label><input class="finput" type="text" placeholder="12345678" maxlength="8"/></div>
    <div class="fg"><label class="flabel">${t('authPhone')}</label><input class="finput" type="tel" placeholder="+254 7XX XXX XXX"/></div>
    <div class="fg">
      <label class="flabel">${t('authCounty')}</label>
      <select class="finput">
        <option value="">${t('authCountyPh')}</option>
        ${['Nairobi','Mombasa','Kisumu','Nakuru','Eldoret / Uasin Gishu','Machakos','Nyeri','Meru','Kakamega','Kiambu','Murang\'a','Kitui','Kericho','Embu','Nyamira','Kisii','Migori','Homa Bay','Siaya','Bungoma','Busia','Vihiga','Trans-Nzoia','West Pokot','Nandi','Baringo','Laikipia','Samburu','Isiolo','Marsabit','Mandera','Wajir','Garissa','Tana River','Lamu','Kilifi','Kwale','Taita-Taveta','Makueni','Kajiado','Narok','Bomet','Kirinyaga','Turkana','Nyandarua','Tharaka-Nithi','Kirinyaga'].map(c=>`<option>${c}</option>`).join('')}
      </select>
    </div>
    <div class="fg"><label class="flabel">${t('authPassword')}</label><input class="finput" type="password" placeholder="${t('authPasswordPh')}"/></div>
    <div class="security-note"><span>🔒</span><span>${t('authSecNote')}</span></div>
    <button class="btn-p full-btn" onclick="doSignupSuccess()">${t('authSubmit')}</button>
    <p class="form-foot">${t('authHaveAccount')} <a href="#" onclick="event.preventDefault()">${t('authLoginLink')}</a></p>
    <p class="form-note">${t('authTermsNote')} <a href="#">${t('authTerms')}</a> ${t('authAnd')} <a href="#">${t('authPrivacy')}</a></p>
  `;
}

function doSignupSuccess() {
  document.getElementById('auth-body').innerHTML = `
    <div class="success-body">
      <div class="success-icon">✅</div>
      <h3>${t('authSuccessTitle')}</h3>
      <p>${t('authSuccessDesc')}</p>
      <button class="btn-p" style="width:100%;justify-content:center;" onclick="closeModal('modal-signup');openSandbox()">${t('authSuccessBtn')}</button>
      <p style="font-size:12px;color:#94a3b8;margin-top:14px;">📱 ${t('authSuccessSms')}</p>
    </div>`;
  showToast(t('toastSignup'), 'success');
}

function closeModal(id) { document.getElementById(id)?.classList.add('hidden'); }
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) e.target.classList.add('hidden');
});

/* ── TOASTS ── */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success:'✅', error:'❌', info:'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'all .3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ── STATS COUNTER ── */
function setupStatCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !HZ.statsAnimated) {
        HZ.statsAnimated = true;
        document.querySelectorAll('.stat-n').forEach(el => animateCount(el, parseInt(el.dataset.target, 10)));
      }
    });
  }, { threshold: 0.4 });
  const sec = document.querySelector('.stats-section');
  if (sec) obs.observe(sec);
}

function animateCount(el, target) {
  let current = 0;
  const step = target / (1800 / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current >= 1000 ? Math.round(current).toLocaleString() : Math.round(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

/* ── SCROLL REVEAL ── */
function setupScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
  }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ── NAV SCROLL ── */
function setupNavScroll() {
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => nav?.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
}

/* ── PHONE CLOCK ── */
function updatePhoneTime() {
  const el = document.getElementById('phone-time');
  if (!el) return;
  const now = new Date();
  el.textContent = `${now.getHours()}:${String(now.getMinutes()).padStart(2,'0')}`;
}

/* ── UTILS ── */
function escHtml(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

/* ── BOOT ── */
document.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('hz_onboarded')) {
    document.getElementById('onboarding').classList.add('hidden');
    document.getElementById('main-app').classList.remove('hidden');
    initApp();
  } else {
    // Apply translations to onboarding too
    applyTranslations();
  }
});
