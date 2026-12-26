// Payment and license service settings: paste your live URLs here before launch.
const BUY_URL_5 = "https://app.lava.top/products/c93eecc6-0d59-4f1f-b260-e5cfe36e5690";
const BUY_URL_8 = "https://app.lava.top/products/3b9e4053-3a56-49b6-b883-b472c5ff16d8";
const BUY_URL_12 = "https://app.lava.top/products/edd60002-e1a1-41c1-89a4-7dd039e9a836";
const BUY_URL_15 = "https://app.lava.top/products/e8ce5092-3daa-4ad6-948f-ff6472024ccf";
const LICENSE_WORKER_URL = "https://archimedes-license-worker.vallerian1999.workers.dev";
const BUY_URLS = {
  p5: BUY_URL_5,
  p8: BUY_URL_8,
  p12: BUY_URL_12,
  p15: BUY_URL_15
};
let L = 'en', selPkg = 'p5', activeKey = '', activePlan = '';
const PKGS = {
  free: { p: "FREE", max: 3, cred: 1, id: "", en: "Free Trial • 3 tickets (1x per 24h)", ru: "Бесплатный тест • 3 билета (1 раз в 24ч)" },
  p5:   { p: "$5", max: 100, cred: 1, en: "1 Run • up to 100 tickets", ru: "1 расчёт • до 100 билетов" },
  p8:   { p: "$8", max: 200, cred: 1, en: "1 Run • up to 200 tickets", ru: "1 расчёт • до 200 билетов" },
  p12:  { p: "$12", max: 100, cred: 4, en: "Multi-Pack: 4 Runs • 100 tickets each", ru: "Мульти-пакет: 4 расчёта • по 100 билетов" },
  p15:  { p: "$15", max: 200, cred: 4, en: "VIP Pack: 4 Runs • 200 tickets each", ru: "VIP-пакет: 4 расчёта • по 200 билетов" }
};
const CONTACTS_TEXT = {
  en: "CONTACTS & SUPPORT\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nResponse time: 12–24 hours.",
  ru: "КОНТАКТЫ И ПОДДЕРЖКА\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nВремя ответа: 12–24 часа."
};

function isFreeLocked() {
  const ts = parseInt(localStorage.getItem('arc_free_ts') || '0');
  return (Date.now() - ts) < 86400000;
}

function trackEvent(name, params) {
  if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
}

function renderPaidAccess() {
  const access = document.getElementById('paid-access');
  const buy = document.getElementById('buy-key');
  const input = document.getElementById('key-in');
  const item = PKGS[selPkg];
  if (selPkg === 'free') {
    access.style.display = 'none';
    return;
  }

  access.style.display = 'flex';
  buy.href = BUY_URLS[selPkg] || '#buy-' + selPkg.slice(1);
  buy.textContent = T[L].buyKey + ' (' + item.p + ')';
  input.placeholder = T[L].keyPlaceholder;
  document.getElementById('t-act').textContent = T[L].activateKey;
  document.getElementById('key-instructions').textContent = T[L].keyInstructions;
}

