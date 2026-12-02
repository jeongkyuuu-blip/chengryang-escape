// 장면 모음 1: 복도 첫 만남(학년별) · 임장구 · 홈베이스 · 보건실
// 핵심 설정: 선생님들은 '정신이 이상해진' 게 아니라, 6교시 끝 무렵 방송으로 나온 질문
// "종례는 정말 필요합니까?"에 각자의 가치관대로 대답하고 있을 뿐이에요.
// 그래서 정상인 선생님이 여럿 있고, 임장구가 멀쩡한 건 전혀 이상하지 않아요.
// 사건 단서는 lc_ 로 시작하는 플래그로 모아요 (places.js 의 limInfo 가 개수를 세요).

SCENES.hall1 = { steps: [
  { t: 'floor', f: 'own' },
  { t: 'if', flag: 'g_is_1', yes: [
    { t: 'bg', bg: 'hall', place: '4층(1학년) 복도', props: [{ k: 'light' }, { k: 'door', x: 12 }], cast: ['me'] },
    { t: 'say', text: '복도로 나왔다. 1학년 층 복도는 새 학교 냄새가 아직 가시지 않았다. 교실 안에서 조용한 수업 소리만 새어 나온다.' }
  ], no: [
    { t: 'if', flag: 'g_is_3', yes: [
      { t: 'bg', bg: 'hall', place: '2층(3학년) 복도', props: [{ k: 'light' }, { k: 'door', x: 12 }], cast: ['me'] },
      { t: 'say', text: '복도로 나왔다. 3학년 층 복도는 고입 안내문과 면접 일정표로 빼곡하다. 교실마다 조용하다. 너무 조용하다.' }
    ], no: [
      { t: 'bg', bg: 'hall', place: '3층(2학년) 복도', props: [{ k: 'light' }, { k: 'door', x: 12 }], cast: ['me'] },
      { t: 'say', text: '복도로 나왔다. 뒤에서 문이 닫히자 교실 안의 소리가 뚝 끊겼다. 다른 반에서도 선생님들의 목소리만 이어진다.' }
    ] }
  ] },
  { t: 'say', who: '나', text: '(…이상하다. 복도에 학생이 한 명도 없어. 다들 7교시 수업을 하고 있는 거야?)' },
  { t: 'say', text: '교실 문에 달린 작은 창으로 최구탑 선생님이 칠판에 문제를 쓰는 모습과 친구들의 뒷모습이 보인다. 다시 들어갈 수는 없다. 문이 이미 안에서 잠겼다.' },
  { t: 'say', who: '나', text: '(친구들이 아직 안에 있어. 종례가 왜 사라졌는지 알아내서 다 같이 집에 가야 해.)' },
  { t: 'goto', scene: 'imj_meet' }
] };

// 첫 복도에서 임장구 선생님과 만나요. 다른 학년 부장 선생님은 각자 부장실에 있어요.
SCENES.imj_meet = { steps: [
  { t: 'bg', bg: 'hall', place: '복도 · 임장구 선생님', props: [{ k: 'light' }], cast: ['me', 'lim'] },
  { t: 'say', who: N.lim, text: '쉿, 목소리 낮추렴. 수업 중인 반에 들리면 곤란하니까. 너, 교실에서 나온 거지?' },
  { t: 'say', who: '나', text: '(임장구 선생님이다. 늘 학생들에게 웃으며 먼저 인사해 주는 분. 오늘도 똑같은 얼굴이다.)' },
  { t: 'say', who: N.lim, text: '놀랐겠구나. 나도 마찬가지야. 6교시 끝날 때 방송이 한 번 나왔지? "종례는 정말 필요합니까?"라는 질문.' },
  { t: 'say', who: '나', text: '(그러고 보니 지지직 소리 뒤에 그런 말을 들은 것 같기도 해…)' },
  { t: 'say', who: N.lim, text: '그 뒤로 선생님들이 각자 대답을 내놓기 시작했어. 누구는 진도, 누구는 체력, 누구는 밥… 이유는 제각각이야. 이상해진 건 아니고, 다들 자기 신념대로 움직이는 거지.' },
  { t: 'say', who: N.lim, text: '나는 학교가 제일 좋은 사람이라 일단 상황부터 파악하려고 돌고 있었다. 학생이 같이 움직여 주면 큰 도움이 되겠구나.' },
  { t: 'say', who: N.lim, text: '방송을 멈추려면 방송실 쪽을 살펴야 하는데, 지하는 잠겨 있어. 출입 권한이 필요하다. 1층 보건실 ' + N.nurse + ' 선생님께 가서 비상 열쇠함 이야기를 해 봐라.' },
  { t: 'say', text: '임장구 선생님은 수첩 한 장을 찢어 간단한 약도를 그려 주었다.' },
  { t: 'give', item: '임장구의 약도' },
  { t: 'flag', k: 'met_imj' },
  { t: 'flag', k: 'intro_done' },
  { t: 'say', who: N.lim, text: '학교를 돌아다니며 선생님들 이야기를 들어 봐라. 다들 이유가 있는 분들이니 억지로 막지 말고. 정리되면 나한테 와서 알려 주렴.' },
  { t: 'say', who: '나', text: '(믿을 만한 어른이 있어서 다행이다. 일단 학교를 돌아다니며 이야기를 들어 보자.)' },
  { t: 'say', text: '【장소 선택 화면이 열립니다. 층을 오르내리며 장소를 골라 보세요. 선생님마다 신념이 달라요. 이야기를 많이 들을수록 사건의 진실에 가까워져요.】' },
  { t: 'hub' }
] };

