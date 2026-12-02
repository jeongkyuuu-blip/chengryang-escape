// 장면 모음 2: 각 장소의 NPC · 서브 이벤트
// 선생님마다 "종례는 필요한가"에 대한 신념이 달라요.
//  최구탑·오민숙(진도) / 박교장(혁신) / 이헌겅(밥) / 김장호(체력) / 김준섭(마음) / 안멍순(우정) /
//  김은조(기록) / 김지헌(절차) / 김동녕(안전) / 노지헌(기계는 기계일 뿐) / 권헉주(음악) / 임장구(학생 사랑)
// lc_ 로 시작하는 플래그가 '임장구에 대한 단서'예요. 한 번에 한두 개씩만 얻게 했어요.

// ---------- 임장구에게 보고 ----------
SCENES.report = { steps: [
  { t: 'bg', bg: 'hall', place: '복도 · ' + N.lim + ' 선생님', props: [{ k: 'light' }], cast: ['me', 'lim'] },
  { t: 'say', who: N.lim, text: '왔구나. 그래, 뭘 알아냈니?' },
  { t: 'if', flag: 'got_card', yes: [
    { t: 'say', who: '나', text: '교장 인증 카드를 얻었어요. 이걸로 정문 제어함을 풀면 된대요.' },
    { t: 'say', who: N.lim, text: '그래, 정문 제어함이지. 같이 가자꾸나. 먼저 내려가서 기다리마.' }
  ], no: [
    { t: 'if', flag: 'principal_seen', yes: [
      { t: 'say', who: '나', text: '교장 선생님 서랍에 인증 카드가 있을 것 같아요.' },
      { t: 'say', who: N.lim, text: '그렇구나. 책임이 무거운 분이라 중요한 건 직접 보관하시겠지. 잘 찾아보렴.' }
    ], no: [
      { t: 'if', flag: 'got_pass', yes: [
        { t: 'say', who: '나', text: '신인산 선생님께 출입증을 받았어요.' },
        { t: 'say', who: N.lim, text: '잘했구나. 그 출입증이면 교무기획부와 교장실에 들어갈 수 있다. 천천히 돌아보렴.' }
      ], no: [{ t: 'say', who: N.lim, text: '아직 보건실에 안 가 봤구나. 편한 순서대로 둘러봐도 괜찮다.' }] }
    ] }
  ] },
  { t: 'hub' }
] };

// ---------- 학년별 학생 NPC (2-6 / 1-5 / 학생회실) ----------
SCENES.p_stu2 = { steps: [
  { t: 'bg', bg: 'class', place: '3층 · 2-6 교실', props: [{ k: 'board' }, { k: 'desk' }], cast: ['me', 'stu2'] },
  { t: 'say', text: '2-6 교실. 학생들은 수업을 듣는 척하고 있는데, 한 명이 책상 밑으로 손을 흔든다. ' + N.stu2 + '이다.' },
  { t: 'say', who: N.stu2, text: '(작게) 야, 너 어떻게 나왔어? 나 지금 화장실 간다고 하고 몰래 앉아 있었어.' },
  { t: 'say', who: N.stu2, text: '우리 부장님 말이야. 평소엔 하교할 때마다 꼭 교문까지 따라 나와서 인사해 주셨는데, 오늘은 안 보이더라. 이상하지 않아?' },
  { t: 'flag', k: 'lc_stu2' },
  { t: 'menu', title: '2-6 교실 · ' + N.stu2, exit: '장소 선택으로', options: [
    { id: 's2_help', label: '도윤에게 같이 교실을 빠져나가자고 제안하기', once: true, steps: [
      { t: 'check', id: 'stu2_help', goal: N.stu2 + '과 함께 교실을 몰래 빠져나온다', stat: 'dex', dc: 10,
        options: [
          { label: '선생님이 칠판을 쓸 때마다 한 칸씩 이동하기', bonus: 2 },
          { label: '도윤이 먼저 질문하는 사이 뒷문으로 나가기', mode: 'adv' },
          { label: '"화장실 같이 다녀올게요" 하고 둘이 나가기', stat: 'cha', bonus: 1 },
          { label: '뛰어서 순식간에 나가기', sides: 12, statMult: 2, failHp: 2 }
        ],
        ok: [{ t: 'say', text: '도윤이 같이 나왔다. 학생이 한 명 더 생겼다.' }, { t: 'flag', k: 'stu2_ally' }, { t: 'reroll', n: 1 }],
        ng: [{ t: 'say', text: '들켜서 같이 못 나왔지만, 도윤이 뒤에서 응원해 준다. 다음엔 꼭 나오겠다고 한다.' }, { t: 'hp', n: -1 }]
      }
    ] }
  ] }
] };

