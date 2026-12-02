// 스토리 시작: 교실 → 복도. 학년마다 시작 상황이 달라요.
//  1학년: 입학 후 첫 금요일, 아직 학교가 낯선 막내들 (1-5 교실, 이솔향 부장이 첫 안내)
//  2학년: 수련회 이야기로 들뜬 금요일 (2-3 교실 등), 중간 학년의 눈치
//  3학년: 고입 원서 얘기로 지친 금요일, 학원 일정에 쫓기는 분위기
// 인물 정의는 npcs.js, 임장구 첫 만남은 scenes1.js 에 있어요.
var SCENES = {};
// ACTORS 는 npcs.js 에서 만들어요 (여기서 다시 만들면 인물이 모두 지워져요)

// 공통: 최구탑 선생님 등장 장면을 학년별 대사로 이어 붙여요
function introCommon(extraSay) {
  return [
    { t: 'say', text: '드르륵—. 앞문이 열렸다. 들어온 사람은 담임 선생님이 아니었다.' },
    { t: 'bg', cast: ['choi'], place: '교실 · 최구탑 선생님 등장' },
    { t: 'say', who: N.choi, text: '자, 모두 자리에 앉아라.', fx: 'shake' },
    { t: 'say', text: '수학 선생님 ' + N.choi + '이다. 손에는 분필과 교과서가 들려 있다. 표정은 평소보다 훨씬 진지하다.' }
  ].concat(extraSay);
}

function introExit() {
  return [
    { t: 'say', who: '나', text: '(시계를 본다. 오후 3시. 수업은 끝나지 않았다. 오늘은 8교시, 9교시까지 이어질 거라고 선생님이 말했다.)' },
    { t: 'say', who: '나', text: '(종례도 예정되어 있지 않대. 이대로 수업만 계속되는 건가? 무슨 일인지 알아봐야 해.)' },
    { t: 'say', who: '나', text: '(이대로 앉아 있으면 안 된다. 선생님 몰래 교실을 빠져나가서 무슨 일인지 알아봐야 해.)' },
    { t: 'check', id: 'exit_class', goal: '선생님 몰래 교실을 빠져나간다', stat: 'dex', dc: 11,
      options: [
        { label: '신발을 벗어 들고 살금살금 나가기', bonus: 2 },
        { label: '친구가 선생님께 질문하는 사이 빠져나가기', mode: 'adv' },
        { label: '"화장실이 급해요!" 하고 당당하게 걸어 나가기', stat: 'cha', bonus: 1, failHp: 2 },
        { label: '선생님이 칠판을 보는 순간 뒷문으로 전력 질주하기', stat: 'str', statMult: 2, failHp: 2 }
      ],
      ok: [
        { t: 'say', text: '아무도 눈치채지 못했다. 소리 없이 뒷문을 닫고 복도로 나왔다.' },
        { t: 'goto', scene: 'hall1' }
      ],
      ng: [
        { t: 'say', who: N.choi, text: '어디 가니? …화장실이라고? 빨리 다녀와라. 문제는 기다려 주마.' },
        { t: 'say', text: '들키긴 했지만 "화장실"이라는 말에 선생님이 순순히 보내 주었다. 등 뒤가 서늘하다.' },
        { t: 'hp', n: -1 },
        { t: 'goto', scene: 'hall1' }
      ] }
  ];
}

SCENES.intro = { steps: [
  { t: 'goto', scene: 'intro2' }
] };

// ---- 1학년: 입학 후 첫 금요일 ----
SCENES.intro1 = { steps: [
  { t: 'bg', bg: 'class', place: '1학년 5반 · 금요일 6교시 직후',
    props: [{ k: 'board' }, { k: 'window', x: 3 }, { k: 'window', r: 3 }, { k: 'clock', x: 45, text: '15:00' }, { k: 'desk' }],
    cast: ['stu1', 'me', 'friendB', 'friendC'] },
  { t: 'say', text: '입학하고 처음 맞는 금요일 6교시가 끝났다. 시계는 오후 3시. 아직 학교가 낯설지만, 오늘은 종례만 하면 집에 간다.' },
  { t: 'say', who: N.stu1, text: '(작은 목소리로) 나 학원 버스 놓치면 안 되는데… 종례 빨리 끝나겠지?' },
  { t: 'say', who: '서연', text: '중학교 처음 오니까 종례도 길까 봐 걱정이었는데, 오늘은 어때?' },
  { t: 'say', who: '지호', text: '초등학교는 종 치면 바로 갔는데… 종례가 이렇게 오래 걸릴 줄이야. 아, 근데 오늘 치킨 먹을 사람?' },
  { t: 'say', who: '나', text: '(1학년이라 모든 게 신기하고 조금은 긴장된다. 다들 가방을 메고 반쯤 일어나 있다.)' }
].concat(introCommon([
  { t: 'say', who: N.stu1, text: '어… 저 선생님은 우리 담임 선생님이 아닌데요…?', mood: 'scared' },
    { t: 'say', who: N.choi, text: '종례? 지금부터 7교시다. 오늘은 8교시, 9교시까지 계속 수업한다. 교과서 127쪽.' },
  { t: 'say', who: '서연', text: '(속삭이며) 진짜야? 중학교는 원래 그런 거야? 아닌 것 같은데…', mood: 'scared' },
  { t: 'say', text: '1학년이라 정말 중학교는 이런가 하고 반쯤 믿어 버리는 아이도 있다. 하지만 시계는 오후 3시에서 움직이지 않는다.' }
])).concat(introExit()) };