SCENES.hub = { steps: [{ t: 'hub' }] };

// ---------- 홈베이스 (2학년 층) ----------
SCENES.p_homebase = { steps: [
  { t: 'bg', bg: 'hall', place: '3층(2학년) 복도 · 홈베이스', props: [{ k: 'light' }], cast: ['me', 'lim'] },
  { t: 'say', who: N.lim, text: '왔구나. 천천히 둘러보렴. 급할 건 없다.' },
  { t: 'menu', title: '홈베이스 · ' + N.lim + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'imj_ask', label: '방송 질문에 대해 선생님은 어떻게 생각하시는지 묻기', once: true, steps: [
      { t: 'say', who: N.lim, text: '글쎄. 정답이 있는 질문일까? 종례는 오늘 하루를 마무리하는 의식이기도 하고, 아이들을 각자 흩어지게 하는 신호이기도 하지.' },
      { t: 'say', who: N.lim, text: '선생님마다 다르게 느낄 만한 질문이야. 그래서 이렇게 학교가 갈라진 거겠지.' }
    ] },
    { id: 'imj_who', label: '다른 선생님들은 어떤 분들인지 묻기', once: true, steps: [
      { t: 'say', who: N.lim, text: '최구탑 선생님과 오민숙 선생님은 진도를 제일 소중히 여기시지. 박교장 선생님은 종례 없는 체제를 혁신이라 생각하시고, 식당 이헌겅 선생님은 밥 먹은 아이만 보낸다는 분이지.' },
      { t: 'say', who: N.lim, text: '체육 김장호 선생님은 몸이 먼저라고 하시고. 다들 틀린 말은 아니라서 막기가 어렵단다.' }
    ] },
    { id: 'imj_love', label: '임장구 선생님께 학교가 좋으신지 묻기', once: true, steps: [
      { t: 'say', who: N.lim, text: '좋지. 너희가 복도에서 웃고 떠드는 소리가 하루 중 제일 행복하거든.' },
      { t: 'say', who: N.lim, text: '종례 종이 울리면 그 소리가 한꺼번에 사라져서 조금 허전하긴 해. 그래도 그게 학교지.' },
      { t: 'say', who: '나', text: '(선생님이 살짝 웃었다. 평소에도 하시던 말씀 같다.)' },
      { t: 'flag', k: 'lc_homebase' }
    ] }
  ] }
] };


// ================= 선생님마다 신념으로 학생을 집에 못 가게 한다 =================
// 방송 "종례는 정말 필요합니까?" 뒤로 각 선생님이 자기 신념을 이유로 학생을 붙잡고 있어요.
// (임장구가 방송으로 그런 분위기를 만들었다는 건 마지막에야 밝혀져요)