SCENES.p_stu1 = { steps: [
  { t: 'bg', bg: 'class', place: '4층 · 1-5 교실', props: [{ k: 'board' }, { k: 'desk' }], cast: ['me', 'stu1'] },
  { t: 'say', text: '1-5 교실. 작은 몸집의 ' + N.stu1 + '이 책상에 엎드려 있다가 나를 보고 눈이 동그래졌다.' },
  { t: 'say', who: N.stu1, text: '선배… 아니, 같은 1학년이구나. 나 무서워. 우리 담임 선생님도 말 안 하시고, 부장 선생님도 안 보이셔.' },
  { t: 'say', who: N.stu1, text: '근데 있잖아. 임장구 부장님은 우리 학교 오고 처음 인사해 주신 분이야. 입학식 날 교문에서 같이 걸어 주셨거든.' },
  { t: 'flag', k: 'lc_stu1' },
  { t: 'menu', title: '1-5 교실 · ' + N.stu1, exit: '장소 선택으로', options: [
    { id: 's1_calm', label: '하은을 달래 주기', sub: '재굴림 +1', once: true, steps: [{ t: 'say', who: N.stu1, text: '고마워. 조금 괜찮아졌어. 이거 가져가. 아까 복도에서 주웠어.' }, { t: 'give', item: '작은 쪽지' }, { t: 'reroll', n: 1 }] }
  ] }
] };

SCENES.p_stu3 = { steps: [
  { t: 'bg', bg: 'office', place: '2층 · 학생회실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'stu3'] },
  { t: 'say', text: '학생회실. 회장 ' + N.stu3 + '이 서류를 정리하고 있다. 눈 밑이 어둡다.' },
  { t: 'say', who: N.stu3, text: '나도 방송 들었어. 근데 학생회 회의록에 이상한 게 있더라. 2학기 초에 "방과 후 학교 운영 개선 건의"가 올라왔는데, 건의자가 비어 있어.' },
  { t: 'say', who: N.stu3, text: '누가 올렸는지 확인하려면 2학년부 서류를 봐야 하는데… 학생은 못 들어가거든.' },
  { t: 'flag', k: 'lc_stu3' },
  { t: 'menu', title: '학생회실 · ' + N.stu3, exit: '장소 선택으로', options: [
    { id: 's3_help', label: '지안에게 협력을 부탁하기', once: true, steps: [
      { t: 'say', who: N.stu3, text: '그래, 같이 알아보자. 이건 학생회 일이니까. 회의록 사본 줄게.' },
      { t: 'give', item: '학생회 회의록 사본' }, { t: 'reroll', n: 1 }
    ] }
  ] }
] };

// ---------- 2층 복도 (오민숙: 신념 = 진도) ----------
SCENES.p_social = { steps: [
  { t: 'bg', bg: 'hall', place: '2층(3학년) 복도', props: [{ k: 'light' }], cast: ['me', 'social'] },
  { t: 'say', text: '2층 복도에서 사회 선생님 ' + N.social + ' 선생님이 진도표를 살펴보고 있다.' },
  { t: 'say', who: N.social, text: '오늘 수업 진도가 아직 남았어. 배우기로 한 데까지 끝내야 하루가 제대로 마무리된다고 생각해.' },
  { t: 'say', who: N.social, text: '종례가 사라진 덕에 수업을 더 할 수 있잖니. 진도를 다 나가면 모두에게 도움이 될 거야.' },
  { t: 'check', id: 'social_map', goal: N.social + ' 선생님과 남은 진도표를 확인한다', stat: 'wit', dc: 12,
    options: [
      { label: '오늘 배운 내용을 친구에게 설명해 보이며 이해를 확인하기', bonus: 2 },
      { label: '다음 시간에 이어 배워도 괜찮다고 차분히 말하기', stat: 'cha', mode: 'adv' },
      { label: '진도표에서 이미 배운 부분을 찾아 보여 주기', bonus: 1 },
      { label: '교과서를 한꺼번에 넘겨 진도 끝이라고 우기기', stat: 'dex', failHp: 2 }
    ],
    ok: [
      { t: 'say', who: N.social, text: '그래, 오늘 배운 내용을 자기 말로 설명할 수 있으면 충분히 배운 거야. 무리해서 진도표만 채우는 건 수업이 아니지.' },
      { t: 'say', who: N.social, text: '남은 내용은 다음 시간에 이어 가자. 아이들을 보내도 괜찮겠어.' },
      { t: 'say', who: N.social, text: '진도표 뒤에 방송 신호 조사 의뢰가 붙어 있네. 과학실의 안멍순 선생님께 확인해 봐.' },
      { t: 'flag', k: 'lc_social' }
    ],
    ng: [
      { t: 'say', who: N.social, text: '아직은 진도를 멈추기 어렵구나. 수업을 더 해 보고 다시 이야기하자.' },
      { t: 'hp', n: -1 },
      { t: 'say', text: '진도표 뒤에 과학실 방송 신호 조사 의뢰가 붙어 있다. 오민숙 선생님이 확인해 보라고 했다.' },
      { t: 'flag', k: 'lc_social' }
    ]
  },
  { t: 'menu', title: '2층 복도 · ' + N.social + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'so_value', label: '진도가 밀리면 어떤 점이 걱정되는지 묻기', once: true, steps: [
      { t: 'say', who: N.social, text: '아이들이 배울 기회를 놓칠까 봐 늘 조급했어. 하지만 많이 나가는 것보다 잘 배우는 게 먼저라는 걸 잊었네.' },
      { t: 'flag', k: 'lc_social2' }
    ] }, fixSocial()
  ] }
] };

