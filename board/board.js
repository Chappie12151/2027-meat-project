/* GoStore — API холболтын самбар */
(function () {
'use strict';

var KEY = 'gostore-board-v1';

var STAGES = ['Судалгаа', 'Бэлтгэл', 'Таны ээлж', 'Илгээсэн', 'Зөвшөөрөгдсөн', 'Холбогдсон'];

var PLATFORMS = [
  { id:'rakuten', route:'JPN', name:'Rakuten Ichiba', sub:'Item Search API', stage:2,
    why:'Гэрээ, батламж, борлуулалтын түүх шаардахгүй цорын ганц API. Алхам алхмын заавар бэлэн.',
    next:'Rakuten акаунт нээж, апп бүртгүүлэх',
    link:'../api/RAKUTEN.md', linkText:'Алхам алхмын заавар' },

  { id:'aliexpress', route:'CHN', name:'AliExpress', sub:'Open Platform · Affiliate API',
    stage:2,
    why:'Affiliate акаунт, developer апп хоёроор хангалттай. Батлал шаардах эсэхэд эх сурвалжууд зөрчилддөг тул албан ёсны quick start-аас шалгана.',
    next:'Affiliate акаунт нээж, developer апп үүсгэх',
    link:'https://developers.aliexpress.com', linkText:'Open Platform' },

  { id:'yahoo', route:'JPN', name:'Yahoo! Shopping', sub:'Item Search v3', stage:2,
    why:'Техникийн хувьд энгийн. Гэхдээ нэг эх сурвалж API-г “зөвхөн Япон дотор” гэсэн тул эхлээд эрхээ тодруулах нь зөв.',
    next:'Эрхийн тодруулгын захидал илгээх — япон хувилбар бэлэн',
    link:'../api/REQUESTS.md', linkText:'Захидлын загвар' },

  { id:'naver', route:'KOR', name:'Naver', sub:'Search / Shopping API · API HUB', stage:2,
    why:'2026.07.31-ээс шинэ бүртгэл зөвхөн NAVER API HUB дээр. Гадаад хуулийн этгээд NCP-д бүртгүүлж чадах эсэх нь тодорхойгүй.',
    next:'Эрхийн тодруулгын захидал илгээх — солонгос хувилбар бэлэн',
    link:'../api/REQUESTS.md', linkText:'Захидлын загвар' },

  { id:'ebay', route:'USA', name:'eBay', sub:'Buy APIs · Browse / Order', stage:1,
    why:'Production хандалтад eBay-н батламж, гэрээ, бизнесийн хяналт шаардана. Sandbox дээр ажиллаж байгаа демогүйгээр хүсэлт гаргах нь утгагүй.',
    next:'Developer акаунт нээж, sandbox дээр демо хийх',
    link:'https://www.developer.ebay.com/api-docs/buy/buy-requirements.html', linkText:'Buy API шаардлага' },

  { id:'amazon', route:'USA', name:'Amazon', sub:'Creators API', stage:-1, off:true,
    label:'Хойшлуулсан',
    why:'PA-API 5 нь 2026.05.15-д хаагдсан гэж хоёрдогч эх сурвалжууд мэдээлсэн. Залгамжлагч Creators API нь сүүлийн 30 хоногийн баталгаажсан борлуулалт шаардана, Монгол тус хөтөлбөрийн улсын жагсаалтад байхгүй.',
    next:'GoStore борлуулалттай болсны дараа эргэж харна',
    link:'../api/', linkText:'Судалгааны хуудас' },

  { id:'coupang', route:'KOR', name:'Coupang', sub:'Open API / Partners', stage:-1, off:true,
    label:'Тохирохгүй',
    why:'Open API нь Coupang дээр ЗАРАХ үйлдэлд зориулагдсан. Худалдан авагчийн талд нээлттэй каталогийн API байхгүй.',
    next:'Монгол бараа Солонгос руу зарах бол Global Seller зам нээлттэй',
    link:'https://globalsellers.coupang.com/en/', linkText:'Global Sellers' },

  { id:'taobao', route:'CHN', name:'Taobao / 1688', sub:'Taobao Open Platform', stage:-1, off:true,
    label:'Хаалттай',
    why:'Дотоодын худалдагч, хөгжүүлэгчид чиглэсэн. Монголын хуулийн этгээдэд шууд зам нээлттэй эх сурвалжаар олдсонгүй.',
    next:'Хятад түнш эсвэл төлөөлөгчтэй хамтрах нь API хүсэхээс бодитой',
    link:'../api/', linkText:'Судалгааны хуудас' }
];

var GATES = [
  { k:'ok', st:'Бэлэн',  t:'Ажиллаж байгаа сайт',        n:'Хянагч нээж үздэг' },
  { k:'dr', st:'Төсөл',  t:'Нууцлалын бодлого',          n:'Хоосон талбаруудыг бөглөх' },
  { k:'dr', st:'Төсөл',  t:'Үйлчилгээний нөхцөл',        n:'Хоосон талбаруудыг бөглөх' },
  { k:'no', st:'Дутуу',  t:'Домэйнтэй имэйл',            n:'Gmail хаяг итгэл төрүүлэхгүй' },
  { k:'no', st:'Дутуу',  t:'ХХК-ийн бүртгэлийн дугаар',  n:'Захидал бүрт шаардагдана' }
];

/* ---------- төлөв хадгалах ---------- */
var state = load();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
  catch (e) { return {}; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}
function rec(p) {
  if (!state[p.id]) state[p.id] = { stage: p.stage, note: '', log: [] };
  return state[p.id];
}
function today() {
  var d = new Date();
  return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' +
         String(d.getDate()).padStart(2, '0');
}

/* ---------- бүтээх ---------- */
var rowsEl = document.getElementById('rows');

function stageLabel(p, r) {
  if (p.off) return p.label;
  return STAGES[r.stage] || STAGES[0];
}
function stageClass(p, r) {
  return p.off ? 'sx' : 's' + r.stage;
}

function build() {
  rowsEl.innerHTML = '';
  PLATFORMS.forEach(function (p) {
    var r = rec(p);

    var wrap = document.createElement('div');
    wrap.className = 'rowwrap' + (p.off ? ' off' : '');
    wrap.dataset.id = p.id;

    var btn = document.createElement('button');
    btn.className = 'row';
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML =
      '<span class="route nar">' + p.route + '</span>' +
      '<span class="plat nar">' + p.name + '<small>' + p.sub + '</small></span>' +
      '<span class="flapwrap"><span class="flap nar ' + stageClass(p, r) + '">' +
        stageLabel(p, r) + '</span></span>' +
      '<span class="next">' + p.next + '</span>' +
      '<span class="caret" aria-hidden="true">▸</span>';

    var det = document.createElement('div');
    det.className = 'detail';
    det.appendChild(detail(p, r, wrap));

    btn.addEventListener('click', function () {
      var open = wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });

    wrap.appendChild(btn);
    wrap.appendChild(det);
    rowsEl.appendChild(wrap);
  });
  pulse();
}

function detail(p, r, wrap) {
  var box = document.createElement('div');

  if (!p.off) {
    var ol = document.createElement('ol');
    ol.className = 'steps';
    STAGES.forEach(function (s, i) {
      var li = document.createElement('li');
      li.textContent = s;
      li.className = i < r.stage ? 'done' : (i === r.stage ? 'here' : '');
      ol.appendChild(li);
    });
    box.appendChild(ol);
  }

  var grid = document.createElement('div');
  grid.className = 'dgrid';

  var left = document.createElement('div');
  left.innerHTML =
    '<h3>Яагаад энэ төлөвт байна</h3><p>' + p.why + '</p>' +
    '<h3>Дараагийн алхам</h3><p>' + p.next +
      ' — <a href="' + p.link + '"' +
      (/^https?:/.test(p.link) ? ' target="_blank" rel="noopener"' : '') + '>' +
      p.linkText + '</a></p>';

  if (!p.off) {
    var acts = document.createElement('div');
    acts.className = 'acts';

    var fwd = document.createElement('button');
    fwd.className = 'act go';
    fwd.type = 'button';
    fwd.textContent = 'Дараагийн төлөв';
    fwd.disabled = r.stage >= STAGES.length - 1;
    fwd.addEventListener('click', function () { move(p, 1, wrap); });

    var back = document.createElement('button');
    back.className = 'act';
    back.type = 'button';
    back.textContent = 'Буцаах';
    back.disabled = r.stage <= 0;
    back.addEventListener('click', function () { move(p, -1, wrap); });

    acts.appendChild(fwd);
    acts.appendChild(back);
    left.appendChild(acts);
  }

  var h = document.createElement('h3');
  h.textContent = 'Тэмдэглэл';
  left.appendChild(h);

  var ta = document.createElement('textarea');
  ta.className = 'note';
  ta.value = r.note || '';
  ta.placeholder = 'Хэнд, хэзээ илгээснээ, хариу юу ирснээ энд бич.';
  ta.addEventListener('change', function () {
    r.note = ta.value;
    save();
  });
  left.appendChild(ta);

  var right = document.createElement('div');
  right.innerHTML = '<h3>Явцын бүртгэл</h3>';
  right.appendChild(logList(r));

  grid.appendChild(left);
  grid.appendChild(right);
  box.appendChild(grid);
  return box;
}

function logList(r) {
  var ul = document.createElement('ul');
  ul.className = 'log';
  if (!r.log.length) {
    var li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'Хоосон. Төлөв өөрчлөхөд бичигдэнэ.';
    ul.appendChild(li);
    return ul;
  }
  r.log.slice().reverse().forEach(function (e) {
    var li = document.createElement('li');
    var t = document.createElement('time');
    t.textContent = e.t;
    var s = document.createElement('span');
    s.textContent = e.m;
    li.appendChild(t);
    li.appendChild(s);
    ul.appendChild(li);
  });
  return ul;
}

function move(p, dir, wrap) {
  var r = rec(p);
  var from = r.stage;
  var to = Math.max(0, Math.min(STAGES.length - 1, from + dir));
  if (to === from) return;
  r.stage = to;
  r.log.push({ t: today(), m: STAGES[from] + ' → ' + STAGES[to] });
  save();

  var flap = wrap.querySelector('.flap');
  flap.className = 'flap nar ' + stageClass(p, r);
  flap.textContent = stageLabel(p, r);
  flap.classList.remove('flip');
  void flap.offsetWidth;
  flap.classList.add('flip');

  var det = wrap.querySelector('.detail');
  det.innerHTML = '';
  det.appendChild(detail(p, r, wrap));
  pulse();
}

/* ---------- товч байдал ---------- */
function pulse() {
  var live = 0, mine = 0, waiting = 0, active = 0;
  PLATFORMS.forEach(function (p) {
    if (p.off) return;
    active++;
    var s = rec(p).stage;
    if (s === 5) live++;
    else if (s === 2) mine++;
    else if (s === 3 || s === 4) waiting++;
  });

  document.getElementById('pulse').innerHTML =
    active + ' идэвхтэй чиглэлээс <em>' + mine + '</em> нь таны ээлжийг хүлээж байна. ' +
    (live ? '<i>' + live + '</i> холбогдсон.' : 'Холбогдсон нь алга.');

  function pct(n) { return (n / active * 100).toFixed(2) + '%'; }
  document.getElementById('bLive').style.width = pct(live);
  document.getElementById('bMove').style.width = pct(mine);
  document.getElementById('bWait').style.width = pct(waiting);

  document.getElementById('kLive').textContent = live;
  document.getElementById('kMove').textContent = mine;
  document.getElementById('kWait').textContent = waiting;
}

/* ---------- урьдчилсан нөхцөл ---------- */
(function gates() {
  var ul = document.getElementById('checks');
  GATES.forEach(function (g) {
    var li = document.createElement('li');
    li.className = g.k;
    li.innerHTML = '<span class="st nar">' + g.st + '</span>' +
                   '<span class="ct"><b>' + g.t + '</b><small>' + g.n + '</small></span>';
    ul.appendChild(li);
  });
})();

/* ---------- хэрэгслүүд ---------- */
document.getElementById('export').addEventListener('click', function () {
  var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'gostore-board-' + today().replace(/\./g, '-') + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

document.getElementById('importFile').addEventListener('change', function (ev) {
  var f = ev.target.files[0];
  if (!f) return;
  var fr = new FileReader();
  fr.onload = function () {
    try {
      var data = JSON.parse(fr.result);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw 0;
      state = data;
      save();
      build();
    } catch (e) {
      alert('Файлыг уншиж чадсангүй. Энэ самбараас татсан JSON файл эсэхийг шалгана уу.');
    }
    ev.target.value = '';
  };
  fr.readAsText(f);
});

document.getElementById('reset').addEventListener('click', function () {
  if (!confirm('Бүх төлөв, тэмдэглэл, бүртгэл устана. Үргэлжлүүлэх үү?')) return;
  state = {};
  save();
  build();
});

document.getElementById('stamp').textContent = 'Шинэчилсэн ' + today();

build();
})();