// ---------- 보건실 (신인산: 신념 = 건강) ----------
SCENES.p_nurse = { steps: [
  { t: 'bg', bg: 'office', place: '1층 · 보건실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'nurse'] },
  { t: 'say', text: '보건실에는 소독약 냄새와 따뜻한 조명이 가득했다. ' + N.nurse + ' 선생님이 체온계를 들고 다가온다.' },
  { t: 'say', who: N.nurse, text: '어머, 학생! 교실에서 나왔구나. 어디 열 좀 재 보자. 요즘 감기 걸린 애들이 많거든.' },
  { t: 'say', who: N.nurse, text: '나는 건강이 제일이라고 생각해. 지금 바깥 공기가 안 좋아서 하교하다 아픈 아이가 생길 수 있어. 그러니 아이들은 학교에서 안전하게 쉬어야 해. 내 신념이야.' },
  { t: 'say', who: '나', text: '임장구 선생님이 여기서 비상 열쇠함 이야기를 들어 보라고 하셨어요.' },
  { t: 'say', who: N.nurse, text: '출입증은 이 약상자 안에 있어. 그런데 비밀번호를 내가 헷갈려서… 같이 풀어 볼래? 풀어 주면 나도 마음이 놓이겠어.' },
  { t: 'check', id: 'nurse_box', goal: N.nurse + ' 선생님의 약상자 비밀번호를 푼다', stat: 'wit', dc: 12,
    options: [
      { label: '선생님이 알려 준 힌트를 차분히 따져서 규칙 찾기', bonus: 2, dcMod: 1 },
      { label: '선생님이 기억을 더듬게 부드럽게 도와 드리기', stat: 'cha', bonus: 1 },
      { label: '약상자를 두 번 흔들어 소리로 감 잡기', mode: 'adv', stat: 'dex' },
      { label: '될 대로 되라, 12면 주사위로 빠르게 시도', sides: 12, bonus: 3, failHp: 2 }
    ],
    ok: [
      { t: 'say', text: '딸깍! 약상자가 열렸다. 안에는 은색 출입증이 들어 있었다.' },
      { t: 'give', item: '임시 출입증' }, { t: 'flag', k: 'got_pass' }
    ],
    ng: [
      { t: 'say', text: '삐익! 경고음이 울려서 선생님이 서둘러 껐다. 결국 선생님이 대신 열어 주셨다.' },
      { t: 'hp', n: -1 },
      { t: 'give', item: '임시 출입증' }, { t: 'flag', k: 'got_pass' }
    ] },
  { t: 'say', who: N.nurse, text: '이 출입증이면 교무기획부, 교감실, 교장실에 들어갈 수 있어. 대신 약속해. 몸 아프면 꼭 와서 쉬었다 가기로.' },
  { t: 'say', who: N.nurse, text: '교장 선생님은 "혁신"이 먼저라고 하시고, 교감 선생님은 "책임"이 먼저라고 하시더라. 다들 너희를 위해서라는데, 나는 몸 걱정이 먼저야.' },
  { t: 'flag', k: 'suspect_principal' },
  { t: 'menu', title: '보건실 · ' + N.nurse + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'n_heal', label: '다친 곳을 치료받기', sub: 'HP 회복', once: true, steps: [{ t: 'say', who: N.nurse, text: '이리 와, 소독하고 밴드 붙여 줄게. 아프지 않게 할게.' }, { t: 'hp', n: 5 }] },
    { id: 'n_value', label: '"왜 하교하면 아플 것 같으세요?" 묻기', once: true, steps: [
      { t: 'say', who: N.nurse, text: '솔직히 말하면 요즘 방송에서 자꾸 "집에 가면 아플 수 있다"는 이야기가 나오더라. 이상하다 싶으면서도 내 걱정과 같아서 그냥 믿어 버렸어.' },
      { t: 'say', who: N.nurse, text: '그 얘기라면 상담실의 김준섭 선생님도 들었을 거야. 아이들이 학교에 남아 있어야 행복한 건지 물어봐 줘.' },
      { t: 'flag', k: 'lc_nurse' }
    ] }, fixNurse()
  ] }
] };

