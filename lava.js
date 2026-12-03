const LAVA_BASE = "https://lava.top" + "products/";
const LAVA_LINKS = {
  t1: LAVA_BASE + "c93eecc6-0d59-4f1f-b260-e5cfe36e5690",
  t2: LAVA_BASE + "3b9e4053-3a56-49b6-b883-b472c5ff16d8",
  t3: LAVA_BASE + "edd60002-e1a1-41c1-89a4-7dd039e9a836",
  t4: LAVA_BASE + "e8ce5092-3daa-4ad6-948f-ff6472024ccf"
};

const KEYS_100 = Array.of("ARC-105-M11","ARC-105-K24","ARC-105-P37","ARC-105-R49","ARC-105-T52","ARC-312-A33","ARC-312-B46","ARC-312-C59","ARC-312-D72","ARC-312-E85");
const KEYS_200 = Array.of("ARC-208-M22","ARC-208-K35","ARC-208-P48","ARC-208-R61","ARC-208-T74","ARC-415-A44","ARC-415-B57","ARC-415-C60","ARC-415-D83","ARC-415-E96");
let activeKey = "";

function resetAll() {
  document.getElementById('res').style.display = 'none';
  document.getElementById('out').style.display = 'none';
  document.getElementById('fav').value = '';
  document.getElementById('cnt').value = 100;
  activeKey = "";
  calc();
}

function buildShowcase() {
  const isRu = L === 'ru';
  const pBox = document.querySelector('.presets');
  if (pBox) {
    pBox.innerHTML =
      '<button class="pr-btn free" onclick="setC(3)" data-val="3">' + (isRu ? '3 — Бесплатный тест (1 раз)' : '3 — Free Trial (1x)') + '</button>' +
      '<button class="pr-btn active-preset" onclick="setC(100)" data-val="100">' + (isRu ? '100 — Стандарт' : '100 — Standard') + '</button>' +
      '<button class="pr-btn" onclick="setC(200)" data-val="200">' + (isRu ? '200 — Максимум' : '200 — Maximum') + '</button>' +
      '<input type="number" id="cnt" value="100" min="3" max="200" oninput="calc()">';
  }
  const priceDiv = document.querySelector('.price');
  if (priceDiv) {
    priceDiv.style.display = 'block';
    priceDiv.innerHTML =
      '<div style="font-size:12px;color:#d4af37;text-transform:uppercase;margin-bottom:8px;font-weight:bold">' +
        (isRu ? 'Доступные тарифы (оплата картой / PayPal):' : 'Available Packages (Card / PayPal):') +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;font-size:13px">' +
        '<a href="' + LAVA_LINKS.t1 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#e2e8f0;text-align:center">' + (isRu ? '1 Формат • до 100 — <b style="color:#d4af37">$5</b>' : '1 Format • up to 100 — <b style="color:#d4af37">$5</b>') + '</a>' +
        '<a href="' + LAVA_LINKS.t2 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#e2e8f0;text-align:center">' + (isRu ? '1 Формат • до 200 — <b style="color:#d4af37">$8</b>' : '1 Format • up to 200 — <b style="color:#d4af37">$8</b>') + '</a>' +
        '<a href="' + LAVA_LINKS.t3 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#10b981;color:#e2e8f0;text-align:center">' + (isRu ? 'Все форматы • до 100 — <b style="color:#10b981">$12</b>' : 'All Formats • up to 100 — <b style="color:#10b981">$12</b>') + '</a>' +
        '<a href="' + LAVA_LINKS.t4 + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#10b981;color:#e2e8f0;text-align:center">' + (isRu ? 'Все форматы • до 200 — <b style="color:#10b981">$15</b>' : 'All Formats • up to 200 — <b style="color:#10b981">$15</b>') + '</a>' +
      '</div>';
  }
  if (!document.getElementById('rst-btn')) {
    const rBtn = document.createElement('button');
    rBtn.id = 'rst-btn';
    rBtn.className = 'p-btn';
    rBtn.style.cssText = 'width:100%;margin-top:10px;color:#94a3b8;font-size:13px';
    rBtn.onclick = resetAll;
    document.getElementById('t-gen').after(rBtn);
  }
  document.getElementById('rst-btn').textContent = isRu ? '🔄 Сбросить и начать заново' : '🔄 Reset & Start Over';
}

