// 엔진: 장면 데이터(story.js)를 읽어 대사 · 확률 선택 · 주사위를 진행해요
// 장면 스텝 종류:
//  { t:'say', who:'이름', text:'대사', mood:'' }   등장인물 대사   (who 없으면 해설)
//  { t:'bg', bg:'class', place:'2학년 3반', cast:[...], props:[...] }  배경/등장인물 교체
//  { t:'check', id:'..', goal:'..', stat:'dex', dc:13, options:[..], ok:[스텝들], ng:[스텝들] }
//  { t:'give', item:'..' } { t:'hp', n:-2 } { t:'flag', k:'..' } { t:'goto', scene:'..' }
//  { t:'if', flag:'..', yes:[..], no:[..] }  { t:'fx', fx:'shake'|'flash' }  { t:'end', ending:'..' }
var E = { queue: [], scene: null, waiting: null, typing: null, busy: false };
function $(id) { return document.getElementById(id); }
function show(id) { $(id).classList.remove('hidden'); }
function hide(id) { $(id).classList.add('hidden'); }
var SAVE_KEY = 'cheongnyang_escape_text_v1';
var G = null;

function saveGame() { try { G.pos = { scene: E.scene, line: E.line }; localStorage.setItem(SAVE_KEY, JSON.stringify(G)); return true; } catch (e) { return false; } }
function loadGame() { try { return JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return null; } }
function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }

// ---------- 장면 표시 (배경 · 등장인물) ----------
var COLORS = { 남: '#4a7bd0', 여: '#d0554a' };
function actorHtml(a, talking) {
  var cls = 'actor' + (a.big ? ' big' : '') + (a.small ? ' small' : '') + (a.shadow ? ' shadow' : '') + (a.mood ? ' ' + a.mood : '') + (talking ? ' talk' : (E.speaker ? ' dim' : ''));
  return '<div class="' + cls + '" data-n="' + (a.name || '') + '"><div class="hd" style="--h:' + (a.hair || '#222') + '"></div><div class="bd" style="--c:' + (a.color || '#48c') + '"></div>' +
    (a.name ? '<div class="nm">' + a.name + '</div>' : '') + '</div>';
}
function setScene(st) {
  var sc = $('scene');
  if (st.bg) { sc.className = 'bg-' + st.bg; }
  if (st.place !== undefined) $('place').textContent = st.place;
  if (st.cast) E.cast = st.cast.map(function (c) {
    var o = typeof c === 'string' ? (ACTORS[c] || { name: c }) : c, cp = {};
    for (var k in o) cp[k] = o[k];
    return cp;
  });
  E.props = st.props || E.props || [];
  renderCast();
}
function renderCast(speaker) {
  E.speaker = speaker || '';
  var h = '';
  (E.cast || []).forEach(function (a) { h += actorHtml(a, a.name === speaker); });
  $('cast').innerHTML = h;
  // 소품
  var old = document.querySelectorAll('#scene .prop'); for (var i = 0; i < old.length; i++) old[i].remove();
  (E.props || []).forEach(function (p) {
    var d = document.createElement('div'); d.className = 'prop p-' + p.k; if (p.x !== undefined) d.style.left = p.x + '%'; if (p.r !== undefined) d.style.right = p.r + '%';
    if (p.text) d.textContent = p.text; $('scene').appendChild(d);
  });
}
function myActor() { return { name: G.name, big: false, color: COLORS[G.gender], hair: G.gender === '여' ? '#3a2418' : '#1d1d1d' }; }

