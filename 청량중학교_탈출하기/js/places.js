// 층 정보 · 장소 목록 · 잠금 순서 · 단서 개수
// 층 번호: 0 지하1층 / 1 1층 / 2 2층(3학년) / 3 3층(2학년) / 4 4층(1학년)
var FLOORS = [
  { name: '지하 1층', desc: '어둡고 서늘한 지하. 기계 소리가 웅웅 울린다.' },
  { name: '1층', desc: '교장실·보건실·식당이 있는 1층. 현관이 보인다.' },
  { name: '2층(3학년)', desc: '3학년 교실과 교무실이 있는 층. 복도가 유난히 조용하다.' },
  { name: '3층(2학년)', desc: '2학년 층. 교실마다 수업 소리가 새어 나온다.' },
  { name: '4층(1학년)', desc: '1학년 교실과 과학실이 있는 층. 시계가 모두 멈춰 있다.' }
];

// grades: 이 학년 학생에게만 보이는 장소 / lock: 단서나 아이템 조건을 만족해야 들어갈 수 있어요.
var PLACES = [
  // --- 3층(2학년) ---
  { id: 'p_homebase', floor: 3, name: '홈베이스', who: N.lim + ' 선생님' },
  { id: 'p_life', floor: 3, name: '생활안전부', who: N.safety, lock: { flag: 'got_pass', short: '보건실 출입증 필요', hint: '보건실에서 임시 출입증을 받아야 생활안전부에 들어갈 수 있다.' } },
  { id: 'p_counsel', floor: 3, name: '상담실(WEE클래스)', who: N.couns, lock: { flag: 'lc_nurse', short: '보건실 단서 필요', hint: '보건실에서 신인산 선생님의 걱정 이야기를 먼저 들어 보자. 상담실에 대한 단서가 나온다.' } },
  { id: 'p_stu2', floor: 3, name: '2-6 교실', who: N.stu2, grades: [2], lock: { flag: 'intro_done', hint: '문이 안쪽에서 잠겼다.' } },
  { id: 'p_limroom', floor: 3, name: '2학년부', who: '부장 책상', lock: { info: 3, hint: '교무실 문이 잠겨 있다. 사건 단서를 조금 더 모아야 열 수 있을 것 같다.' } },
  // --- 2층(3학년) ---
  { id: 'p_staff', floor: 2, name: '교무기획부', who: N.staff, lock: { flag: 'got_pass', hint: '학생 출입 금지. 출입증이 있어야 들어갈 수 있다.' } },
  { id: 'p_lib', floor: 2, name: '다랭이마루(도서관)', who: N.lib, lock: { flag: 'got_librarykey', hint: '도서관 문은 굳게 잠겨 있다. 열쇠가 필요하다.' } },
  { id: 'p_vice', floor: 2, name: '교감실', who: N.vice, lock: { flag: 'got_pass', hint: '교감실 문 앞에 "결재 중"이 붙어 있다. 출입증이 있어야 노크할 수 있다.' } },
  { id: 'p_head3', floor: 2, name: '3학년부장실', who: N.kimh + ' 부장', grades: [3], lock: { flag: 'lc_stu3', short: '학생회실 단서 필요', hint: '학생회실에서 지안에게 3학년부에 관한 이야기를 먼저 들어 보자.' } },
  { id: 'p_social', floor: 2, name: '2층 복도 · ' + N.social + ' 선생님', who: N.social, lock: { flag: 'lc_couns', short: '상담실 단서 필요', hint: '상담실에서 김준섭 선생님과 먼저 이야기해 보자. 진도표를 살펴보라는 단서를 준다.' } },
  { id: 'p_stu3', floor: 2, name: '학생회실', who: N.stu3, grades: [3], lock: { flag: 'intro_done', hint: '학생회실 문이 잠겨 있다.' } },
  // --- 4층(1학년) ---
  { id: 'p_sci', floor: 4, name: '과학실험실1', who: N.sci, lock: { flag: 'lc_social', short: '사회 수업 단서 필요', hint: '오민숙 선생님이 진도표에서 발견한 방송 신호 조사 의뢰를 확인하자.' } },
  { id: 'p_music', floor: 4, name: '음악실', who: N.art, lock: { flag: 'lc_sci', short: '과학실 단서 필요', hint: '과학실에서 방송 신호 분석 결과를 먼저 확인하자. 종례 음악에 관한 단서가 있다.' } },
  { id: 'p_head1', floor: 4, name: '1학년부장실', who: N.isol + ' 부장', grades: [1], lock: { flag: 'lc_stu1', short: '1-5 교실 단서 필요', hint: '1-5 교실에서 하은에게 이솔향 부장님 이야기를 먼저 들어 보자.' } },
  { id: 'p_stu1', floor: 4, name: '1-5 교실', who: N.stu1, grades: [1], lock: { flag: 'intro_done', hint: '문이 안쪽에서 잠겼다.' } },
  // --- 1층 ---
  { id: 'p_nurse', floor: 1, name: '보건실', who: N.nurse },
  { id: 'p_cafe', floor: 1, name: '학생식당', who: N.cook, lock: { flag: 'intro_done', hint: '식당 문이 잠겨 있다.' } },
  { id: 'p_gym', floor: 1, name: '체육관', who: N.gym, lock: { flag: 'intro_done', hint: '체육관 문이 잠겨 있다.' } },
  { id: 'p_principal', floor: 1, name: '교장실', who: N.principal, lock: { flag: 'got_pass', short: '보건실 출입증 필요', hint: '보건실에서 임시 출입증을 받아야 교장실에 들어갈 수 있다.' } },
  { id: 'p_gate', floor: 1, name: '현관(정문)', who: '중앙 제어함', lock: { flag: 'got_card', short: '교장 인증 카드 필요', hint: '교장 인증 카드를 받으면 정문에 갈 수 있다. 모은 사건 단서에 따라 결말이 달라진다.' } },
  // --- 지하 1층 ---
  { id: 'p_broad', floor: 0, name: '방송실', who: N.sw, lock: { flag: 'got_broadkey', hint: '방송실은 전자 잠금 상태다. 열쇠가 필요하다.' } },
  { id: 'p_power', floor: 0, name: '기계실·전기실', who: '???', lock: { flag: 'ending_started', hint: '철문이 굳게 닫혀 있다.' } }
];

