const LAVA_LINKS = {
  single: "https://app.lava.top/products/ffbe09ac-6e07-4260-9b73-d1e977a13d97/ddb570b6-089d-4be9-bec1-5beeebb97f9c",
  full: "https://app.lava.top/products/ffbe09ac-6e07-4260-9b73-d1e977a13d97/1332dd17-114d-4f3c-9d92-fd7805b391db",
  forever: "https://app.lava.top/products/d56dfe3b-9e46-4eb7-a7cc-7f5d9da99c25"
};
const VALID_KEYS = Array.of("ARCH1LOT", "ARCHMONTH", "ARCHYEAR26", "ARCHFOREVER");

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

const origPrep = prep;
prep = function() {
  origPrep();
  const oldLava = document.getElementById('lava-box');
  if (oldLava) oldLava.remove();

  let c = parseInt(document.getElementById('cnt').value) || 5;
  if (c === 3) return;

  const isRu = L === 'ru';
  document.getElementById('pay-note').textContent = isRu
    ? 'Выберите тариф для оплаты картой / PayPal или оплатите разовый сет в USDT:'
    : 'Choose a subscription pass (Card / PayPal) or pay for a single set with Crypto (USDT):';

  const box = document.createElement('div');
  box.id = 'lava-box';
  box.style.cssText = 'background:#161922;border:1px solid #33394d;padding:15px;border-radius:8px;margin-bottom:15px';

  const t1 = isRu ? '💳 1 Формат ($5/мес)' : '💳 Single Format ($5/mo)';
  const t2 = isRu ? '💳 Полный безлимит ($9/мес)' : '💳 Full Unlimited ($9/mo)';
  const t3 = isRu ? '👑 Вечный ключ ($49)' : '👑 Lifetime Key ($49)';
  const kLbl = isRu ? 'Уже оплатили? Введите ваш ключ доступа:' : 'Already paid? Enter your Access Key:';
  const kBtn = isRu ? 'Активировать' : 'Unlock';

  box.innerHTML =
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">' +
      '<a href="' + LAVA_LINKS.single + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#d4af37">' + t1 + '</a>' +
      '<a href="' + LAVA_LINKS.full + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#d4af37;color:#d4af37">' + t2 + '</a>' +
      '<a href="' + LAVA_LINKS.forever + '" target="_blank" class="p-btn" style="text-decoration:none;border-color:#10b981;color:#10b981">' + t3 + '</a>' +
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
};