function fx(kind) {
  if (kind === 'shake') { var s = $('scene'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); }
  if (kind === 'flash') { var f = $('flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on'); }
}
function toast(msg) {
  var t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('game').appendChild(t);
  setTimeout(function () { t.remove(); }, 1900);
}
function updateHud() { $('hud-hp').textContent = 'HP ' + G.hp + ' / ' + G.maxhp + (G.rerolls ? ' · 재굴림 ' + G.rerolls : ''); }
function changeHp(n, quiet) {
  G.hp = Math.max(0, Math.min(G.maxhp, G.hp + n));
  updateHud();
  if (n && !quiet) toast('HP ' + sgn(n));
  if (n < 0) fx('shake');
  if (G.hp <= 0) {
    showEnding({ id: 'hp_bad', title: '— 탈진 엔딩 —', text: '몸에 힘이 풀려 더는 움직일 수 없었다. 친구들이 보건실로 데려가 주었지만, 오늘 학교에서 빠져나오지는 못했다.\n\n체력을 회복하고 다시 도전해 보자.' });
    return false;
  }
  return true;
}

// ---------- 스텝 진행 ----------
function runScene(id, line) {
  var sc = SCENES[id];
  if (!sc) { toast('장면을 찾을 수 없어요: ' + id); return; }
  E.scene = id; E.line = line || 0; E.sceneSteps = sc.steps;
  // 건너뛰어 시작해도 배경(첫 bg 스텝)은 항상 먼저 깔아요
  var steps = sc.steps.slice(line || 0);
  if (line) { var b0 = sc.steps[0]; if (b0 && b0.t === 'bg') steps.unshift(b0); }
  E.queue = steps;
  saveGame();   // 장면이 시작될 때마다 자동 저장 (이어하기는 장면 처음부터)
  next();
}
// 처음 온 장소는 처음부터, 다시 온 장소는 '방 안 메뉴'나 짧은 안내부터 보여 줘요
function revisitStart(sc) {
  if (sc.re === undefined || sc.re === 0) return 0;
  var idx = -1;
  for (var i = 0; i < sc.steps.length; i++) if (sc.steps[i].t === 'menu') { idx = i; break; }
  return idx >= 0 ? idx : 0;
}
function pushFront(steps) { E.queue = steps.concat(E.queue); }
function next() {
  E.waiting = null;
  if (!E.queue.length) { saveGame(); return; }
  var st = E.queue.shift();
  exec(st);
}
function exec(st) {
  switch (st.t) {
    case 'bg': setScene(st); next(); break;
    case 'say': say(st); break;
    case 'give':
      if (G.bag.indexOf(st.item) < 0) { G.bag.push(st.item); toast('📎 ' + st.item + ' 획득'); }
      next(); break;
    case 'hp': if (!changeHp(st.n)) return; next(); break;
    case 'flag':
      if (st.k.indexOf('lc_') === 0 && !G.flags[st.k]) toast('🔎 사건 단서를 하나 얻었다 (' + (limInfo() + 1) + '개째)');
      if (st.k.indexOf('fixed_') === 0 && !G.flags[st.k]) { G.flags[st.k] = true; toast('💡 신념을 바로잡았다! (' + fixedCount() + '명째)'); next(); break; }
      G.flags[st.k] = true; next(); break;
    case 'take': var ti = G.bag.indexOf(st.item); if (ti >= 0) { G.bag.splice(ti, 1); toast('📎 ' + st.item + ' 맡김'); } next(); break;
    case 'fx': fx(st.fx); next(); break;
    case 'if': pushFront(condOk(st) ? (st.yes || []) : (st.no || [])); next(); break;
    case 'floor': G.floor = (st.f === 'own') ? ownFloor() : st.f; next(); break;
    case 'hub': showHub(); break;
    case 'menu': showMenu(st); break;
    case 'reroll': G.rerolls += st.n; updateHud(); toast('행운 재굴림 +' + st.n); next(); break;
    case 'goto': G.flags._last = st.scene; saveGame(); runScene(st.scene, 0); break;
    case 'fade': $('fade').classList.add('on'); setTimeout(function () { $('fade').classList.remove('on'); next(); }, 500); break;
    case 'check': startCheck(st); break;
    case 'end': showEnding(st); break;
    default: next();
  }
}