// ---------- 교무기획부 (김지헌: 절차가 곧 정의) ----------
SCENES.p_staff = { steps: [
  { t: 'bg', bg: 'office', place: '2층 · 교무기획부', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'staff'] },
  { t: 'say', text: '교무기획부. 서류가 산더미처럼 쌓여 있고 ' + N.staff + ' 선생님이 컴퓨터 앞에서 서류를 확인하고 있다.' },
  { t: 'say', who: N.staff, text: '절차를 지키지 않으면 아무것도 인정되지 않아. 종례도 마찬가지야. 공식 시간표에 있으니 해야 하는데, 오늘은 시간표가 바뀌었더라.' },
  { t: 'say', who: N.staff, text: '"방송 장치 연장 운영" 결재 서류가 왔는데 번호가 이상해. 확인 좀 도와줄래? 서류 더미에서 열쇠 보관 대장도 찾아야 하거든.' },
  { t: 'check', id: 'staff_log', goal: '서류 더미에서 열쇠 보관 대장을 찾는다', stat: 'wit', dc: 13,
    options: [
      { label: '서류를 날짜순으로 정리하며 규칙 찾기', bonus: 2 },
      { label: '김지헌 선생님이 안심하게 절차를 하나씩 확인해 드리며 찾기', stat: 'cha', mode: 'adv', dcMod: 1 },
      { label: '선생님 눈에 띄지 않게 재빨리 뒤지기', stat: 'dex', bonus: 1 },
      { label: '서류 더미를 조심스럽게 나누어 단서를 찾기', stat: 'str', statMult: 2, failHp: 1 }
    ],
    ok: [
      { t: 'say', text: '찾았다! 대장에는 "도서관 열쇠 — 보충학습 사업 관련 대출 · 결재 박교장"이라고 적혀 있다.' },
      { t: 'flag', k: 'got_librarykey' }, { t: 'give', item: '도서관 열쇠' }, { t: 'flag', k: 'log_principal' }
    ],
    ng: [
      { t: 'say', text: '서류가 우수수 쏟아졌지만 마지막 장에서 열쇠를 발견했다.' },
      { t: 'hp', n: -1 }, { t: 'flag', k: 'got_librarykey' }, { t: 'give', item: '도서관 열쇠' }
    ] },
  { t: 'say', who: N.staff, text: '결재 서류는 모두 교장 선생님 도장이 찍혀 있어. 의심하고 싶진 않지만 절차 하나는 확실하다. 다만 "입력 단말기"가 2학년부 쪽이라는 기록이 있더라.' },
  { t: 'flag', k: 'lc_staff' },
  { t: 'menu', title: '교무기획부 · ' + N.staff, exit: '장소 선택으로', options: [
    { id: 'st_value', label: '"절차가 왜 그렇게 중요하세요?" 묻기', once: true, steps: [
      { t: 'say', who: N.staff, text: '절차는 모든 사람을 평등하게 만들어 주잖아. 규칙 없이 움직이면 약한 사람이 먼저 다치거든.' }
    ] }, fixStaff()
  ] }
] };