function renderCards() {
  const isRu = L === 'ru', locked = isFreeLocked();
  const keys = ['free', 'p5', 'p8', 'p12', 'p15'];
  document.getElementById('pkg-cards').innerHTML = keys.map(k => {
    const item = PKGS[k], act = selPkg === k;
    const brd = act ? '#d4af37' : '#33394d';
    const bg = act ? 'rgba(212,175,55,0.16)' : '#161922';
    const pCol = k === 'free' ? '#10b981' : '#d4af37';
    let desc = isRu ? item.ru : item.en;
    if (k === 'free' && locked) desc = isRu ? 'Использовано (доступно через 24ч)' : 'Used today (resets in 24h)';
    return '<div onclick="pickPkg(\'' + k + '\')" style="cursor:pointer;border:2px solid ' + brd + ';background:' + bg + ';padding:10px;border-radius:8px;transition:0.2s">' +
      '<div style="font-size:17px;font-weight:bold;color:' + pCol + ';margin-bottom:4px">' + item.p + '</div>' +
      '<div style="font-size:12px;color:#e2e8f0;line-height:1.3">' + desc + '</div></div>';
  }).join('');

  const cur = PKGS[selPkg], qRow = document.getElementById('qty-row'), cntIn = document.getElementById('cnt');
  if (selPkg === 'free') {
    qRow.style.display = 'none';
    cntIn.value = 3;
    document.getElementById('t-hint').textContent = locked
      ? (isRu ? 'Бесплатный тест на сегодня уже использован. Выберите любой платный пакет выше.' : 'Daily free trial already used. Please select a paid package above.')
      : (isRu ? 'Выбран бесплатный тест на 3 билета (доступен 1 раз в 24 часа).' : 'Free 3-ticket trial selected (available once every 24 hours).');
  } else {
    qRow.style.display = 'flex';
    cntIn.max = cur.max;
    if (parseInt(cntIn.value) > cur.max || parseInt(cntIn.value) < 5) cntIn.value = cur.max;
    document.getElementById('t-hint').textContent = isRu
      ? 'Выбран пакет ' + cur.p + ' (' + cur.ru + '). Нажмите «Собрать и подготовить набор» ниже.'
      : 'Selected ' + cur.p + ' (' + cur.en + '). Click "Generate Number Set" below.';
  }
  renderPaidAccess();
}

function pickPkg(k) {
  if (k !== selPkg) {
    activeKey = '';
    activePlan = '';
    document.getElementById('key-msg').textContent = '';
    document.getElementById('dl').style.display = 'none';
  }
  selPkg = k;
  document.getElementById('cnt').value = PKGS[k].max;
  renderCards();
  if (document.getElementById('res').style.display === 'block') prep();
}

function setL(lang, btn) {
  L = lang;
  const btns = document.getElementsByClassName('l-btn');
  for (let i = 0; i < btns.length; i++) btns[i].classList.remove('act');
  if (btn) btn.classList.add('act');
  const d = T[L], isRu = L === 'ru';

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.getElementById('t-logo').textContent = d.logo;
  document.getElementById('t-offer-title').textContent = d.offerTitle;
  document.getElementById('t-offer-text').textContent = d.offerText;
  document.getElementById('t-l1').textContent = d.l1;
  document.getElementById('t-l2').textContent = d.l2;
  document.getElementById('t-l3').textContent = d.l3;
  document.getElementById('t-l4').textContent = isRu ? '4. Выберите тариф или бесплатный тест:' : '4. Select Package or Free Trial:';
  document.getElementById('t-qty-lbl').textContent = isRu ? 'Билетов в текущем сете:' : 'Tickets in current set:';
  document.getElementById('opt-w').textContent = d.optW;
  document.getElementById('opt-f').textContent = d.optF;
  document.getElementById('opt-fan').textContent = d.optFan;
  document.getElementById('opt-p').textContent = d.optP;
  document.getElementById('t-gen').textContent = d.gen;
  document.getElementById('t-rst').textContent = isRu ? '🔄 Сбросить' : '🔄 Reset';
  document.getElementById('t-ready').textContent = d.ready;
  document.getElementById('t-act').textContent = d.activateKey;
  document.getElementById('dl').textContent = d.dlBtn;
  document.getElementById('t-can-h').textContent = d.canH;
  document.getElementById('t-cant-h').textContent = d.cantH;
  document.getElementById('t-faq-h').textContent = d.faqH;
  document.getElementById('t-warn-h').textContent = d.warnH;
  document.getElementById('t-warn-p').textContent = d.warnP;
  document.getElementById('t-terms').textContent = d.terms;
  document.getElementById('t-priv').textContent = d.priv;
  document.getElementById('t-cont').textContent = isRu ? 'Контакты' : 'Contacts';
  document.getElementById('t-cook').textContent = d.cook;
  document.getElementById('t-can-list').innerHTML = d.can.map(x => '<li>' + x + '</li>').join('');
  document.getElementById('t-cant-list').innerHTML = d.cant.map(x => '<li>' + x + '</li>').join('');
  document.getElementById('faq-list').innerHTML = d.faq.map(x => '<div class="faq-item"><div class="faq-q">' + x.q + '</div><div>' + x.a + '</div></div>').join('');

  renderCards();
  updD();
}