// ---------- 대사 출력 ----------
function say(st) {
  var box = $('textbox');
  var who = st.who === '나' ? G.name : st.who;
  $('who').textContent = who || '';
  box.className = who ? '' : 'narr';
  if (st.cast) { E.cast = st.cast; }
  if (st.mood && who) { (E.cast || []).forEach(function (a) { if (a.name === who) a.mood = st.mood; }); }
  renderCast(who);
  typeText(st.text.replace(/\{이름\}/g, G.name), function () { $('more').style.visibility = 'visible'; E.waiting = 'say'; });
  logAdd({ k: 's', who: who || '', text: st.text.replace(/\{이름\}/g, G.name) });
  if (st.fx) fx(st.fx);
}
function typeText(text, done) {
  var el = $('said'), i = 0; el.textContent = ''; $('more').style.visibility = 'hidden';
  if (E.typing) clearInterval(E.typing);
  E.full = text; E.typeDone = done;
  E.typing = setInterval(function () {
    i += 2; el.textContent = text.slice(0, i);
    if (i >= text.length) { clearInterval(E.typing); E.typing = null; done(); }
  }, 28);
}
function advance() {
  if (E.typing) { clearInterval(E.typing); E.typing = null; $('said').textContent = E.full; E.typeDone(); return; }
  if (E.waiting === 'say') { $('more').style.visibility = 'hidden'; next(); }
}