// ---------- 3학년부장실 (김호민: 졸업이 첫째) ----------
SCENES.p_head3 = { steps: [
  { t: 'bg', bg: 'office', place: '2층 · 3학년부장실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'kimh'] },
  { t: 'say', text: '3학년부. ' + N.kimh + ' 부장 선생님이 서류와 원서 더미 앞에서 이마를 짚고 있다.' },
  { t: 'say', who: N.kimh, text: '졸업은 내가 가장 중요하게 여기는 가치란다. 졸업하는 날까지는 학생들이 학교에 반드시 남아 있어야 해. 졸업할 때까지 지켜보는 게 내 책임이라고 생각하거든.' },
  { t: 'say', who: N.kimh, text: '오늘 종례가 사라진 일도 졸업을 앞둔 아이들에게 영향을 줄 수 있어. 하지만 학생을 가둬 두는 게 맞는지는 더 생각해 봐야겠구나.' },
  { t: 'menu', title: '3학년부장실 · ' + N.kimh, exit: '장소 선택으로', options: [
    { id: 'k_help', label: '졸업 서류 정리를 도와 드리기', sub: 'HP 회복', once: true, steps: [{ t: 'say', who: N.kimh, text: '고맙다. 덕분에 한결 가벼워졌구나.' }, { t: 'hp', n: 3 }] },
    { id: 'k_lim', label: '2학년부 임장구 선생님은 어떤 분이세요?', once: true, steps: [
      { t: 'say', who: N.kimh, text: '임 부장님? 학년이 달라도 늘 우리 아이들 졸업 소식까지 챙기시는 분이지. 아주 정이 많은 분이야.' },
      { t: 'say', who: N.kimh, text: '그러고 보니 3학년 졸업식 때 눈물을 제일 많이 흘리시는 분이 그분이었다. 이상한 생각이지만 학생이 떠나는 걸 제일 힘들어하시는 것 같더라.' },
      { t: 'flag', k: 'lc_kimh' }
    ] }, fixKimH()
  ] }
] };

// ---------- 1학년부장실 (이솔향: 사랑) ----------
SCENES.p_head1 = { steps: [
  { t: 'bg', bg: 'office', place: '4층 · 1학년부장실', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'isol'] },
  { t: 'say', text: '1학년부장실. ' + N.isol + ' 부장 선생님이 명찰과 학생증 상자를 정리하고 있다.' },
  { t: 'say', who: N.isol, text: '1학년은 학교가 처음이라 모든 게 낯설지. 선생님들의 사랑을 받으려면 학교를 떠나면 안 된다는 생각이 들었어. 그래도 아이들이 하루를 편안하게 마무리해야 하는데…' },
  { t: 'say', who: N.isol, text: '다만 나는 종례가 사라진 이유까지는 몰라. 2학년 임장구 부장님이 교직원 단체방에 "신경 쓰지 마세요, 제가 알아볼게요"라고 하셨더라.' },
  { t: 'flag', k: 'lc_isol' },
  { t: 'menu', title: '1학년부장실 · ' + N.isol, exit: '장소 선택으로', options: [
    { id: 'i_help', label: '1학년 아이들을 보살펴 달라고 부탁하기', once: true, steps: [{ t: 'say', who: N.isol, text: '걱정 마라. 이 층은 내가 지킨다. 대신 방송실 쪽 소식 들으면 꼭 알려 줘.' }, { t: 'reroll', n: 1 }] }, fixIsol()
  ] }
] };