// 임장구에 대한 단서 개수: lc_ 로 시작하는 플래그가 모인 개수예요
var INFO_MID = 4, INFO_HIGH = 7;
function limInfo() {
  var n = 0;
  for (var k in G.flags) if (k.indexOf('lc_') === 0 && G.flags[k]) n++;
  return n;
}
function isLocked(p) {
  if (!p.lock) return false;
  if (p.lock.info !== undefined) return limInfo() < p.lock.info;
  if (p.lock.flag && !G.flags[p.lock.flag]) return true;
  if (p.lock.fixed && fixedCount() < p.lock.fixed) return true;
  return false;
}
// 신념을 바로잡은 선생님 수: fixed_ 로 시작하는 플래그가 모인 개수예요 (beliefs.js 참고)
var FIX_TOTAL = 12;
function fixedCount() {
  var n = 0;
  for (var k in G.flags) if (k.indexOf('fixed_') === 0 && G.flags[k]) n++;
  return n;
}

// 지금 목표 (장소 화면 아래에 표시)
function currentGoal() {
  var f = G.flags;
  if (!f.intro_done) return '복도에서 임장구 선생님을 만나자.';
  if (f.ending_started) return '학생들을 구하러 가자!';
  if (f.got_card) return '교장 인증 카드를 얻었다. 1층 정문으로 가자. 모은 단서에 따라 결말이 달라진다.';
  if (f.got_broadkey) return '방송실을 살펴보고, 교장실에서 인증 카드를 구하자.';
  if (f.got_librarykey) return '열쇠로 도서관에 가서 단서를 찾아보자.';
  if (f.got_pass) return '출입증으로 교무기획부에서 도서관 열쇠 단서를 찾자.';
  return '먼저 1층 보건실의 ' + N.nurse + ' 선생님을 만나 보자. (다른 곳도 둘러볼 수 있어요)';
}