// ---------- 생활안전부 (이양준: 신념 = 안전) ----------
SCENES.p_life = { steps: [
  { t: 'bg', bg: 'office', place: '3층 · 생활안전부', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'safety'] },
  { t: 'say', text: '생활안전부 안에는 CCTV 화면이 가득하다. ' + N.safety + ' 선생님이 모니터 앞에서 팔짱을 끼고 서 있다.' },
  { t: 'say', who: N.safety, text: '학생이 왜 교실 밖에 있니? 교실로 돌아가라. 학교 안이 제일 안전하다.' },
  { t: 'say', who: N.safety, text: '나는 안전이 신념이다. 하교길에 교통사고, 낯선 사람, 학원 뺑뺑이… 위험이 너무 많아. 학생이 학교 안에 있는 게 가장 안전한 거다.' },
  { t: 'check', id: 'safety_pass', goal: N.safety + ' 선생님을 설득해서 CCTV 기록을 본다', stat: 'cha', dc: 14,
    options: [
      { label: '"선생님 말씀이 맞아요, 안전이 제일 중요하죠" 하고 먼저 공감하기', bonus: 2, dcMod: 1 },
      { label: '안전 점검 규정을 하나하나 들어 가며 이야기하기', stat: 'wit', mode: 'adv' },
      { label: '"CCTV 화면 좀 보여 주세요" 하고 당당하게 요청하기', bonus: 1, failHp: 1 },
      { label: '다른 쪽으로 주의를 돌린 틈에 모니터 훑어보기', stat: 'dex', bonus: 1, dcMod: 1 }
    ],
    ok: [
      { t: 'say', text: '선생님이 마지못해 화면을 돌려 주었다. 어젯밤 방송실 앞 복도에 우산을 든 누군가가 서성이는 모습이 찍혀 있다. 얼굴은 보이지 않는다.' },
      { t: 'flag', k: 'cctv_shadow' }, { t: 'flag', k: 'lc_cctv' }, { t: 'give', item: 'CCTV 단서' },
      { t: 'say', who: N.safety, text: '이런 건 아무한테나 안 보여 주는데… 안전을 생각하는 학생이라서 봐 준 거다.' }
    ],
    ng: [
      { t: 'say', who: N.safety, text: '규정은 규정이다. 돌아가라.' },
      { t: 'hp', n: -1 },
      { t: 'say', text: '쫓겨났다. 하지만 선생님의 신념 자체는 나쁘지 않다. 천천히 다시 이야기해 볼 수 있을 것 같다.' }
    ] },
  { t: 'menu', title: '생활안전부 · ' + N.safety, exit: '장소 선택으로', options: [
    { id: 'g_value', label: '"왜 학교 안이 제일 안전하다고 생각하세요?" 묻기', once: true, steps: [
      { t: 'say', who: N.safety, text: '학생부에 올라오는 사고 기록을 매일 본다. 하교 후 사고가 학교 안 사고보다 훨씬 많다. 그래서 요즘 방송 말이 틀리지 않다고 믿게 됐지.' },
      { t: 'say', who: N.safety, text: '…이상하다. 방송이 나오기 전에는 이렇게까지 극단적으로 생각하지 않았는데.' },
      { t: 'flag', k: 'lc_life' }
    ] }, fixSafety()
  ] }
] };

// ---------- 상담실 (김준섭: 신념 = 학생의 행복) ----------
SCENES.p_counsel = { steps: [
  { t: 'bg', bg: 'lib', place: '3층 · 상담실(WEE클래스)', props: [{ k: 'light' }], cast: ['me', 'couns'] },
  { t: 'say', text: '아늑한 조명이 켜진 상담실. ' + N.couns + ' 선생님이 차를 따르고 있다.' },
  { t: 'say', who: N.couns, text: '어서 와요. 많이 놀랐죠? 앉아서 숨부터 돌려요. 나는 학생이 행복한 게 제일 중요하다고 믿는 사람이에요.' },
  { t: 'say', who: N.couns, text: '그런데 학교 끝나고 집에 가면 혼자 있는 아이들이 많아요. 학교에서 친구들과 웃고 있는 시간이 제일 행복해 보이거든요. 그래서 오늘은 보내기가 망설여져요.' },
  { t: 'menu', title: '상담실 · ' + N.couns + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'c_rest', label: '잠시 쉬며 마음 가라앉히기', sub: 'HP 회복, 재굴림 +1', once: true, steps: [{ t: 'say', who: N.couns, text: '숨을 크게 쉬어요. 괜찮아, 잘하고 있어요.' }, { t: 'hp', n: 4 }, { t: 'reroll', n: 1 }] },
    { id: 'c_why', label: '"집이 불행한 아이도 있지만, 학교에서만 행복한 건 아니잖아요?" 말하기', once: true, steps: [
      { t: 'say', who: N.couns, text: '…맞아요. 내가 행복을 너무 좁게 봤네요. 이상하죠, 오늘따라 그 생각이 강하게 들었어요. 마치 누가 내 마음을 크게 키워 놓은 것처럼.' },
      { t: 'flag', k: 'lc_couns' }
    ] },
    { id: 'c_counsel', label: '내 고민을 상담하기', once: true, steps: [
      { t: 'say', who: N.couns, text: '지금 마음이 어때요? 무섭죠. 하지만 무서운 마음이 학생을 지켜 주기도 해요.' },
      { t: 'reroll', n: 1 }
    ] }, fixCouns()
  ] }
] };