// ---------- 도서관 (김은조: 기록이 곧 진실) ----------
SCENES.p_lib = { steps: [
  { t: 'bg', bg: 'lib', place: '2층 · 다랭이마루(도서관)', props: [{ k: 'shelf', x: 5 }, { k: 'shelf', r: 5 }, { k: 'light' }], cast: ['me', 'lib'] },
  { t: 'say', text: '도서관 문을 열자 책 냄새가 코끝을 간지럽혔다. 사서 ' + N.lib + ' 선생님이 조용히 책을 읽고 있다.' },
  { t: 'say', who: N.lib, text: '…쉿. 방송 질문의 답은 나도 정했어요. "기록으로 남겨야 한다". 종례가 있었는지 없었는지는 일지에 적히니까요.' },
  { t: 'say', who: N.lib, text: '부탁 하나 할게요. 맨 위 칸의 "종례 일지"를 꺼내 줘요. 키가 닿질 않아요.' },
  { t: 'check', id: 'lib_book', goal: '맨 위 칸의 종례 일지를 꺼낸다', stat: 'dex', dc: 15,
    options: [
      { label: '의자를 밟고 조심조심 손을 뻗기', bonus: 2 },
      { label: '김은조 선생님이 의자를 잡아 주는 사이 꺼내기', mode: 'adv', dcMod: 1 },
      { label: '책장의 책 순서를 보고 위치 추리해서 한 번에 꺼내기', stat: 'wit', bonus: 1 },
      { label: '책장을 힘으로 흔들어 떨어뜨리기', stat: 'str', statMult: 2, failHp: 3 }
    ],
    ok: [
      { t: 'say', text: '종례 일지가 손에 쥐어졌다! 일지 끝에는 열쇠가 끼워져 있다.' },
      { t: 'give', item: '종례 일지' }, { t: 'give', item: '방송실 열쇠' }, { t: 'flag', k: 'got_broadkey' }
    ],
    ng: [
      { t: 'say', text: '책이 우수수 떨어졌다. 선생님이 말없이 한숨을 쉬더니 직접 일지를 건네주셨다.' },
      { t: 'hp', n: -2 }, { t: 'give', item: '종례 일지' }, { t: 'give', item: '방송실 열쇠' }, { t: 'flag', k: 'got_broadkey' }
    ] },
  { t: 'say', who: N.lib, text: '일지를 펼쳐 봐요. 방송 장치 관리자 인증은 박교장 결재네요. 그런데 맨 가장자리에 연필 글씨가 있어요. "아이들 웃는 소리를 더 듣고 싶다". 누가 쓴 걸까요.' },
  { t: 'flag', k: 'lc_lib' }, { t: 'flag', k: 'lib_clue' },
  { t: 'menu', title: '도서관 · ' + N.lib + ' 선생님', exit: '장소 선택으로', options: [
    { id: 'l_value', label: '"기록이 왜 중요한가요?" 묻기', once: true, steps: [
      { t: 'say', who: N.lib, text: '기억은 사람마다 달라요. 하지만 기록은 한 줄로 남죠. 오늘 일도 누군가 기록해 둬야 훗날 억울한 사람이 안 생겨요.' }
    ] }
  ] }
] };

// ---------- 과학실 (안멍순: 신념 = 우정) ----------
SCENES.p_sci = { steps: [
  { t: 'bg', bg: 'office', place: '4층 · 과학실험실1', props: [{ k: 'light' }], cast: ['me', 'sci'] },
  { t: 'say', text: '실험실에서는 비커가 부글부글 끓고 있다. ' + N.sci + ' 선생님이 안경을 올리며 실험 노트를 쓰고 있다.' },
  { t: 'say', who: N.sci, text: '친구는 늘 함께 있어야 한다고 생각해. 하교하면 흩어져 버리잖아. 우정을 지키려면 종례 뒤에도 학교에 남아 있어야 해.' },
  { t: 'say', who: N.sci, text: '학생, 마침 잘 왔다. 이 시약 반응 실험을 도와줘. 결과가 나오면 방송 신호에 대한 단서를 줄게.' },
  { t: 'check', id: 'sci_exp', goal: '시약 반응 실험을 정확하게 완성한다', stat: 'wit', dc: 12,
    options: [
      { label: '안멍순 선생님이 알려 준 순서대로 차분히 섞기', bonus: 2 },
      { label: '두 번 반복 실험해서 평균을 내기', mode: 'adv', dcMod: 1 },
      { label: '손으로 직접 온도를 느껴 보며 조절하기', stat: 'dex', bonus: 1 },
      { label: '시간이 없으니 한 번에 몰아서 섞기', sides: 12, statMult: 2, failHp: 2 }
    ],
    ok: [
      { t: 'say', text: '용액이 보라색으로 변했다! 선생님이 노트에 결과를 적고 기록지를 건네주었다.' },
      { t: 'give', item: '방송 신호 분석지' }, { t: 'flag', k: 'lc_sci' },
      { t: 'say', who: N.sci, text: '방송 신호는 외부에서 온 게 아니라 학교 내부 단말기에서 직접 입력한 거야. 입력 속도가 사람 손이라고 보기엔 너무 빠르더라. 숙련된 사람이야.' },
      { t: 'say', who: N.sci, text: '신호 사이에 종례 음악의 일부가 섞여 있어. 음악실의 권헉주 선생님이라면 빠진 멜로디를 알아낼 수 있을 거야.' }
    ],
    ng: [
      { t: 'say', text: '용액이 부글 넘쳤다. 선생님이 서둘러 환기 장치를 켰다.' },
      { t: 'hp', n: -2 },
      { t: 'say', who: N.sci, text: '실험은 실패했지만 분석지에 적힌 신호 출처는 확인할 수 있어. 방송실 신호에 종례 음악이 섞였으니 음악실의 권헉주 선생님께 물어보렴.' },
      { t: 'flag', k: 'lc_sci' }
    ] },
  { t: 'menu', title: '과학실 · ' + N.sci, exit: '장소 선택으로', options: [
    { id: 'sc_value', label: '"친구들과 떨어지면 우정이 깨질까요?" 묻기', once: true, steps: [
      { t: 'say', who: N.sci, text: '친구를 아끼는 마음은 소중해. 하지만 억지로 곁에 붙들어 두는 게 우정을 지키는 방법은 아니겠지. 각자 집에 돌아가도 우린 친구니까.' },
      { t: 'flag', k: 'lc_sci2' }
    ] }, fixSci()
  ] }
] };