// ---------- 확률 선택 + 주사위 ----------
function startCheck(ck) {
  E.ck = ck; E.busy = false;
  show('panel'); $('textbox').classList.add('hidden'); $('p-opts').className = '';
  $('p-dice').innerHTML = ''; $('p-calc').innerHTML = ''; $('p-btns').innerHTML = ''; $('p-opts').innerHTML = '';
  var my = G.stats[ck.stat];
  $('p-goal').innerHTML = '<div class="g">' + ck.goal + '</div><small>기본 판정: ' + STAT_NAME[ck.stat] + ' (내 ' + STAT_NAME[ck.stat] + ' ' + sgn(my) + ') · 20면 주사위 · 목표값 ' + ck.dc + ' 이상<br>할 행동은 이미 정해졌어요. <b>성공 확률을 높일 방법</b>을 골라요!</small>';
  if (ck.ev || ck.evLc || ck.evFix) {
    var en = evidenceCount(ck);
    if (ck.id === 'persuade') {
      $('p-goal').innerHTML += '<br><small class="goalline">🔎 모은 단서·선생님 동의 ' + en + '개 → 최종 설득 목표값 ' + Math.max(8, ck.dc - en) + ' (기본 ' + ck.dc + ', 최대 ' + (ck.evMax || '제한 없음') + ' 낮아짐)</small>';
    } else {
      $('p-goal').innerHTML += '<br><small class="goalline">🔎 모은 단서 ' + en + '개 → 주사위 +' + en + ' (최대 ' + (ck.evMax || '제한 없음') + ')</small>';
    }
  }
  ck.options.forEach(function (opt, i) {
    var available = optionAvailable(opt);
    var b = document.createElement('button'); b.className = 'opt' + (available ? '' : ' locked'); b.disabled = !available;
    b.innerHTML = '<span class="n">' + (i + 1) + '</span><span><b>' + opt.label + '</b><br><small>' + describeOpt(ck, opt) + (available ? '' : '<br>🔒 아직 조건을 갖추지 못했어요') + '</small></span>';
    b.onclick = function () { rollFor(i); };
    $('p-opts').appendChild(b);
  });
}
function dieHtml(v, sides, used, dim) { return '<div class="die' + (used ? ' used' : '') + (dim ? ' dim' : '') + '"><i>d' + sides + '</i><b>' + v + '</b></div>'; }
function animateDice(res, done) {
  var n = 0, box = $('p-dice');
  var t = setInterval(function () {
    n++; var h = ''; for (var k = 0; k < res.rolls.length; k++) h += dieHtml(rollDie(res.sides), res.sides, false, false);
    box.innerHTML = h;
    if (n >= 14) {
      clearInterval(t); h = '';
      for (var j = 0; j < res.rolls.length; j++) h += dieHtml(res.rolls[j], res.sides, j === res.usedIdx, res.rolls.length > 1 && j !== res.usedIdx);
      box.innerHTML = h; setTimeout(done, 450);
    }
  }, 70);
}
function rollFor(i) {
  if (E.busy) return; E.busy = true;
  E.opt = E.ck.options[i];
  $('p-opts').innerHTML = '<div class="opt-chosen">선택: <b>' + E.opt.label + '</b></div>';
  E.res = resolveCheck(E.ck, E.opt);
  animateDice(E.res, function () { E.busy = false; showResult(); });
}
function showResult() {
  var r = E.res;
  $('p-calc').innerHTML = calcText(r) + '<br><span class="' + (r.success ? 'ok' : 'ng') + '">' + (r.success ? '성공!' : '실패…') + '</span>';
  $('p-btns').innerHTML = '';
  if (!r.success && G.rerolls > 0) {
    var b = document.createElement('button'); b.className = 'luck'; b.textContent = '행운 재굴림 (남은 ' + G.rerolls + '회)';
    b.onclick = function () {
      if (E.busy) return; G.rerolls--; E.busy = true; updateHud();
      $('p-btns').innerHTML = ''; $('p-calc').textContent = '';
      E.res = resolveCheck(E.ck, E.opt); animateDice(E.res, function () { E.busy = false; showResult(); });
    };
    $('p-btns').appendChild(b);
    var c = document.createElement('button'); c.textContent = '그대로 받아들이기'; c.onclick = finishCheck; $('p-btns').appendChild(c);
  } else {
    var d = document.createElement('button'); d.textContent = '결과 보기 ▶'; d.onclick = finishCheck; $('p-btns').appendChild(d);
  }
}
function finishCheck() {
  var r = E.res, ck = E.ck;
  hide('panel'); $('textbox').classList.remove('hidden');
  if (!r.success && E.opt.failHp) { if (!changeHp(-E.opt.failHp, true)) return; toast('무리한 행동 · HP −' + E.opt.failHp); }
  G.flags['chk_' + ck.id + (r.success ? '_ok' : '_ng')] = true;
  logAdd({ k: 'c', goal: ck.goal, label: E.opt.label, result: (r.success ? '성공' : '실패') + ' (' + r.total + '/' + r.dc + ')' });
  pushFront(r.success ? (ck.ok || []) : (ck.ng || []));
  next();
}
// 조건 검사: flag / item / all(여러 플래그 모두) / count(플래그 중 n개 이상)
function condOk(st) {
  if (st.info !== undefined) return limInfo() >= st.info;
  if (st.flag) return !!G.flags[st.flag];
  if (st.item) return G.bag.indexOf(st.item) >= 0;
  if (st.all) return st.all.every(function (f) { return G.flags[f]; });
  if (st.count) return st.count.of.filter(function (f) { return G.flags[f]; }).length >= st.count.n;
  return false;
}
function ownFloor() { return G.grade === 1 ? 4 : (G.grade === 2 ? 3 : 2); }
function resetPanel() {
  hide('textbox'); show('panel');
  $('p-opts').className = ''; $('p-opts').innerHTML = ''; $('p-dice').innerHTML = ''; $('p-calc').innerHTML = ''; $('p-btns').innerHTML = '';
}
function leavePanel() { hide('panel'); show('textbox'); }

