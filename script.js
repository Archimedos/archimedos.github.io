let L = 'en', activeKey = '';
const LAVA = "https:/" + "/app.lava.top/products/";
const PKGS = [
  { id: "c93eecc6-0d59-4f1f-b260-e5cfe36e5690", p: "$5", en: "1 Format • All 4 Systems • up to 100 tickets", ru: "1 Формат • Все 4 системы • до 100 билетов", c: "#d4af37" },
  { id: "3b9e4053-3a56-49b6-b883-b472c5ff16d8", p: "$8", en: "1 Format • All 4 Systems • up to 200 tickets", ru: "1 Формат • Все 4 системы • до 200 билетов", c: "#d4af37" },
  { id: "edd60002-e1a1-41c1-89a4-7dd039e9a836", p: "$12", en: "All Formats • All 4 Systems • up to 100 tickets", ru: "Все форматы • Все 4 системы • до 100 билетов", c: "#10b981" },
  { id: "e8ce5092-3daa-4ad6-948f-ff6472024ccf", p: "$15", en: "All Formats • All 4 Systems • up to 200 tickets", ru: "Все форматы • Все 4 системы • до 200 билетов", c: "#10b981" }
];
const KEYS_100 = ["ARC-105-M11","ARC-105-K24","ARC-105-P37","ARC-105-R49","ARC-105-T52","ARC-312-A33","ARC-312-B46","ARC-312-C59","ARC-312-D72","ARC-312-E85"];
const KEYS_200 = ["ARC-208-M22","ARC-208-K35","ARC-208-P48","ARC-208-R61","ARC-208-T74","ARC-415-A44","ARC-415-B57","ARC-415-C60","ARC-415-D83","ARC-415-E96"];
const CONTACTS_TEXT = {
  en: "CONTACTS & SUPPORT\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nResponse time: 12–24 hours.",
  ru: "КОНТАКТЫ И ПОДДЕРЖКА\n\n• Email: segizmund1@yahoo.com\n• Telegram: @Willy_8\n\nВремя ответа: 12–24 часа."
};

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
  document.getElementById('t-l4').textContent = isRu ? '4. Выберите количество билетов:' : '4. Select Ticket Quantity:';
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

  const freeUsed = localStorage.getItem('arc_free_done') === '1';
  const curVal = document.getElementById('cnt') ? document.getElementById('cnt').value : 100;
  document.getElementById('preset-row').innerHTML =
    '<button class="pr-btn free" onclick="setC(3)" data-val="3" ' + (freeUsed ? 'disabled style="opacity:0.4;cursor:not-allowed"' : '') + '>' + (isRu ? (freeUsed ? '3 — Тест использован' : '3 — Бесплатный тест (1 раз)') : (freeUsed ? '3 — Trial Used' : '3 — Free Trial (1x)')) + '</button>' +
    '<button class="pr-btn" onclick="setC(100)" data-val="100">' + (isRu ? '100 билетов' : '100 Tickets') + '</button>' +
    '<button class="pr-btn" onclick="setC(200)" data-val="200">' + (isRu ? '200 билетов' : '200 Tickets') + '</button>' +
    '<input type="number" id="cnt" value="' + curVal + '" min="3" max="200" oninput="calc()">';
  document.getElementById('t-hint').textContent = isRu ? 'Бесплатный тест на 3 билета доступен 1 раз. Для расчёта от 5 до 200 билетов выберите подходящий пакет ниже:' : 'Free 3-ticket trial is available once. For 5 to 200 tickets, select a license package below:';

  document.getElementById('pkg-title').textContent = isRu ? 'Выберите и оплатите лицензионный пакет (Карта / PayPal):' : 'Select & Purchase a License Package (Card / PayPal):';
  document.getElementById('pkg-grid').innerHTML = PKGS.map(k =>
    '<a href="' + LAVA + k.id + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:' + k.c + ';display:flex;flex-direction:column;justify-content:space-between;padding:12px">' +
    '<div style="font-size:18px;font-weight:bold;color:' + k.c + ';margin-bottom:4px">' + k.p + '</div>' +
    '<div style="font-size:12px;color:#e2e8f0">' + (isRu ? k.ru : k.en) + '</div></a>'
  ).join('');

  updD(); calc();
}
function setC(num) { document.getElementById('cnt').value = num; calc(); }
function updD() {
  const s = document.getElementById('sch').value;
  document.getElementById('s-desc').textContent = T[L].sDesc[s];
  document.getElementById('s-cond').textContent = T[L].sCond[s];
}
function calc() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  const pBtns = document.getElementsByClassName('pr-btn');
  for (let i = 0; i < pBtns.length; i++) pBtns[i].classList.toggle('active-preset', parseInt(pBtns[i].getAttribute('data-val')) === c);
}
function resetAll() {
  document.getElementById('res').style.display = 'none';
  document.getElementById('out').style.display = 'none';
  document.getElementById('fav').value = '';
  document.getElementById('cnt').value = 100;
  activeKey = '';
  calc();
}
function prep() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  if (c !== 3 && c < 5) { c = 5; document.getElementById('cnt').value = 5; calc(); }
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';
  activeKey = '';

  if (c === 3) {
    document.getElementById('key-box').style.display = 'none';
    if (localStorage.getItem('arc_free_done') === '1') {
      document.getElementById('pay-note').textContent = L === 'ru' ? 'Бесплатный тест уже использован. Выберите пакет от $5 выше.' : 'Free trial already used. Please choose a package from $5 above.';
      document.getElementById('dl').style.display = 'none';
    } else {
      document.getElementById('pay-note').textContent = T[L].freeNote;
      document.getElementById('dl').style.display = 'inline-block';
    }
    return;
  }
  document.getElementById('dl').style.display = 'none';
  document.getElementById('key-box').style.display = 'flex';
  document.getElementById('key-msg').textContent = '';
  document.getElementById('pay-note').textContent = L === 'ru' ? 'Оплатите один из пакетов выше и введите полученный лицензионный ключ:' : 'Purchase a package above and enter your License Key below:';
}
function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase(), msg = document.getElementById('key-msg');
  const used = JSON.parse(localStorage.getItem('arc_used') || '[]');
  if (used.includes(val)) { msg.textContent = L === 'ru' ? '✖ Этот ключ уже использован.' : '✖ Key already used.'; msg.style.color = '#ef4444'; return; }
  let max = KEYS_100.includes(val) ? 100 : (KEYS_200.includes(val) ? 200 : 0);
  if (max > 0) {
    if ((parseInt(document.getElementById('cnt').value) || 100) > max) { document.getElementById('cnt').value = max; calc(); }
    activeKey = val;
    document.getElementById('dl').style.display = 'inline-block';
    msg.textContent = L === 'ru' ? '✔ Ключ принят (до ' + max + ' билетов). Скачайте файл!' : '✔ Key accepted (up to ' + max + ' tickets). Download below!';
    msg.style.color = '#10b981';
  } else { msg.textContent = L === 'ru' ? '✖ Неверный ключ.' : '✖ Invalid key.'; msg.style.color = '#ef4444'; }
}
function gen() {
  const d = T[L], f = document.getElementById('lot').value, s = document.getElementById('sch').value;
  let c = parseInt(document.getElementById('cnt').value) || 100;
  if (c === 3) { localStorage.setItem('arc_free_done', '1'); setL(L, document.querySelector('.l-btn.act')); }
  else c = Math.min(200, Math.max(5, c));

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
    const used = JSON.parse(localStorage.getItem('arc_used') || '[]');
    used.push(activeKey);
    localStorage.setItem('arc_used', JSON.stringify(used));
    activeKey = '';
    document.getElementById('dl').style.display = 'none';
    document.getElementById('key-msg').textContent = L === 'ru' ? '✔ Файл скачан, ключ погашен.' : '✔ File downloaded, key redeemed.';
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