// ---------- 음악실 (권헉주: 리듬이 마음을 연다) ----------
SCENES.p_music = { steps: [
  { t: 'bg', bg: 'dark', place: '4층 · 음악실', props: [{ k: 'light' }], cast: ['me', 'art'] },
  { t: 'say', text: '방음문 너머에서 부드러운 피아노 소리가 흘러나온다. ' + N.art + ' 선생님이 건반 앞에 앉아 있다.' },
  { t: 'say', who: N.art, text: '방송 질문에 나는 음악으로 답했어. 종례 음악이 울려야 수업이 끝났다는 걸 모두 알지. 그런데 음악이 사라져서 선생님도 학생들도 아직 하교하지 못하고 기다리고 있어.' },
  { t: 'say', who: N.art, text: '빠진 음 때문에 하교 음악을 완성할 수가 없어. 학생, 이 악보에서 빠진 음을 찾아 줄래?' },
  { t: 'check', id: 'music_score', goal: '종소리 악보에서 빠진 음을 찾는다', stat: 'wit', dc: 11,
    options: [
      { label: '반복되는 박자 규칙으로 빠진 음 추리하기', bonus: 2 },
      { label: '권헉주 선생님과 함께 피아노로 쳐 보며 찾기', stat: 'cha', mode: 'adv' },
      { label: '귀로 들으며 감으로 맞추기', stat: 'dex', bonus: 1 },
      { label: '12면 주사위로 아무 음이나 골라 보기', sides: 12, bonus: 3, failHp: 1 }
    ],
    ok: [
      { t: 'say', text: '빠진 음을 맞췄다! 악보 뒤쪽에 낙서처럼 숫자가 적혀 있다. "0 4 2 8". 방송실 장치의 비밀번호 같다.' },
      { t: 'give', item: '종소리 악보' }, { t: 'flag', k: 'lc_music' }, { t: 'flag', k: 'music_code' }
    ],
    ng: [
      { t: 'say', who: N.art, text: '아깝다. 한 번 더 들으면 알 것 같아.' },
      { t: 'hp', n: -1 }
    ] },
  { t: 'menu', title: '음악실 · ' + N.art, exit: '장소 선택으로', options: [
    { id: 'm_value', label: '"종소리가 왜 그렇게 특별한가요?" 묻기', once: true, steps: [
      { t: 'say', who: N.art, text: '종례 음악은 모두에게 수업이 끝났다고 알려 주는 신호야. 그 신호가 없으니 아이들도 선생님들도 학교를 떠나지 못하고 있어.' },
      { t: 'say', who: N.art, text: '그리고 임장구 선생님이 종소리를 제일 싫어하시더라. 이상하게 종이 울리면 표정이 굳으셔.' },
      { t: 'flag', k: 'lc_music2' }
    ] }, fixArt()
  ] }
] };

