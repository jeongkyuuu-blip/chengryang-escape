// 능력치 · 학년/성별/반 특성 (장점과 약점이 함께 있어요)
var STAT_NAME = { dex: '민첩', wit: '지력', cha: '말솜씨', str: '체력' };
var STAT_ORDER = ['dex', 'wit', 'cha', 'str'];

var GRADE_TRAITS = {
  1: { name: '호기심 많은 초7', desc: '초등학생 티를 못 벗은 막내. 겁 없이 이것저것 만져 보고 재빠르지만, 어디서든 눈에 띄고 아는 게 적어요.',
       stats: { dex: 2, wit: -1, cha: -1 }, rerolls: 2, hp: 0, rr: '행운 재굴림 2회' },
  2: { name: '눈치 빠른 중2', desc: '학교 돌아가는 사정을 제일 잘 아는 학년. 머리와 입이 잘 돌아가지만 몸 쓰는 건 귀찮아해요.',
       stats: { wit: 1, cha: 1, str: -1 }, rerolls: 1, hp: 0, rr: '행운 재굴림 1회' },
  3: { name: '지친 예비 고1', desc: '입시 걱정에 지칠 대로 지친 최고학년. 짬에서 나오는 노련함과 말발은 있지만 몸이 둔하고 의욕이 없어요.',
       stats: { cha: 2, str: 1, dex: -1 }, rerolls: 0, hp: 2, rr: '재굴림 없음, HP +2' }
};
var GENDER_TRAITS = {
  '남': { name: '넘치는 체력', desc: '쉬는 시간마다 축구하며 쌓은 체력. 지능은 글쎄? 하고 눈치도 조금 부족해요.',
          stats: { str: 2, dex: 1, wit: -1 }, hp: 1 },
  '여': { name: '날카로운 눈썰미', desc: '작은 단서도 놓치지 않는 관찰력과 입담. 대신 힘쓰는 일은 약해요.',
          stats: { wit: 2, cha: 1, str: -1 }, hp: 0 }
};
var CLASS_TRAITS = {
  1: { name: '1반 · 모범생 반', desc: '조용하고 규칙을 잘 지켜요. 차분히 생각은 잘하지만 요령은 부족해요.', stats: { wit: 1, dex: -1 } },
  2: { name: '2반 · 체육 대회 우승 반', desc: '운동 잘하는 애들이 많아요. 몸은 튼튼한데 공부는 뒷전이에요.', stats: { str: 1, wit: -1 } },
  3: { name: '3반 · 분위기 메이커 반', desc: '언제나 시끌시끌 웃음이 끊이지 않아요. 입담은 최고지만 집중력이 약해요.', stats: { cha: 1, wit: -1 } },
  4: { name: '4반 · 눈치 백단 반', desc: '쉬는 시간이면 사라지는 재주꾼이 많아요. 재빠르지만 체력은 약해요.', stats: { dex: 1, str: -1 } },
  5: { name: '5반 · 만능 엔터테이너 반', desc: '다재다능하지만 어딘가 어설퍼요. 입담과 민첩이 좋고 체력이 부족해요.', stats: { cha: 1, dex: 1, str: -1 } },
  6: { name: '6반 · 아무도 모르는 반', desc: '존재감은 없지만 의외의 재능이 숨어 있어요. 지력과 체력이 오르고 말솜씨가 줄어요.', stats: { wit: 1, str: 1, cha: -1 } }
};

function calcTraits(grade, gender, cls) {
  var gt = GRADE_TRAITS[grade], st = GENDER_TRAITS[gender], ct = CLASS_TRAITS[cls];
  var stats = { dex: 0, wit: 0, cha: 0, str: 0 };
  [gt.stats, st.stats, ct.stats].forEach(function (o) { for (var k in o) stats[k] += o[k]; });
  return { stats: stats, rerolls: gt.rerolls, maxhp: 10 + gt.hp + st.hp };
}

function sgn(n) { return (n > 0 ? '+' : (n < 0 ? '−' : '±')) + Math.abs(n); }
function statSpan(stats) {
  return STAT_ORDER.map(function (k) {
    var v = stats[k], c = v > 0 ? 'up' : (v < 0 ? 'down' : '');
    return '<span class="st ' + c + '">' + STAT_NAME[k] + ' ' + sgn(v) + '</span>';
  }).join(' ');
}
function miniStats(o) {
  var a = [];
  STAT_ORDER.forEach(function (k) { if (o[k]) a.push('<span class="st ' + (o[k] > 0 ? 'up' : 'down') + '">' + STAT_NAME[k] + ' ' + sgn(o[k]) + '</span>'); });
  return a.join(' ');
}

function traitsHtml(grade, gender, cls) {
  var gt = GRADE_TRAITS[grade], st = GENDER_TRAITS[gender], ct = CLASS_TRAITS[cls], t = calcTraits(grade, gender, cls);
  var h = '';
  h += '<div class="tr"><b>' + grade + '학년 · ' + gt.name + '</b> ' + miniStats(gt.stats) + ' <span class="st">' + gt.rr + '</span><br><small>' + gt.desc + '</small></div>';
  h += '<div class="tr"><b>' + (gender === '남' ? '남학생' : '여학생') + ' · ' + st.name + '</b> ' + miniStats(st.stats) + ' <span class="st">HP +' + st.hp + '</span><br><small>' + st.desc + '</small></div>';
  h += '<div class="tr"><b>' + ct.name + '</b> ' + miniStats(ct.stats) + '<br><small>' + ct.desc + '</small></div>';
  h += '<div class="tr total"><b>내 능력치</b> ' + statSpan(t.stats) + ' · 재굴림 ' + t.rerolls + '회 · 최대 HP ' + t.maxhp + '</div>';
  return h;
}

// 예전 저장 데이터에도 새 항목을 채워 줘요
function ensureState(s) {
  var t = calcTraits(s.grade, s.gender, s.cls);
  if (!s.stats) s.stats = t.stats;
  if (s.rerolls === undefined) s.rerolls = t.rerolls;
  if (!s.maxhp || s.maxhp > t.maxhp) s.maxhp = t.maxhp;
  if (s.hp !== undefined) s.hp = Math.min(s.hp, s.maxhp);
  if (!s.flags) s.flags = {};
  if (s.flags.met_imj) s.flags.intro_done = true;
  if (!s.bag) s.bag = [];
  if (!s.pos) s.pos = { scene: 'intro', line: 0 };
}

