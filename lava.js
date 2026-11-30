const VALID_KEYS = Array.of("ARCH1LOT", "ARCHMONTH", "ARCHYEAR26", "ARCHFOREVER");

function goLava(path) {
  window.open("https://lava.top" + "products/" + path, "_blank");
}

function checkKey() {
  const val = document.getElementById('key-in').value.trim().toUpperCase();
  const msg = document.getElementById('key-msg');
  if (VALID_KEYS.includes(val)) {
    document.getElementById('dl').style.display = 'inline-block';
    msg.textContent = L === 'ru' ? '✔ Ключ принят! Нажмите зеленую кнопку ниже.' : '✔ Access Key accepted! Click below to download.';
    msg.style.color = '#10b981';
  } else {
    msg.textContent = L === 'ru' ? '✖ Неверный ключ доступа.' : '✖ Invalid access key.';
    msg.style.color = '#ef4444';
  }
}

function showCrypto() {
  const priceTxt = document.getElementById('prc').textContent;
  let cBox = document.getElementById('crypto-box');
  if (!cBox) {
    cBox = document.createElement('div');
    cBox.id = 'crypto-box';
    cBox.style.cssText = 'background:#161922;border:1px solid #d4af37;padding:15px;border-radius:8px;margin-top:15px;font-size:14px';
    document.getElementById('lava-box').appendChild(cBox);
  }
  const title = L === 'ru' ? 'Переведите ' + priceTxt + ' в USDT (Polygon / BEP20 / Arbitrum):' : 'Send ' + priceTxt + ' in USDT (Polygon / BEP20 / Arbitrum):';
  const btnTxt = L === 'ru' ? '📋 Скопировать адрес' : '📋 Copy Address';
  const doneTxt = L === 'ru' ? '✔ Я отправил перевод (Разблокировать файл)' : '✔ I have sent the transfer (Unlock File)';

  cBox.innerHTML = '<div style="display:flex;gap:15px;align-items:center;flex-wrap:wrap">' + makeQrSvg(WALLET) +
    '<div style="flex:1;min-width:200px"><div style="margin-bottom:8px;color:#d4af37;font-weight:bold">' + title + '</div>' +
    '<div style="word-break:break-all;font-family:monospace;background:#212533;padding:8px;border-radius:4px;margin-bottom:10px">' + WALLET + '</div>' +
    '<button class="p-btn" onclick="copyW()">' + btnTxt + '</button></div></div>' +
    '<button class="p-btn" style="margin-top:12px;border-color:#10b981;color:#10b981;width:100%" onclick="document.getElementById(\'dl\').style.display=\'inline-block\';this.remove()">' + doneTxt + '</button>';
}

function prep() {
  let c = parseInt(document.getElementById('cnt').value) || 5;
  if (c !== 3 && c < 5) { c = 5; document.getElementById('cnt').value = 5; calc(); }
  document.getElementById('res').style.display = 'block';
  document.getElementById('out').style.display = 'none';
  document.getElementById('pay-row').style.display = 'none';
  const oldLava = document.getElementById('lava-box');
  if (oldLava) oldLava.remove();

  if (c === 3) {
    document.getElementById('pay-note').textContent = Reflect.get(T, L).freeNote;
    document.getElementById('dl').style.display = 'inline-block';
    return;
  }

  document.getElementById('dl').style.display = 'none';
  const isRu = L === 'ru';
  document.getElementById('pay-note').textContent = isRu
    ? 'Выберите тариф (Карта / PayPal) или оплатите разовый сет в USDT:'
    : 'Choose a pass (Card / PayPal) or pay for a single set with Crypto (USDT):';

  const box = document.createElement('div');
  box.id = 'lava-box';
  box.style.cssText = 'background:#161922;border:1px solid #33394d;padding:15px;border-radius:8px;margin-bottom:15px';

  const p1 = "ffbe09ac-6e07-4260-9b73-d1e977a13d97/ddb570b6-089d-4be9-bec1-5beeebb97f9c";
  const p2 = "ffbe09ac-6e07-4260-9b73-d1e977a13d97/1332dd17-114d-4f3c-9d92-fd7805b391db";
  const p3 = "d56dfe3b-9e46-4eb7-a7cc-7f5d9da99c25";

  const t1 = isRu ? '💳 1 Формат ($5/мес | Год)' : '💳 Single Format ($5/mo | Year)';
  const t2 = isRu ? '💳 Полный безлимит ($9/мес | Год)' : '💳 Full Unlimited ($9/mo | Year)';
  const t3 = isRu ? '👑 Вечный ключ ($49)' : '👑 Lifetime Key ($49)';
  const t4 = isRu ? '₮ Оплатить криптой (USDT)' : '₮ Pay with Crypto (USDT)';
  const kLbl = isRu ? 'Уже оплатили? Введите ваш ключ доступа:' : 'Already paid? Enter your Access Key:';
  const kBtn = isRu ? 'Активировать' : 'Unlock';

  box.innerHTML =
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
      '<button class="p-btn" style="border-color:#d4af37;color:#d4af37" onclick="goLava(\'' + p1 + '\')">' + t1 + '</button>' +
      '<button class="p-btn" style="border-color:#d4af37;color:#d4af37" onclick="goLava(\'' + p2 + '\')">' + t2 + '</button>' +
      '<button class="p-btn" style="border-color:#10b981;color:#10b981" onclick="goLava(\'' + p3 + '\')">' + t3 + '</button>' +
      '<button class="p-btn" onclick="showCrypto()">' + t4 + '</button>' +
    '</div>' +
    '<div style="border-top:1px solid #33394d;padding-top:12px;font-size:13px">' +
      '<div style="margin-bottom:6px;color:#94a3b8">' + kLbl + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
        '<input type="text" id="key-in" placeholder="ARCH..." style="padding:8px;width:160px;text-transform:uppercase">' +
        '<button class="p-btn" onclick="checkKey()">' + kBtn + '</button>' +
      '</div>' +
      '<div id="key-msg" style="margin-top:6px;font-size:12px"></div>' +
    '</div>';

  document.getElementById('pay-row').before(box);
}