// ---------- 장소 선택 (역전재판처럼 여기저기 골라서 가요) ----------
function showHub() {
  var f = G.floor, fl = FLOORS[f]; E.ck = null;
  setScene({ bg: 'hall', place: fl.name + ' 복도', cast: ['me'], props: [{ k: 'light' }, { k: 'door', x: 12 }] });
  resetPanel(); $('p-opts').className = 'grid';
  $('p-goal').innerHTML = '<div class="g">' + fl.name + ' 복도</div><small>' + fl.desc + '</small><br><small class="goalline">🎯 ' + currentGoal() + '</small><br><small class="goalline">🔎 모은 사건 단서 ' + limInfo() + '개 · 단서에 따라 만날 수 있는 선생님과 결말이 달라져요</small><br><small class="goalline">💡 신념을 바로잡은 선생님 ' + fixedCount() + ' / ' + FIX_TOTAL + '명 · 최종 설득에 도움</small>';
  function add(label, sub, cls, fn) {
    var b = document.createElement('button'); b.className = 'opt ' + (cls || '');
    b.innerHTML = '<span><b>' + label + '</b><br><small>' + sub + '</small></span>'; b.onclick = fn; $('p-opts').appendChild(b);
  }
  if (FLOORS[f + 1]) add('▲ ' + FLOORS[f + 1].name + ' 복도', '계단으로 올라가기', 'stair', function () { G.floor = f + 1; showHub(); });
  if (FLOORS[f - 1]) add('▼ ' + FLOORS[f - 1].name + ' 복도', '계단으로 내려가기', 'stair', function () { G.floor = f - 1; showHub(); });
  PLACES.filter(function (p) { return p.floor === f && (!p.grades || p.grades.indexOf(G.grade) >= 0); }).forEach(function (p) {
    var lk = isLocked(p), seen = G.flags['v_' + p.id];
    var sub = lk ? '🔒 ' + (p.lock.short || '잠겨 있다') : (seen ? '✔ 다녀옴 · ' + p.who : '★ 아직 안 가 본 곳 · ' + p.who);
    add(p.name, sub, lk ? 'locked' : (seen ? 'seen' : 'new'), function () { goPlace(p); });
  });
  if (G.flags.met_imj && !G.flags.lim_revealed) add('📋 ' + N.lim + ' 선생님께 보고', '지금까지 알아낸 것 이야기하기', 'report', function () { leavePanel(); runScene('report', 0); });
  add('📖 지난 이야기 · 선택 기록', '대화와 내가 고른 보기 다시 보기', 'report', function () { showLog(showHub); });
  saveGame();
}
function goPlace(p) {
  if (isLocked(p)) { $('p-calc').innerHTML = '🔒 ' + p.name + ' — ' + p.lock.hint; fx('shake'); return; }
  var first = !G.flags['v_' + p.id]; G.flags['v_' + p.id] = true;
  leavePanel();
  var sc = SCENES[p.id]; if (!sc) { toast('장면 준비 중: ' + p.id); showHub(); return; }
  var hasMenu = sc.steps.some(function (s) { return s.t === 'menu'; });
  if (!first && !hasMenu && p.id !== 'p_broad') {
    // 이미 끝낸 장소: 짧게만 보여 주고 돌아가요
    setScene(sc.steps[0]);
    pushFront([{ t: 'say', text: '이미 살펴본 곳이다. 더 알아낼 건 없어 보인다.' }, { t: 'hub' }]); next(); return;
  }
  runScene(p.id, first ? 0 : revisitStart(sc));
}

// ---------- 지난 이야기 · 선택 기록 ----------
// G.log 에는 대사(say)와 내가 고른 보기(choice)가 순서대로 쌓여요 (최근 150개까지만 저장)
function logAdd(entry) {
  if (!G.log) G.log = [];
  G.log.push(entry);
  if (G.log.length > 150) G.log.shift();
}
function showLog(back) {
  var box = document.createElement('div'); box.className = 'overlay'; box.id = 'log-ov';
  var h = '<div class="box" style="width:88%;max-height:92%;overflow:auto;text-align:left"><h3>📖 지난 이야기 · 선택 기록</h3><div class="logwrap">';
  (G.log || []).forEach(function (e) {
    if (e.k === 'c') h += '<div class="lg-choice">🎲 ' + e.goal + '<br>→ 고른 보기: <b>' + e.label + '</b> · ' + e.result + '</div>';
    else if (e.k === 'm') h += '<div class="lg-menu">▶ ' + e.label + '</div>';
    else h += '<div class="lg-say">' + (e.who ? '<b>' + e.who + '</b> ' : '') + e.text + '</div>';
  });
  if (!(G.log || []).length) h += '<div class="lg-say">아직 기록이 없어요.</div>';
  h += '</div><div class="btns" style="margin-top:.6em"><button id="log-close">닫기</button></div></div>';
  box.innerHTML = h; $('stage').appendChild(box);
  var w = box.querySelector('.logwrap'); w.scrollTop = w.scrollHeight;
  $('log-close').onclick = function () { box.remove(); if (back) back(); };
}