// ---- 2학년: 수련회 얘기로 들뜬 금요일 ----
SCENES.intro2 = { steps: [
  { t: 'bg', bg: 'class', place: '교실 · 금요일 6교시 직후',
    props: [{ k: 'board' }, { k: 'window', x: 3 }, { k: 'window', r: 3 }, { k: 'clock', x: 45, text: '15:00' }, { k: 'desk' }],
    cast: ['friendA', 'me', 'friendB', 'friendC'] },
  { t: 'say', text: '금요일 6교시가 끝났다. 시계는 오후 3시. 이제 종례만 하면 집에 간다.' },
  { t: 'say', who: '민준', text: '야, 가방 다 쌌지? 종례 끝나자마자 튀어나가자!' },
  { t: 'say', who: '서연', text: '오늘 학원 일찍 가는 날이야. 제발 빨리 끝내 주세요…' },
  { t: 'say', who: '지호', text: '치킨 먹고 싶다. 이따 다 같이 갈래? 주말이다아—!' },
  { t: 'say', who: '나', text: '(교실이 왁자지껄하다. 다들 가방을 메고 이미 반쯤 일어나 있다.)' }
].concat(introCommon([
  { t: 'bg', cast: ['friendA', 'friendB', 'me', 'choi'] },
  { t: 'say', who: '민준', text: '어… 선생님? 종례는 담임 선생님이…', mood: 'scared' },
  { t: 'say', who: N.choi, text: '종례? 지금부터 7교시다. 오늘은 8교시, 9교시까지 계속 수업한다. 교과서 127쪽 펴라.' },
  { t: 'say', who: '서연', text: '7교시라니요? 우리 6교시까지만 있잖아요!', mood: 'scared' },
  { t: 'say', who: N.choi, text: '시간표는 내가 정한다. 7교시가 끝나도 8교시, 9교시가 이어진다. 자, 이차방정식.', fx: 'shake' },
  { t: 'say', who: '지호', text: '(속삭이며) 야… 이거 좀 이상하지 않아? 선생님이 왜 저러지?', mood: 'scared' }
])).concat(introExit()) };

// ---- 3학년: 고입 원서 얘기로 지친 금요일 ----
SCENES.intro3 = { steps: [
  { t: 'bg', bg: 'class', place: '3학년 3반 · 금요일 6교시 직후',
    props: [{ k: 'board' }, { k: 'window', x: 3 }, { k: 'window', r: 3 }, { k: 'clock', x: 45, text: '15:00' }, { k: 'desk' }],
    cast: ['stu3', 'me', 'friendB', 'friendC'] },
  { t: 'say', text: '3학년의 금요일 6교시가 끝났다. 시계는 오후 3시. 고입 원서 이야기, 학원 시험 이야기로 모두 조금씩 지쳐 있다.' },
  { t: 'say', who: '서연', text: '진짜 이번 주는 길었다… 주말에 학원 시험이 두 개야. 너는?' },
  { t: 'say', who: N.stu3, text: '난 학생회 마무리 서류 때문에 월요일에 일찍 와야 해. 그래도 일단 오늘은 집에 가서 자고 싶다.' },
  { t: 'say', who: '지호', text: '내신 계산기 두드리다가 머리가 아프다. 오늘만은 아무 생각 안 할래. 치킨이나 먹자.' },
  { t: 'say', who: '나', text: '(졸업이 가까워지면서 교실 분위기도 조금씩 가라앉았다. 그래도 금요일 종례 시간은 여전히 반갑다.)' }
].concat(introCommon([
  { t: 'say', who: N.stu3, text: '(이마를 짚으며) 설마 또 보충… 아니겠죠, 선생님?', mood: 'scared' },
  { t: 'say', who: N.choi, text: '종례? 지금부터 7교시다. 오늘은 8교시, 9교시까지 계속 수업한다. 교과서 127쪽.' },
  { t: 'say', who: '서연', text: '(작게) 3학년이라고 이렇게까지 하는 거야? 말도 안 돼…', mood: 'scared' },
  { t: 'say', text: '졸업을 앞둔 3학년이라 "이럴 수도 있겠다" 하고 체념하는 아이도 있다. 하지만 시계가 멈춘 건 이상하다.' }
])).concat(introExit()) };