// ---------- 식당 (이헌겅: 밥 먹은 아이만 보낸다) ----------
SCENES.p_cafe = { steps: [
  { t: 'bg', bg: 'office', place: '1층 · 학생식당', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me', 'cook'] },
  { t: 'say', text: '식당 안은 따뜻한 음식 냄새로 가득하다. ' + N.cook + ' 선생님이 앞치마를 두른 채 국자를 들고 서 있다.' },
  { t: 'say', who: N.cook, text: '어머, 학생! 밥은 먹었니? 나는 방송 질문에 이렇게 답했어. "밥 먹은 아이만 집에 보낸다."' },
  { t: 'say', who: N.cook, text: '배고픈 채로 하교하다가 쓰러지는 아이를 몇 번이나 봤거든. 그러니 종례든 뭐든, 먹고 나서 얘기하자.' },
  { t: 'menu', title: '학생식당 · ' + N.cook, exit: '장소 선택으로', options: [
    { id: 'cf_eat', label: '따뜻한 밥 먹기', sub: 'HP 크게 회복', once: true, steps: [{ t: 'say', who: N.cook, text: '많이 먹어. 힘내야지!' }, { t: 'hp', n: 8 }] },
    { id: 'cf_help', label: '식당 일을 도와 드리고 이야기 듣기', once: true, steps: [
  { t: 'check', id: 'cafe_help', goal: '배식 줄을 도와 드린다', stat: 'str', dc: 10,
        options: [
          { label: '무거운 국통을 함께 들어 옮기기', bonus: 2 },
          { label: '줄을 선 학생들을 차례대로 안내하기', stat: 'cha', bonus: 1 },
          { label: '재빠르게 배식하며 속도 맞추기', stat: 'dex', mode: 'adv' },
          { label: '혼자 한 번에 번쩍 들기', sides: 12, statMult: 2, failHp: 2 }
        ],
        ok: [
          { t: 'say', who: N.cook, text: '고마워! 덕분에 편했다. 하나 얘기해 줄게. 방송이 나오기 전날, 2학년 부장님이 와서 "내일 6교시 끝나고 아이들 간식 좀 넉넉히 준비해 달라"고 부탁하셨어.' },
          { t: 'flag', k: 'lc_cook' }, { t: 'give', item: '간식 주문서' }
        ],
        ng: [{ t: 'say', text: '국이 살짝 쏟아졌다. 괜찮다고 웃어 주셨다.' }, { t: 'hp', n: -1 }]
      }
    ] }, fixCook()
  ] }
] };

// ---------- 2학년부 (임장구 책상) : 단서를 충분히 모았을 때만 열려요 ----------
SCENES.p_limroom = { steps: [
  { t: 'bg', bg: 'office', place: '3층 · 2학년부', props: [{ k: 'light' }, { k: 'desk' }], cast: ['me'] },
  { t: 'say', text: '2학년부. 조용한 사무실에 임장구 선생님의 책상이 보인다. 책상 위에는 졸업 사진, 학생들 편지, 작은 종이 인형이 가득하다.' },
  { t: 'say', who: '나', text: '(…편지가 이렇게 많다니. 모두 학생들이 쓴 거야.)' },
  { t: 'say', text: '서랍 하나가 살짝 열려 있다. 안에는 낡은 수첩이 있다.' },
  { t: 'menu', title: '2학년부 · 임장구 선생님의 책상', exit: '장소 선택으로', options: [
    { id: 'lr_letters', label: '학생들 편지 읽어 보기', once: true, steps: [
      { t: 'say', text: '"선생님이 종례 끝나도 교문에서 인사해 주셔서 좋았어요." "선생님, 졸업하지 말고 계속 있으면 안 돼요?" 같은 문장이 가득하다.' },
      { t: 'say', who: '나', text: '(선생님은 이렇게 아이들 마음을 받으며 사셨구나.)' },
      { t: 'flag', k: 'lc_letters' }
    ] },
    { id: 'lr_note', label: '서랍 속 수첩 펼쳐 보기', once: true, steps: [
      { t: 'say', text: '수첩에는 오래된 메모가 적혀 있다. "12월 졸업식. 복도가 비는 날. 이번에는 보내지 않고 싶다." 그리고 며칠 전 날짜의 메모. "방송 장치 점검. 중단 코드 위치 확인."' },
      { t: 'say', who: '나', text: '(…이건 뭐지. 방송 장치 점검이라는 게 단순한 점검이었을까?)' },
      { t: 'flag', k: 'lc_notebook' }
    ] }
  ] }
] };