// ---------- 방 안 메뉴 (말 걸기 / 둘러보기) ----------
function showMenu(st) {
  E.ck = null; resetPanel();
  $('p-goal').innerHTML = '<div class="g">' + st.title + '</div><small>무엇을 할까?</small>';
  var vis = 0;
  st.options.forEach(function (o) {
    if (o.need && !condOk({ flag: o.need })) return;
    if (o.hideIf && G.flags[o.hideIf]) return;
    vis++;
    var done = o.once && G.flags['m_' + o.id];
    var b = document.createElement('button'); b.className = 'opt' + (done ? ' seen' : '');
    b.innerHTML = '<span class="n">' + vis + '</span><span><b>' + (done ? '✔ ' : '') + o.label + '</b>' + (o.sub ? '<br><small>' + o.sub + '</small>' : '') + '</span>';
    if (done) b.disabled = true;
    b.onclick = function () {
      if (o.once) G.flags['m_' + o.id] = true;
      logAdd({ k: 'm', label: st.title + ' — ' + o.label });
      leavePanel(); pushFront((o.steps || []).concat([st])); next();
    };
    $('p-opts').appendChild(b);
  });
  var ex = document.createElement('button'); ex.className = 'opt stair'; ex.innerHTML = '<span class="n">0</span><span><b>' + (st.exit || '나가기') + '</b></span>';
  ex.onclick = function () { leavePanel(); runScene('hub', 0); };
  $('p-opts').appendChild(ex);
}

function keyChoice(n) {
  if (!$('panel').classList.contains('hidden') && !E.busy) {
    var o = $('p-opts').querySelectorAll('button.opt');
    if (n === 0) { for (var i = 0; i < o.length; i++) if (o[i].className.indexOf('stair') >= 0 && o[i].querySelector('.n')) { o[i].click(); return; } return; }
    var vis = []; for (var j = 0; j < o.length; j++) if (!o[j].disabled) vis.push(o[j]);
    if (E.ck) { if (o[n - 1]) o[n - 1].click(); }
    else if (vis[n - 1]) vis[n - 1].click();
  }
}

// ---------- 엔딩 ----------
function showEnding(st) {
  hide('textbox'); $('scene').className = 'bg-night'; $('cast').innerHTML = '';
  G.flags['end_' + (st.id || 'x')] = true; try { var d = JSON.parse(localStorage.getItem(SAVE_KEY + '_endings') || '{}'); d[st.id || 'x'] = st.title; localStorage.setItem(SAVE_KEY + '_endings', JSON.stringify(d)); } catch (e) {}
  var o = document.createElement('div'); o.className = 'overlay'; o.id = 'end-ov';
  var seen = ''; try { var dd = JSON.parse(localStorage.getItem(SAVE_KEY + '_endings') || '{}'); seen = '<p style="font-size:.8em;color:#9ab">지금까지 본 엔딩 ' + Object.keys(dd).length + '가지 · ' + Object.keys(dd).map(function (k) { return dd[k]; }).join(' / ') + '</p>'; } catch (e) {}
  o.innerHTML = '<div class="box" style="text-align:center"><h2>' + st.title + '</h2><p style="margin:.8em 0;line-height:1.6;white-space:pre-line">' + st.text + '</p>' + seen + '<div class="btns"><button id="end-title">타이틀로</button></div></div>';
  $('stage').appendChild(o); $('end-title').onclick = function () { o.remove(); toTitle(); };
}