const origSetL = setL;
setL = function(lang, btn) { origSetL(lang, btn); buildShowcase(); };

function calc() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  highlightPreset(c);
}

function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase();
  const msg = document.getElementById('key-msg');
  const used = JSON.parse(localStorage.getItem('arc_used') || '[]');
  if (used.includes(val)) {
    msg.textContent = L === 'ru' ? '✖ Этот ключ уже был использован.' : '✖ This key has already been used.';
    msg.style.color = '#ef4444';
    return;
  }
  let maxAllowed = KEYS_100.includes(val) ? 100 : (KEYS_200.includes(val) ? 200 : 0);
  if (maxAllowed > 0) {
    let req = parseInt(document.getElementById('cnt').value) || 100;
    if (req > maxAllowed) document.getElementById('cnt').value = maxAllowed;
    activeKey = val;
    document.getElementById('dl').style.display = 'inline-block';
    msg.textContent = L === 'ru' ? '✔ Ключ принят (до ' + maxAllowed + ' билетов). Нажмите зеленую кнопку!' : '✔ Key accepted (up to ' + maxAllowed + ' lines). Click green button!';
    msg.style.color = '#10b981';
  } else {
    msg.textContent = L === 'ru' ? '✖ Неверный лицензионный ключ.' : '✖ Invalid license key.';
    msg.style.color = '#ef4444';
  }
}

const origGen = gen;
gen = function() {
  let c = parseInt(document.getElementById('cnt').value) || 100;
  if (c === 3) localStorage.setItem('arc_free_done', '1');
  origGen();
  if (activeKey) {
    const used = JSON.parse(localStorage.getItem('arc_used') || '[]');
    used.push(activeKey);
    localStorage.setItem('arc_used', JSON.stringify(used));
    activeKey = "";
    document.getElementById('dl').style.display = 'none';
  }
};

function prep() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  if (c !== 3 && c < 5) { c = 5; document.getElementById('cnt').value = 5; }
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';
  document.getElementById('pay-row').style.display = 'none';
  const oldLava = document.getElementById('lava-box');
  if (oldLava) oldLava.remove();
  activeKey = "";

  if (c === 3) {
    if (localStorage.getItem('arc_free_done') === '1') {
      document.getElementById('pay-note').textContent = L === 'ru' ? 'Бесплатная проба уже использована. Выберите пакет выше (от $5).' : 'Free trial already used. Please select a package above (from $5).';
      document.getElementById('dl').style.display = 'none';
    } else {
      document.getElementById('pay-note').textContent = Reflect.get(T, L).freeNote;
      document.getElementById('dl').style.display = 'inline-block';
    }
    return;
  }

  document.getElementById('dl').style.display = 'none';
  const isRu = L === 'ru';
  document.getElementById('pay-note').textContent = isRu ? 'Оплатите выбранный пакет выше и введите полученный лицензионный ключ:' : 'Purchase a package above and enter your License Key below:';
  const box = document.createElement('div');
  box.id = 'lava-box';
  box.style.cssText = 'background:#161922;border:1px solid #33394d;padding:12px;border-radius:8px;margin-bottom:15px;display:flex;gap:8px;flex-wrap:wrap;align-items:center';
  box.innerHTML =
    '<input type="text" id="key-in" placeholder="ARC-..." style="padding:8px;width:180px;text-transform:uppercase;font-family:monospace">' +
    '<button class="p-btn" style="border-color:#d4af37;color:#d4af37" onclick="checkKey()">' + (isRu ? 'Активировать ключ' : 'Activate Key') + '</button>' +
    '<div id="key-msg" style="width:100%;font-size:12px;margin-top:4px"></div>';
  document.getElementById('pay-row').before(box);
}

buildShowcase();