function updD() {
  const s = document.getElementById('sch').value;
  document.getElementById('s-desc').textContent = T[L].sDesc[s];
  document.getElementById('s-cond').textContent = T[L].sCond[s];
}

function resetAll() {
  document.getElementById('res').style.display = 'none';
  document.getElementById('out').style.display = 'none';
  document.getElementById('fav').value = '';
  activeKey = '';
  activePlan = '';
  document.getElementById('key-msg').textContent = '';
  pickPkg('p5');
}

function prep() {
  const isRu = L === 'ru', cur = PKGS[selPkg];
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';

  if (selPkg === 'free') {
    renderPaidAccess();
    if (isFreeLocked()) {
      document.getElementById('pay-note').textContent = isRu ? 'Бесплатный тест на сегодня уже использован. Выберите платный пакет выше.' : 'Daily free trial already used. Please select a paid package above.';
      document.getElementById('dl').style.display = 'none';
    } else {
      document.getElementById('pay-note').textContent = T[L].freeNote;
      document.getElementById('dl').style.display = 'inline-block';
    }
    return;
  }

  let c = parseInt(document.getElementById('cnt').value) || cur.max;
  c = Math.min(cur.max, Math.max(5, c));
  document.getElementById('cnt').value = c;

  document.getElementById('dl').style.display = 'none';
  renderPaidAccess();
  document.getElementById('pay-note').textContent = isRu
    ? 'Введите лицензионный ключ для выбранного пакета (' + cur.p + '), чтобы запустить расчёт.'
    : 'Enter a license key for the selected package (' + cur.p + ') to run the calculation.';

  if (activeKey && activePlan === selPkg) {
    const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
    if ((creds[activeKey] || 0) > 0) {
      document.getElementById('dl').style.display = 'inline-block';
      document.getElementById('pay-note').textContent = T[L].keyRunsLeft + creds[activeKey];
    } else {
      document.getElementById('key-msg').textContent = T[L].keyExhausted;
    }
  }
}

async function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase();
  const msg = document.getElementById('key-msg');
  const button = document.getElementById('t-act');
  const originalText = button.textContent;
  const setError = text => { msg.textContent = '✖ ' + text; msg.style.color = '#ef4444'; };
  activeKey = '';
  activePlan = '';
  document.getElementById('dl').style.display = 'none';
  if (!val) { setError(T[L].keyInvalid); return; }
  if (LICENSE_WORKER_URL.includes('YOUR-WORKER')) {
    setError(T[L].keyWorkerConfigError);
    return;
  }

  button.disabled = true;
  msg.textContent = T[L].keyChecking;
  msg.style.color = '#94a3b8';
  try {
    const response = await fetch(LICENSE_WORKER_URL + '/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key: val })
    });
    if (response.status === 429) { setError(T[L].keyRateLimited); return; }
    const result = await response.json();
    if (!response.ok || result.valid !== true) {
      setError(result.error === 'runs_exhausted' ? T[L].keyExhausted : (response.status >= 500 ? T[L].keyServiceError : T[L].keyInvalid));
      return;
    }

    const pkgType = result.packageId;
    const pkg = PKGS[pkgType];
    if (!pkg || result.runs !== pkg.cred || result.maxTickets !== pkg.max ||
        !Number.isInteger(result.remainingRuns) || result.remainingRuns < 0 || result.remainingRuns > pkg.cred) {
      setError(T[L].keyServiceError);
      return;
    }
    const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
    creds[val] = result.remainingRuns;
    if (result.remainingRuns <= 0) {
      localStorage.setItem('arc_creds', JSON.stringify(creds));
      setError(T[L].keyExhausted);
      return;
    }
    localStorage.setItem('arc_creds', JSON.stringify(creds));

    activeKey = val;
    activePlan = pkgType;
    selPkg = pkgType;
    const cntIn = document.getElementById('cnt');
    if (parseInt(cntIn.value) > pkg.max) cntIn.value = pkg.max;
    renderCards();
    msg.textContent = '✔ ' + T[L].keyActivated + creds[val] + ' (' + pkg.max + ' tickets/run).';
    msg.style.color = '#10b981';
    document.getElementById('dl').style.display = 'inline-block';
    trackEvent('activate_key', { package_id: pkgType });
    prep();
    await gen();
    if (document.getElementById('out').style.display === 'block') {
      document.getElementById('out').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  } catch (error) {
    setError(T[L].keyServiceError);
    console.error('License key verification failed:', error);
  } finally {
    button.disabled = false;
    button.textContent = T[L].activateKey || originalText;
  }
}

