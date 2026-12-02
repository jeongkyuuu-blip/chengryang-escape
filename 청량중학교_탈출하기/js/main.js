// 타이틀 · 캐릭터 만들기 · 메뉴 · 입력
var sel = { grade: 2, cls: 3, gender: '남' };

function makeChips(boxId, values, key, labelFn) {
  var box = $(boxId); box.innerHTML = '';
  values.forEach(function (v) {
    var b = document.createElement('button');
    b.textContent = labelFn ? labelFn(v) : v;
    if (sel[key] === v) b.className = 'on';
    b.onclick = function () { sel[key] = v; makeChips(boxId, values, key, labelFn); showTraits(); };
    box.appendChild(b);
  });
}
function showTraits() { $('traits').innerHTML = traitsHtml(sel.grade, sel.gender, sel.cls); }

function toTitle() {
  if (typeof stopBgm === 'function') stopBgm();
  ['create', 'confirm', 'game', 'menu'].forEach(hide);
  show('title');
  $('btn-continue').style.opacity = hasSave() ? 1 : .4;
}

function beginGame(s) {
  G = s; ensureState(G);
  G.flags.g_is_1 = (G.grade === 1); G.flags.g_is_3 = (G.grade === 3);
  hide('title'); hide('create'); hide('confirm');
  show('game'); show('textbox'); hide('panel');
  ACTORS.me = myActor();
  updateHud();
  if (typeof startBgm === 'function') startBgm();
  runScene(startSceneFor(G), 0);
}
// 처음 시작하면 학년에 맞는 교실 장면으로, 이어하기면 저장된 장면부터 시작해요
function startSceneFor(g) {
  var id = (g.pos && SCENES[g.pos.scene]) ? g.pos.scene : 'intro';
  if (id === 'intro') id = (g.grade === 1) ? 'intro1' : (g.grade === 3 ? 'intro3' : 'intro2');
  return id;
}

function menuHtml() {
  var h = '<h3>' + G.grade + '학년 ' + G.cls + '반 ' + G.name + ' (' + G.gender + ')</h3>';
  h += '<div class="item">HP ' + G.hp + ' / ' + G.maxhp + ' · 행운 재굴림 ' + G.rerolls + '회<br>' + statSpan(G.stats) + '</div>';
  h += '<div class="item"><b>가방</b><br>' + (G.bag.length ? G.bag.join(' · ') : '아직 가진 물건이 없어요.') + '</div>';
  h += '<div class="item"><button id="m-log">📖 지난 이야기 · 선택 기록 보기</button></div>';
  return h;
}
function openMenu() {
  $('menu-body').innerHTML = menuHtml(); show('menu');
  var b = $('m-log'); if (b) b.onclick = function () { showLog(null); };
}

window.addEventListener('load', function () {
  makeChips('sel-grade', [1, 2, 3], 'grade', function (v) { return v + '학년'; });
  makeChips('sel-class', [1, 2, 3, 4, 5, 6], 'cls', function (v) { return v + '반'; });
  makeChips('sel-gender', ['남', '여'], 'gender', function (v) { return v + '학생'; });
  function beginCreate() { hide('title'); hide('confirm'); show('create'); showTraits(); }
  $('btn-new').onclick = function () { if (hasSave()) show('confirm'); else beginCreate(); };
  $('cf-yes').onclick = beginCreate;
  $('cf-no').onclick = function () { hide('confirm'); };
  $('btn-back').onclick = toTitle;
  $('btn-continue').onclick = function () {
    var s = loadGame(); if (!s) { alert('저장된 데이터가 없어요.'); return; }
    beginGame(s);
  };
  $('btn-start').onclick = function () {
    var nm = $('in-name').value.trim() || '학생';
    var tr = calcTraits(sel.grade, sel.gender, sel.cls);
    beginGame({ grade: sel.grade, cls: sel.cls, gender: sel.gender, name: nm, hp: tr.maxhp, maxhp: tr.maxhp,
      stats: tr.stats, rerolls: tr.rerolls, flags: {}, bag: [], log: [], pos: { scene: 'intro', line: 0 } });
  };
  $('btn-menu').onclick = function (e) { e.stopPropagation(); openMenu(); };
  $('m-close').onclick = function () { hide('menu'); };
  $('m-save').onclick = function () { toast(saveGame() ? '저장했어요' : '저장 실패'); };
  $('m-title').onclick = function () { saveGame(); toTitle(); };
  $('textbox').onclick = advance;
  window.addEventListener('keydown', function (e) {
    var k = e.key;
    if (!$('menu').classList.contains('hidden')) { if (k === 'Escape') hide('menu'); return; }
    if ($('game').classList.contains('hidden')) return;
    if (k >= '1' && k <= '4') { keyChoice(parseInt(k, 10)); return; }
    if (k === ' ' || k === 'Enter') { e.preventDefault(); advance(); }
    else if (k === 'Escape') openMenu();
  });
  toTitle();
});

