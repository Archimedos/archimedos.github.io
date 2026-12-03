const LAVA_BASE = "https://app.lava.top/" + "products/";
const LAVA_LINKS = {
  t1: LAVA_BASE + "c93eecc6-0d59-4f1f-b260-e5cfe36e5690",
  t2: LAVA_BASE + "3b9e4053-3a56-49b6-b883-b472c5ff16d8",
  t3: LAVA_BASE + "edd60002-e1a1-41c1-89a4-7dd039e9a836",
  t4: LAVA_BASE + "e8ce5092-3daa-4ad6-948f-ff6472024ccf"
};

const KEYS_100 = Array.of("ARC-105-M11","ARC-105-K24","ARC-105-P37","ARC-105-R49","ARC-105-T52","ARC-312-A33","ARC-312-B46","ARC-312-C59","ARC-312-D72","ARC-312-E85");
const KEYS_200 = Array.of("ARC-208-M22","ARC-208-K35","ARC-208-P48","ARC-208-R61","ARC-208-T74","ARC-415-A44","ARC-415-B57","ARC-415-C60","ARC-415-D83","ARC-415-E96");
let activeKey = "";

function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase();
  const msg = document.getElementById('key-msg');
  const used = JSON.parse(localStorage.getItem('arc_used') || '[]');

  if (used.includes(val)) {
    msg.textContent = L === 'ru' ? '✖ Этот ключ уже был использован.' : '✖ This license key has already been used.';
    msg.style.color = '#ef4444';
    return;
  }

  let maxAllowed = 0;
  if (KEYS_100.includes(val)) maxAllowed = 100;
  if (KEYS_200.includes(val)) maxAllowed = 200;

  if (maxAllowed > 0) {
    let req = parseInt(document.getElementById('cnt').value) || 12;
    if (req > maxAllowed) {
      document.getElementById('cnt').value = maxAllowed;
      calc();
    }
    activeKey = val;
    document.getElementById('dl').style.display = 'inline-block';
    msg.textContent = L === 'ru' ? '✔ Ключ принят (лимит до ' + maxAllowed + ' билетов). Скачайте файл ниже!' : '✔ Key accepted (up to ' + maxAllowed + ' lines). Download below!';
    msg.style.color = '#10b981';
  } else {
    msg.textContent = L === 'ru' ? '✖ Неверный лицензионный ключ.' : '✖ Invalid license key.';
    msg.style.color = '#ef4444';
  }
}

const origGen = gen;
gen = function() {
  origGen();
  if (activeKey) {
    const used = JSON.parse(localStorage.getItem('arc_used') || '[]');
    used.push(activeKey);
    localStorage.setItem('arc_used', JSON.stringify(used));
    activeKey = "";
    document.getElementById('dl').style.display = 'none';
    const msg = document.getElementById('key-msg');
    if (msg) msg.textContent = L === 'ru' ? '✔ Файл скачан, ключ погашен.' : '✔ File downloaded, key redeemed.';
  }
};

function prep() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  if (c !== 3 && c < 5) { c = 5; document.getElementById('cnt').value = 5; calc(); }
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';
  document.getElementById('pay-row').style.display = 'none';
  const oldLava = document.getElementById('lava-box');
  if (oldLava) oldLava.remove();
  activeKey = "";

  if (c === 3) {
    document.getElementById('pay-note').textContent = Reflect.get(T, L).freeNote;
    document.getElementById('dl').style.display = 'inline-block';
    return;
  }

  document.getElementById('dl').style.display = 'none';
  const isRu = L === 'ru';
  document.getElementById('pay-note').textContent = isRu
    ? 'Выберите подходящий пакет (оплата картой / PayPal) и получите лицензионный ключ:'
    : 'Select a package (Card / PayPal) to receive your instant license key:';

  const box = document.createElement('div');
  box.id = 'lava-box';
  box.style.cssText = 'background:#161922;border:1px solid #33394d;padding:15px;border-radius:8px;margin-bottom:15px';

  const b1 = isRu ? '💳 1 Формат • до 100 ($5)' : '💳 1 Format • up to 100 ($5)';
  const b2 = isRu ? '💳 1 Формат • до 200 ($8)' : '💳 1 Format • up to 200 ($8)';
  const b3 = isRu ? '👑 Все форматы • до 100 ($12)' : '👑 All Formats • up to 100 ($12)';
  const b4 = isRu ? '👑 Все форматы • до 200 ($15)' : '👑 All Formats • up to 200 ($15)';
  const kLbl = isRu ? 'Введите полученный лицензионный ключ:' : 'Enter your License Key:';
  const kBtn = isRu ? 'Активировать' : 'Activate';

  box.innerHTML =
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-bottom:14px">' +
      '<a href="' + LAVA_LINKS.t1 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#d4af37;text-align:center">' + b1 + '</a>' +
      '<a href="' + LAVA_LINKS.t2 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#d4af37;text-align:center">' + b2 + '</a>' +
      '<a href="' + LAVA_LINKS.t3 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#10b981;color:#10b981;text-align:center">' + b3 + '</a>' +
      '<a href="' + LAVA_LINKS.t4 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#10b981;color:#10b981;text-align:center">' + b4 + '</a>' +
    '</div>' +
    '<div style="border-top:1px solid #33394d;padding-top:12px;font-size:13px">' +
      '<div style="margin-bottom:6px;color:#94a3b8">' + kLbl + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<input type="text" id="key-in" placeholder="ARC-..." style="padding:8px;width:180px;text-transform:uppercase;font-family:monospace">' +
        '<button class="p-btn" onclick="checkKey()">' + kBtn + '</button>' +
      '</div>' +
      '<div id="key-msg" style="margin-top:6px;font-size:12px"></div>' +
    '</div>';

  document.getElementById('pay-row').before(box);
}