// ---------- 체육관 (김장호: 신념 = 체력) ----------
SCENES.p_gym = { steps: [
  { t: 'bg', bg: 'office', place: '1층 · 체육관', props: [{ k: 'light' }], cast: ['me', 'gym'] },
  { t: 'say', text: '체육관 안은 농구공 튀는 소리로 가득하다. ' + N.gym + ' 선생님이 호루라기를 목에 건 채 서 있다.' },
  { t: 'say', who: N.gym, text: '체력이 가장 중요하다! 공부도 체력이 있어야 할 수 있어. 집에 가서 쉬기보다 학교에서 더 훈련해야 체력이 길러지니, 오늘은 아무도 하교시키지 않겠다.' },
  { t: 'say', who: N.gym, text: '그래서 오늘은 7교시, 8교시에도 체력 훈련이다. 집에 갈 시간 없다! 마침 잘 왔다. 5대 5 미니 게임 도와줄래? 이기면 단서를 하나 알려 주마.' },
  { t: 'check', id: 'gym_game', goal: '체육 선생님과 함께 농구 슛 게임에서 이긴다', stat: 'str', dc: 12,
    options: [
      { label: '힘차게 달려가서 몸싸움으로 공 따내기', bonus: 2 },
      { label: '팀원에게 큰 소리로 신호를 보내며 협동하기', stat: 'cha', mode: 'adv', dcMod: 1 },
      { label: '재빠른 발로 수비를 따돌리고 슛하기', stat: 'dex', bonus: 1 },
      { label: '무조건 3점 슛으로 한 방에 뒤집기', sides: 12, bonus: 4, failHp: 2 }
    ],
    ok: [
      { t: 'say', text: '버저비터! 승리했다! 선생님이 껄껄 웃으며 어깨를 두드렸다.' },
      { t: 'say', who: N.gym, text: '잘했다! 약속대로 하나 알려 주지. 어젯밤 늦게 체육관 열쇠를 반납하러 왔더니 2학년 부장님이 방송실 쪽에서 올라오시더라. 이 늦은 시간에 웬일이냐고 물었더니 그냥 웃으셨어.' },
      { t: 'flag', k: 'lc_gym' }, { t: 'give', item: '체육관 열쇠 반납 기록' }
    ],
    ng: [
      { t: 'say', who: N.gym, text: '아쉽구나. 몸은 반복해야 느는 거야. 다음에 다시 와라.' },
      { t: 'hp', n: -2 }
    ] },
  { t: 'menu', title: '체육관 · ' + N.gym, exit: '장소 선택으로', options: [
    { id: 'gy_rest', label: '스트레칭하며 몸 풀기', sub: 'HP 회복', once: true, steps: [{ t: 'say', who: N.gym, text: '숨 크게 쉬고, 어깨 펴고! 좋아, 좋아.' }, { t: 'hp', n: 5 }] },
    { id: 'gy_value', label: '"왜 7교시, 8교시까지 하세요?" 묻기', once: true, steps: [
      { t: 'say', who: N.gym, text: '원래는 그렇게까지 안 하는데 오늘은 이상하게 더 시키고 싶더라. 방송에서 "체력이 곧 학교다"라는 말이 계속 들려서 말이야. 나도 모르게 따라 하고 있었나 보다.' }
    ] }, fixGym()
  ] }
] };