async function gen() {
  const d = T[L], f = document.getElementById('lot').value, s = document.getElementById('sch').value, isRu = L === 'ru';
  let c = parseInt(document.getElementById('cnt').value) || 100;
  let remainingRuns = null;

  if (selPkg === 'free') {
    if (isFreeLocked()) {
      document.getElementById('pay-note').textContent = isRu ? 'Бесплатный тест на сегодня уже использован. Выберите платный пакет выше.' : 'Daily free trial already used. Please select a paid package above.';
      document.getElementById('dl').style.display = 'none';
      return;
    }
    localStorage.setItem('arc_free_ts', Date.now().toString());
    renderCards();
    document.getElementById('dl').style.display = 'none';
  } else {
    if (!activeKey || activePlan !== selPkg) {
      document.getElementById('dl').style.display = 'none';
      document.getElementById('key-msg').textContent = T[L].keyInvalid;
      document.getElementById('key-msg').style.color = '#ef4444';
      return;
    }
    const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
    if ((creds[activeKey] || 0) <= 0) {
      document.getElementById('dl').style.display = 'none';
      document.getElementById('key-msg').textContent = T[L].keyExhausted;
      document.getElementById('key-msg').style.color = '#ef4444';
      return;
    }
    c = Math.min(PKGS[selPkg].max, Math.max(5, c));
    document.getElementById('cnt').value = c;
    const panel = document.querySelector('.panel');
    const dlButton = document.getElementById('dl');
    panel.style.pointerEvents = 'none';
    dlButton.disabled = true;
    try {
      const response = await fetch(LICENSE_WORKER_URL + '/consume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: activeKey, tickets: c })
      });
      if (response.status === 429) {
        document.getElementById('key-msg').textContent = T[L].keyRateLimited;
        document.getElementById('key-msg').style.color = '#ef4444';
        return;
      }
      const result = await response.json();
      if (result.error === 'runs_exhausted') {
        document.getElementById('key-msg').textContent = T[L].keyExhausted;
        document.getElementById('key-msg').style.color = '#ef4444';
        document.getElementById('dl').style.display = 'none';
        activeKey = '';
        activePlan = '';
        return;
      }
      const pkg = PKGS[selPkg];
      if (!response.ok || result.valid !== true || result.packageId !== selPkg ||
          result.runs !== pkg.cred || result.maxTickets !== pkg.max ||
          !Number.isInteger(result.remainingRuns) || result.remainingRuns < 0 || result.remainingRuns >= pkg.cred) {
        document.getElementById('key-msg').textContent = T[L].keyServiceError;
        document.getElementById('key-msg').style.color = '#ef4444';
        return;
      }
      remainingRuns = result.remainingRuns;
    } catch (error) {
      document.getElementById('key-msg').textContent = T[L].keyServiceError;
      document.getElementById('key-msg').style.color = '#ef4444';
      console.error('License run could not be consumed:', error);
      return;
    } finally {
      panel.style.pointerEvents = '';
      dlButton.disabled = false;
    }
  }

  trackEvent('generate_wheel', { lottery: f, system: s, package_id: selPkg });
  let p = 5, m = 36, b = 0, bCount = 1;
  if (f === '5-69') { p = 5; m = 69; b = 26; }
  if (f === '5-70') { p = 5; m = 70; b = 24; }
  if (f === '5-50') { p = 5; m = 50; b = 12; bCount = 2; }
  if (f === '6-45') { p = 6; m = 45; }
  if (f === '6-43') { p = 6; m = 43; }
  if (f === '6-49') { p = 6; m = 49; }

  const rawFav = document.getElementById('fav').value.split(/[\s,]+/), favs = [];
  for (let i = 0; i < rawFav.length; i++) { let n = parseInt(rawFav[i]); if (n >= 1 && n <= m && !favs.includes(n) && favs.length < 3) favs.push(n); }
  let pool = [...favs], ps = s === 'wheeling' ? Math.min(m, p * 3) : m;
  while (pool.length < ps) { let r = Math.floor(Math.random() * m) + 1; if (!pool.includes(r)) pool.push(r); }

  let lines = [d.txtTitle + ' | ' + f + ' | ' + s.toUpperCase() + ' | ' + c];
  if (favs.length > 0) lines.push(d.txtFav + ': ' + favs.join(', '));
  lines.push('--------------------------------------------------');
  let anchor = pool[0];
  for (let i = 1; i <= c; i++) {
    let t = [], att = 0;
    while (att < 30) {
      t = favs.length > 0 ? [...favs] : (s === 'fan' ? [anchor] : []);
      while (t.length < p) { let x = pool[Math.floor(Math.random() * pool.length)]; if (!t.includes(x)) t.push(x); }
      if (s === 'parity') { let ev = t.filter(n => n % 2 === 0).length; if (Math.abs(ev - (p - ev)) <= 2) break; } else break;
      att++;
    }
    t.sort((a, b) => a - b);
    let str = d.txtTicket + ' #' + i + ':  ' + t.join(' - ');
    if (b > 0) str += bCount === 1 ? '  + (' + ((i % b) || b) + ')' : '  + (' + ((i % b) || b) + ', ' + (((i + 3) % b) || b) + ')';
    lines.push(str);
  }
  let txt = lines.join('\n'), o = document.getElementById('out');
  o.innerText = txt; o.style.display = 'block';
  let a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' }));
  a.download = 'Archimedes_Set_' + f + '.txt';
  a.click();
  trackEvent('download_txt', { lottery: f, package_id: selPkg });

  if (activeKey) {
    const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
    creds[activeKey] = remainingRuns;
    localStorage.setItem('arc_creds', JSON.stringify(creds));
    const msg = document.getElementById('key-msg');
    if (remainingRuns === 0) {
      document.getElementById('dl').style.display = 'none';
      if (msg) msg.textContent = '✔ ' + T[L].keyExhausted;
      activeKey = '';
      activePlan = '';
    } else {
      if (msg) msg.textContent = '✔ ' + T[L].keyRunsLeft + remainingRuns;
    }
  }
}

function openM(type) {
  document.getElementById('m-title').textContent = type === 'contacts' ? (L === 'ru' ? 'Контакты' : 'Contacts') : T[L][type === 'terms' ? 'terms' : 'priv'];
  document.getElementById('m-body').textContent = type === 'contacts' ? (L === 'ru' ? CONTACTS_TEXT.ru : CONTACTS_TEXT.en) : T[L][type === 'terms' ? 'mTerms' : 'mPriv'];
  document.getElementById('modal').style.display = 'flex';
}
function closeM() { document.getElementById('modal').style.display = 'none'; }
function hideC() { document.getElementById('cookie').style.display = 'none'; }
document.getElementById('buy-key').addEventListener('click', function () {
  trackEvent('click_buy', { package_id: selPkg, price: PKGS[selPkg].p });
});
setL('en', document.querySelector('.l-btn'));
