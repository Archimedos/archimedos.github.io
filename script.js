let L = 'en', selPkg = 'p5', activeKey = '';
const LAVA = "https:/" + "/app.lava.top/products/";
const PKGS = {
  free: { p: "FREE", max: 3, cred: 1, id: "", en: "Free Trial • 3 tickets (1x per 24h)", ru: "Бесплатный тест • 3 билета (1 раз в 24ч)" },
  p5:   { p: "$5", max: 100, cred: 1, id: "c93eecc6-0d59-4f1f-b260-e5cfe36e5690", en: "1 Run • up to 100 tickets", ru: "1 расчёт • до 100 билетов" },
  p8:   { p: "$8", max: 200, cred: 1, id: "3b9e4053-3a56-49b6-b883-b472c5ff16d8", en: "1 Run • up to 200 tickets", ru: "1 расчёт • до 200 билетов" },
  p12:  { p: "$12", max: 100, cred: 4, id: "edd60002-e1a1-41c1-89a4-7dd039e9a836", en: "Multi-Pack: 4 Runs • 100 tickets each", ru: "Мульти-пакет: 4 расчёта • по 100 билетов" },
  p15:  { p: "$15", max: 200, cred: 4, id: "e8ce5092-3daa-4ad6-948f-ff6472024ccf", en: "VIP Pack: 4 Runs • 200 tickets each", ru: "VIP-пакет: 4 расчёта • по 200 билетов" }
};
const KEY_MAP = {
  "ARC-105-M11":"p5","ARC-105-K24":"p5","ARC-105-P37":"p5","ARC-105-R49":"p5","ARC-105-T52":"p5",
  "ARC-208-M22":"p8","ARC-208-K35":"p8","ARC-208-P48":"p8","ARC-208-R61":"p8","ARC-208-T74":"p8",
  "ARC-312-A33":"p12","ARC-312-B46":"p12","ARC-312-C59":"p12","ARC-312-D72":"p12","ARC-312-E85":"p12",
  "ARC-415-A44":"p15","ARC-415-B57":"p15","ARC-415-C60":"p15","ARC-415-D83":"p15","ARC-415-E96":"p15"
};
const CONTACTS_TEXT = {
  en: "CONTACTS & SUPPORT\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nResponse time: 12–24 hours.",
  ru: "КОНТАКТЫ И ПОДДЕРЖКА\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nВремя ответа: 12–24 часа."
};

function isFreeLocked() {
  const ts = parseInt(localStorage.getItem('arc_free_ts') || '0');
  return (Date.now() - ts) < 86400000;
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
}

function pickPkg(k) {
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

  document.getElementById('t-logo').textContent = d.logo;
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
  document.getElementById('t-act').textContent = isRu ? 'Активировать' : 'Activate Key';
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
  pickPkg('p5');
}

function prep() {
  const isRu = L === 'ru', cur = PKGS[selPkg];
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';
  document.getElementById('pay-action').innerHTML = '';
  activeKey = '';

  if (selPkg === 'free') {
    document.getElementById('key-box').style.display = 'none';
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
  document.getElementById('key-box').style.display = 'flex';
  document.getElementById('key-msg').textContent = '';
  document.getElementById('pay-note').textContent = isRu
    ? 'Шаг 1: Оплатите выбранный пакет (' + cur.p + '). Шаг 2: Введите полученный ключ ниже:'
    : 'Step 1: Pay for your selected package (' + cur.p + '). Step 2: Enter your license key below:';

  const btnTxt = isRu ? '💳 Перейти к оплате ' + cur.p + ' (Карта / PayPal)' : '💳 Proceed to Payment ' + cur.p + ' (Card / PayPal)';
  document.getElementById('pay-action').innerHTML =
    '<a href="' + LAVA + cur.id + '" target="_blank" class="p-btn" style="display:inline-block;text-decoration:none;border-color:#d4af37;color:#d4af37;font-weight:bold;padding:12px 20px">' + btnTxt + '</a>';
}

function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase(), msg = document.getElementById('key-msg'), isRu = L === 'ru';
  const pkgType = KEY_MAP[val];
  if (!pkgType) { msg.textContent = isRu ? '✖ Неверный лицензионный ключ.' : '✖ Invalid license key.'; msg.style.color = '#ef4444'; return; }

  const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
  if (creds[val] === undefined) creds[val] = PKGS[pkgType].cred;
  if (creds[val] <= 0) { msg.textContent = isRu ? '✖ Все расчёты по этому ключу уже использованы.' : '✖ All runs for this key have been used.'; msg.style.color = '#ef4444'; return; }

  const maxAllowed = PKGS[pkgType].max;
  let req = parseInt(document.getElementById('cnt').value) || maxAllowed;
  if (req > maxAllowed) document.getElementById('cnt').value = maxAllowed;

  activeKey = val;
  document.getElementById('dl').style.display = 'inline-block';
  msg.textContent = isRu
    ? '✔ Ключ принят! Доступно расчётов: ' + creds[val] + ' из ' + PKGS[pkgType].cred + ' (до ' + maxAllowed + ' билетов).'
    : '✔ Key accepted! Runs available: ' + creds[val] + ' of ' + PKGS[pkgType].cred + ' (up to ' + maxAllowed + ' tickets).';
  msg.style.color = '#10b981';
}

function gen() {
  const d = T[L], f = document.getElementById('lot').value, s = document.getElementById('sch').value, isRu = L === 'ru';
  let c = parseInt(document.getElementById('cnt').value) || 100;

  if (selPkg === 'free') {
    localStorage.setItem('arc_free_ts', Date.now().toString());
    renderCards();
  }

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

  if (activeKey) {
    const creds = JSON.parse(localStorage.getItem('arc_creds') || '{}');
    creds[activeKey] = Math.max(0, (creds[activeKey] || 1) - 1);
    localStorage.setItem('arc_creds', JSON.stringify(creds));
    const msg = document.getElementById('key-msg');
    if (creds[activeKey] === 0) {
      document.getElementById('dl').style.display = 'none';
      if (msg) msg.textContent = isRu ? '✔ Файл скачан. Все расчёты по ключу использованы.' : '✔ Downloaded. All runs for this key are now used.';
      activeKey = '';
    } else {
      if (msg) msg.textContent = isRu ? '✔ Файл скачан! Осталось расчётов по ключу: ' + creds[activeKey] : '✔ Downloaded! Runs remaining on key: ' + creds[activeKey];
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
setL('en', document.querySelector('.l-btn'));
