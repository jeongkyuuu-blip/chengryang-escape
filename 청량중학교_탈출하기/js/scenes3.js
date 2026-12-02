// 장면 모음 3: 교장실 · 방송실 · 기계실
// 박교장: "혁신"이 신념인 사람. 종례 없는 체제가 새 혁신이라고 믿어요.
// 노지헌: "기계는 기계일 뿐"이 신념. 누가 만졌는지 기록으로만 판단해요.

SCENES.p_power = { steps: [
  { t: 'bg', bg: 'dark', place: '지하 1층 · 기계실·전기실', props: [{ k: 'light' }], cast: ['me'] },
  { t: 'say', text: '철문 너머에서 쿵, 쿵, 심장 소리 같은 진동이 울린다. 아직은 안으로 들어갈 수 없다.' },
  { t: 'hub' }
] };

// ---------- 교장실 (박교장: 신념 = 혁신) ----------
SCENES.p_principal = { steps: [
  { t: 'bg', bg: 'office', place: '1층 · 교장실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'principal'] },
  { t: 'say', text: '교장실의 책상 뒤에서 ' + N.principal + ' 선생님이 두꺼운 책을 덮고 일어섰다. 표정은 흔들림이 없다.' },
  { t: 'say', who: N.principal, text: '학생이 여기까지 왔구나. 환영한다. 내 신념은 혁신이다. 익숙한 방식에 머물지 않고 학교를 바꾸는 게 중요하지.' },
  { t: 'say', who: N.principal, text: '종례 없이 수업과 활동을 이어 가는 체제, 그게 내가 생각한 혁신이야. 아이들이 더 오래 학교에서 배우고 함께 지낼 수 있도록 보충학습 시범 사업을 승인했다.' },
  { t: 'say', text: '책상 위에는 "보충학습 시범 사업 승인서"와 "학교 방송 장치 연장 운영 결재서"가 펼쳐져 있다. 모두 교장의 도장이 찍혀 있다.' },
  { t: 'say', who: '나', text: '(교장 선생님은 종례 없는 체제가 혁신이라고 믿으시는구나. 그런데 "방송 장치 연장 운영" 결재서는 어딘가 이상하다…)' },
  { t: 'give', item: '보충학습 승인서' },
  { t: 'flag', k: 'principal_seen' },
  { t: 'menu', title: '교장실 · ' + N.principal, exit: '장소 선택으로', options: [
    { id: 'pr_ask', label: '"방송 장치 결재는 직접 하셨어요?" 묻기', once: true, steps: [
      { t: 'say', who: N.principal, text: '보충학습 건은 내가 직접 했다. 하지만 방송 장치 연장 운영이라… 내 기억에는 없다. 서류가 많아서 누가 끼워 넣었을 수도 있겠지.' },
      { t: 'say', who: N.principal, text: '입력 단말기 번호가 어디였더라… 2학년부였던 것 같기도 하고.' },
      { t: 'flag', k: 'lc_principal' }
    ] },
    { id: 'pr_desk', label: '인증 카드를 빌려 달라고 정중히 부탁하기', sub: '교장 선생님의 혁신 신념을 존중하며 부탁한다', hideIf: 'got_card', steps: [
  { t: 'check', id: 'pr_card', goal: N.principal + ' 선생님께 인증 카드를 빌린다', stat: 'cha', dc: 13,
        options: [
          { label: '"새로운 제도도 학생에게 도움이 되어야 해요" 하고 설득하기', bonus: 2 },
          { label: '혁신은 학생 의견을 듣는 데서 시작한다고 설명하기', stat: 'wit', mode: 'adv', dcMod: 1 },
          { label: '그동안 모은 단서를 하나씩 보여 드리기', stat: 'wit', bonus: 1, dcMod: -1 },
          { label: '서랍을 몰래 열어 카드를 집기', stat: 'dex', failHp: 2 }
        ],
        ev: ['suspect_principal', 'lc_principal', 'lc_vice'], evMax: 3,
        ok: [{ t: 'say', who: N.principal, text: '…혁신은 제도를 바꾸는 것만이 아니었구나. 학생 목소리를 듣는 일도 필요하지. 이 카드를 맡기마. 대신 정문 제어함에서만 써라.' }, { t: 'give', item: '교장 인증 카드' }, { t: 'flag', k: 'got_card' }],
        ng: [{ t: 'say', who: N.principal, text: '아직은 때가 아니다. 이 혁신을 쉽게 포기할 수는 없다.', fx: 'shake' }, { t: 'hp', n: -1 }, { t: 'say', text: '다시 다른 단서를 모아서 도전해 볼 수 있다.' }]
      }
    ] }, fixPrincipal()
  ] }
] };

// ---------- 교감실 (서교감: 신념 = 책임) ----------
SCENES.p_vice = { steps: [
  { t: 'bg', bg: 'office', place: '2층 · 교감실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'vice'] },
  { t: 'say', text: '교감실. 서류 더미 사이에서 ' + N.vice + ' 선생님이 결재판을 들고 서 있다. 눈 밑이 거뭇하다.' },
  { t: 'say', who: N.vice, text: '학생이 여긴 웬일이냐. 나는 책임이 신념이다. 학교를 나선 학생에게 사고가 나면 그 책임은 누구에게 있겠니?' },
  { t: 'say', who: N.vice, text: '집에 보내면 학교 책임이 아니지만, 학교에 있으면 내 책임이야. 그래서 나는 학생이 학교 안에 있는 게 마음이 편하다. 내 눈으로 확인할 수 있으니까.' },
  { t: 'say', who: '나', text: '(책임을 지려다 오히려 학생을 가두는 셈이네.)' },
  { t: 'menu', title: '교감실 · ' + N.vice, exit: '장소 선택으로', options: [
    { id: 'v_help', label: '결재 서류 정리를 도와 드리기', sub: 'HP 회복', once: true, steps: [{ t: 'say', who: N.vice, text: '고맙다. 한결 가벼워졌구나.' }, { t: 'hp', n: 3 }] },
    { id: 'v_ask', label: '"교감 선생님도 방송 때문에 그렇게 생각하시게 된 거 아니에요?" 묻기', once: true, steps: [
      { t: 'say', who: N.vice, text: '…글쎄다. 이상하게 방송이 나온 뒤로 평소 걱정하던 게 몇 배로 커졌다. 책임이라는 단어가 머릿속에서 자꾸 울린다.' },
      { t: 'say', who: N.vice, text: '그러고 보니 내 결재함에 임장구 부장이 "교직원 걱정 점검표"를 돌렸더라. 모두에게 걱정거리를 적게 했다는데, 그게 뭐였는지 기억이 안 나.' },
      { t: 'flag', k: 'lc_vice' }
    ] }, fixVice()
  ] }
] };

// ---------- 방송실 (박주희: 신념 = 소통) ----------
SCENES.p_broad = { steps: [
  { t: 'bg', bg: 'broad', place: '지하 1층 · 방송실', props: [{ k: 'console', x: 10 }, { k: 'console', r: 10 }], cast: ['me', 'sw'] },
  { t: 'say', text: '방송실 문을 열자 콘솔의 불빛이 번쩍거렸다. ' + N.sw + ' 선생님이 헤드셋을 쓴 채 화면을 노려보고 있다.' },
  { t: 'say', who: N.sw, text: '어, 학생이 여기까지 왔네. 나는 소통이 신념이야. 방송은 모두의 마음이 오가는 길이거든. 그래서 방송이 끊기는 건 못 참아.' },
  { t: 'say', who: N.sw, text: '종례 방송이 사라진 뒤로 아이들이 집에 가면 더 이상 학교랑 이야기할 수 없을까 봐 걱정돼서, 하교 방송도 계속 틀고 있어. 그런데 이상한 입력이 하나 있어.' },
  { t: 'say', who: N.sw, text: '"연장 운영" 명령이 교장 인증으로 들어갔는데, 입력 속도가 너무 빨랐어. 독수리 타법인 교장 선생님이 그렇게 칠 리가 없지.' },
  { t: 'flag', k: 'fast_input' },
  { t: 'check', id: 'broad_log', goal: '방송 장치의 입력 기록을 불러온다', stat: 'wit', dc: 14,
    evLc: true, evMax: 4,
    options: [
      { label: '기록 시간대를 차근차근 따져 보기', bonus: 2, dcMod: 1 },
      { label: '박주희 선생님과 함께 화면을 읽으며 이야기 나누기', stat: 'cha', mode: 'adv' },
      { label: '종소리 악보의 숫자를 입력해 보기', stat: 'wit', bonus: 1, dcMod: -1, need: 'music_code', needHint: '음악실에서 종소리 악보 단서를 찾기' },
      { label: '12면 주사위로 감에 맡기고 아무 버튼이나 누르기', sides: 12, bonus: 4, failHp: 3 }
    ],
    ok: [
      { t: 'say', text: '화면에 기록이 떴다. "연장 운영 입력 — 교장 인증 사용 / 입력 장치: 교무용 단말기 3번". 교장 인증은 도용된 흔적이 있다.' },
      { t: 'flag', k: 'broad_log' }, { t: 'give', item: '방송 입력 기록' },
      { t: 'say', who: N.sw, text: '단말기 3번이 어디 소속인지는 내 권한으로 못 봐. 다만 이건 확실해. 교장 선생님 본인은 아니라는 것.' },
      { t: 'flag', k: 'lc_broad' }
    ],
    ng: [
      { t: 'say', text: '경고음이 울리고 콘솔에서 작은 불꽃이 튀었다. 그래도 로그 일부는 읽을 수 있었다.' },
      { t: 'hp', n: -2 }, { t: 'flag', k: 'broad_log' }, { t: 'give', item: '방송 입력 기록' }
    ] },
  { t: 'say', who: N.sw, text: '정문 중앙 제어함에서 "해제"를 하면 전체 방송이 풀려. 해제에는 교장 인증 카드가 필요해.' },
  { t: 'flag', k: 'reached_broad' },
  { t: 'menu', title: '방송실 · ' + N.sw + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'b_help', label: '박주희 선생님과 함께 장비 점검하기', sub: 'HP 회복', once: true, steps: [{ t: 'say', who: N.sw, text: '고마워. 덕분에 한숨 돌렸다.' }, { t: 'hp', n: 4 }] },
    { id: 'b_value', label: '"소통이 왜 그렇게 중요해요?" 묻기', once: true, steps: [
      { t: 'say', who: N.sw, text: '말이 끊기면 오해가 쌓이거든. 그런데 이번 방송은 한쪽에서만 계속 쏟아졌어. "종례는 필요한가"라는 질문 하나가 모든 선생님의 걱정에 불을 붙인 것 같아.' },
      { t: 'say', who: N.sw, text: '그 질문을 만든 사람이 누군지는 몰라도, 사람들 걱정을 아주 잘 아는 사람이야.' },
      { t: 'flag', k: 'lc_broad2' }
    ] }
  ] }
] };

