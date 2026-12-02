// 주사위 판정 규칙
//  opt: stat(다른 능력치로 판정) / bonus(주사위 보정) / mode 'adv'(2번 중 높은 쪽)·'dis'(낮은 쪽)
//       sides(주사위 면 수) / statMult(능력치 배수) / dcMod(목표값 변화) / failHp(실패 시 HP 감소)
function rollDie(n) { return 1 + Math.floor(Math.random() * n); }

// 판정에 보너스가 되는 '모은 단서 수'
//  ev: 나열한 플래그 중 가진 개수 / evLc: 사건 단서(lc_) 개수 / evFix: 신념을 바로잡은 선생님 수 / evMax: 최대치
function evidenceCount(ck, opt) {
  var n = 0, i;
  if (ck.ev) for (i = 0; i < ck.ev.length; i++) if (G.flags[ck.ev[i]]) n++;
  if (ck.evLc) n += limInfo();
  if (ck.evFix) n += fixedCount();
  if (opt && opt.ev) for (i = 0; i < opt.ev.length; i++) if (G.flags[opt.ev[i]]) n++;
  if (opt && opt.evLc) n += limInfo();
  if (opt && opt.evFix) n += fixedCount();
  if (ck.evMax) n = Math.min(n, ck.evMax);
  if (opt && opt.evMax) n = Math.min(n, opt.evMax);
  return n;
}

function describeOpt(ck, opt) {
  var p = [];
  if (opt.stat && opt.stat !== ck.stat) p.push(STAT_NAME[opt.stat] + ' 능력치로 판정');
  if (opt.sides && opt.sides !== 20) p.push(opt.sides + '면 주사위');
  if (opt.bonus) p.push('주사위 ' + sgn(opt.bonus));
  if (opt.statMult) p.push(STAT_NAME[opt.stat || ck.stat] + ' 능력치 ' + opt.statMult + '배');
  if (opt.mode === 'adv') p.push('주사위를 두 번 던져 높은 쪽으로');
  if (opt.mode === 'dis') p.push('주사위를 두 번 던져 낮은 쪽으로');
  if (opt.dcMod) p.push('목표값 ' + sgn(opt.dcMod));
  if (opt.failHp) p.push('실패하면 HP −' + opt.failHp + ' 더');
  if (opt.needHint) p.push('필요 조건: ' + opt.needHint);
  if (opt.ev) p.push('보유 단서 반영');
  return p.length ? p.join(' / ') : '추가 효과 없음';
}

function optionAvailable(opt) {
  if (opt.need && !G.flags[opt.need]) return false;
  if (opt.needItem && G.bag.indexOf(opt.needItem) < 0) return false;
  if (opt.needAny && !opt.needAny.some(function (f) { return !!G.flags[f]; })) return false;
  if (opt.needCount) {
    var count = opt.needCount.of.filter(function (f) { return !!G.flags[f]; }).length;
    if (count < opt.needCount.n) return false;
  }
  return true;
}

function resolveCheck(ck, opt) {
  var sides = opt.sides || 20, stat = opt.stat || ck.stat;
  var statVal = ((G.stats && G.stats[stat]) || 0) * (opt.statMult || 1);
  var evN = evidenceCount(ck, opt);
  var bonus = opt.bonus || 0, dc = ck.dc + (opt.dcMod || 0);
  if (ck.id === 'persuade') dc = Math.max(8, dc - evN);
  var rolls = [rollDie(sides)];
  if (opt.mode === 'adv' || opt.mode === 'dis') rolls.push(rollDie(sides));
  var ui = 0;
  if (rolls.length > 1) ui = (opt.mode === 'adv') ? (rolls[1] > rolls[0] ? 1 : 0) : (rolls[1] < rolls[0] ? 1 : 0);
  var used = rolls[ui], total = used + statVal + bonus + (ck.id === 'persuade' ? 0 : evN);
  var success = total >= dc, auto = '';
  if (sides === 20 && used === 20) { success = true; auto = '(20! 무조건 성공)'; }
  else if (sides === 20 && used === 1) { success = false; auto = '(1… 무조건 실패)'; }
  return { rolls: rolls, usedIdx: ui, used: used, sides: sides, stat: stat, statVal: statVal, bonus: bonus, ev: evN, evLowersDc: ck.id === 'persuade', dc: dc, total: total, success: success, auto: auto };
}

function calcText(r) {
  var s = r.rolls.length > 1 ? ('주사위 ' + r.rolls.join(', ') + ' 중 ' + r.used) : ('주사위 ' + r.used);
  if (r.statVal) s += ' ' + (r.statVal > 0 ? '+ ' : '− ') + STAT_NAME[r.stat] + ' ' + Math.abs(r.statVal);
  if (r.bonus) s += ' ' + (r.bonus > 0 ? '+ ' : '− ') + Math.abs(r.bonus);
  if (r.ev && r.evLowersDc) s += ' (단서 반영 목표값 ' + r.dc + ')';
  else if (r.ev) s += ' + 모은 단서 ' + r.ev;
  s += ' = ' + r.total + '  (목표 ' + r.dc + ')';
  if (r.auto) s += ' ' + r.auto;
  return s;
}

