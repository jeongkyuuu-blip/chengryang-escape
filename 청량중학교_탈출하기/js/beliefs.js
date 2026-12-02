// 신념 바로잡기 미션 (1/2)
// 선생님마다 '자기 신념'이 왜곡돼 학생을 집에 못 가게 해요. 주인공은 미션과 사건을 겪으며 그 신념을 바로잡아요.
// 바로잡으면 fixed_이름 플래그가 켜지고, 그 선생님은 하교에 동의해요. 모은 동의는 임장구 최종 설득에 도움을 줘요.
// 각 미션은 해당 장소의 메뉴 항목(id: 'fix_...')으로 들어가요. 메뉴에서 "신념을 바로잡는다" 선택지를 눌러요.
// 신념 바로잡기에는 '왜곡된 이유'를 알려 주는 미니 사건(이야기)과 확률 판정이 함께 나와요.

// 보건실: 신인산(건강) — 사건: 학생이 아프다고 하자 선생님이 진짜로 쉬게 해 줄 수 있는지 시험
function fixNurse() {
  return { id: 'fix_nurse', label: '💡 신인산 선생님의 "건강" 신념을 바로잡기', sub: '미션 · 건강의 진짜 뜻을 깨닫게 한다', hideIf: 'fixed_nurse', steps: [
    { t: 'say', who: '나', text: '선생님, 한 가지 보여 드릴 게 있어요. 같이 운동장 쪽 창가로 가 보실래요?' },
    { t: 'say', text: '창밖으로 운동장이 보인다. 교실 안에 갇힌 학생들이 창문에 붙어 바깥을 바라보고 있다. 얼굴이 창백하다.' },
    { t: 'say', who: N.nurse, text: '어머… 얼굴이 저렇게 안 좋았어? 학교에만 오래 있으면 답답할 텐데. 내가 건강을 지킨다면서 오히려 건강을 해쳤구나.' },
    { t: 'check', id: 'fix_nurse', goal: N.nurse + ' 선생님께 "건강은 쉬는 것도 포함"이라는 걸 깨닫게 한다', stat: 'cha', dc: 12,
      options: [
        { label: '"건강은 몸만이 아니라 마음도 쉬어야 지켜져요" 차분히 말하기', bonus: 2 },
        { label: '운동장 사진과 창백한 아이들 얼굴을 직접 보게 하기', stat: 'wit', bonus: 1 },
        { label: '"집에 가서 푹 자야 낫는다고 늘 말씀하셨잖아요" 선생님의 말씀을 인용하기', mode: 'adv', dcMod: 1 },
        { label: '선생님 손을 잡고 창가까지 끌고 가기', stat: 'str', bonus: 1, failHp: 1 }
      ],
      ok: [
        { t: 'say', who: N.nurse, text: '맞아… 내가 보건 교사가 된 이유가 아이들이 건강하게 집으로 돌아가는 걸 보는 거였는데. 왜 이렇게 됐을까.' },
        { t: 'say', who: N.nurse, text: '고마워. 이제 아이들을 학교에 붙잡지 않을게. 아픈 아이는 쉬게 하고, 괜찮은 아이는 집에 보내는 게 내 일이야.' },
        { t: 'flag', k: 'fixed_nurse' }, { t: 'give', item: '신인산 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.nurse, text: '음… 아직 마음이 정리가 안 돼. 조금 더 생각할 시간을 줘.' }, { t: 'hp', n: -1 }]
    }
  ] };
}

// 생활안전부: 이양준(안전) — 사건: 학교 안에서도 사고가 난다는 걸 CCTV 기록으로 보여 주기
function fixSafety() {
  return { id: 'fix_safety', label: '💡 이양준 선생님의 "안전" 신념을 바로잡기', sub: '미션 · 안전의 진짜 뜻을 깨닫게 한다', hideIf: 'fixed_safety', steps: [
    { t: 'say', who: '나', text: '선생님, 이 CCTV 기록을 같이 봐 주세요. 학교 안에서도 오늘 하루 사고가 몇 건 있었는지요.' },
    { t: 'say', text: '화면에는 복도에서 미끄러지는 학생, 계단에서 부딪치는 학생, 교실 안에서 쓰러지는 학생들이 찍혀 있다. 갇힌 학생들은 서로 밀치기까지 했다.' },
    { t: 'say', who: N.safety, text: '…학교 안에서 이렇게 많은 사고가? 내가 안전하다고 믿었던 건 그저 내가 보는 범위 안이어서였구나.' },
    { t: 'check', id: 'fix_safety', goal: N.safety + ' 선생님께 "안전은 가둬서 지키는 게 아니다"라는 걸 깨닫게 한다', stat: 'wit', dc: 14,
      options: [
        { label: '사고 기록을 시간대별로 정리해서 보여 드리기', bonus: 2, dcMod: 1 },
        { label: '"선생님이 지켜 주려는 마음은 알아요" 먼저 인정하고 이야기하기', stat: 'cha', bonus: 1 },
        { label: '하교하는 아이들이 안전하게 건너는 사진을 보여 주기', mode: 'adv' },
        { label: '사고 기록을 짚으며 단호하게 설명하기', stat: 'str', statMult: 2, failHp: 1 }
      ],
      ok: [
        { t: 'say', who: N.safety, text: '맞다. 안전은 위험을 없애는 게 아니라, 위험이 있어도 스스로 지킬 수 있게 가르치는 거였어. 나는 두려움에 빠져 있었다.' },
        { t: 'say', who: N.safety, text: '하교 안전 교육을 다시 정리해서 아이들이 안전하게 집에 가도록 돕겠다. 약속하마.' },
        { t: 'flag', k: 'fixed_safety' }, { t: 'give', item: '이양준 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.safety, text: '증거는 인정한다. 하지만 아직 확신이 안 선다. 다시 이야기해 보자.' }, { t: 'hp', n: -1 }]
    }
  ] };
}

// 상담실: 김준섭(행복) — 사건: 집에서 행복하게 보내는 아이의 이야기를 들려주기
function fixCouns() {
  return { id: 'fix_couns', label: '💡 김준섭 선생님의 "행복" 신념을 바로잡기', sub: '미션 · 행복은 장소가 아니라는 걸 깨닫게 한다', hideIf: 'fixed_couns', steps: [
    { t: 'say', who: '나', text: '선생님, 제 친구 이야기를 하나 해도 될까요? 학교에서는 말이 없지만 집에서는 동생이랑 웃고 떠드는 친구예요.' },
    { t: 'say', who: N.couns, text: '…그래요? 나는 학교에서 웃는 모습만 보고 그게 행복이라고 믿었어요.' },
    { t: 'check', id: 'fix_couns', goal: N.couns + ' 선생님께 "행복은 학교에만 있는 게 아니다"라는 걸 깨닫게 한다', stat: 'cha', dc: 12,
      options: [
        { label: '친구의 이야기를 진심을 담아 천천히 들려주기', bonus: 2 },
        { label: '"저도 집에서 가족과 보내는 시간이 제일 행복해요" 솔직하게 말하기', stat: 'cha', bonus: 1, dcMod: 1 },
        { label: '선생님이 상담에서 해 주신 말씀을 그대로 돌려 드리기', stat: 'wit', mode: 'adv' },
        { label: '눈을 맞추며 조용히 기다려 주기', bonus: 1, dcMod: -1 }
      ],
      ok: [
        { t: 'say', who: N.couns, text: '…내가 상담하는 아이들만 보다 보니 집이 힘든 아이들만 마음에 남았어요. 하지만 집에서 행복한 아이들도 훨씬 많은데.' },
        { t: 'say', who: N.couns, text: '학생의 행복은 학교에 붙잡아 두는 게 아니라 각자 가장 편한 곳에서 웃게 하는 거였네요. 고마워요.' },
        { t: 'flag', k: 'fixed_couns' }, { t: 'give', item: '김준섭 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.couns, text: '마음이 아직 흔들려요. 조금 더 이야기해 줄래요?' }, { t: 'hp', n: -1 }]
    }
  ] };
}

// 체육관: 김장호(체력) — 사건: 아이들이 체력 훈련 도중 쓰러지는 장면을 보게 하기
function fixGym() {
  return { id: 'fix_gym', label: '💡 김장호 선생님의 "체력" 신념을 바로잡기', sub: '미션 · 쉼이 체력의 일부라는 걸 깨닫게 한다', hideIf: 'fixed_gym', steps: [
    { t: 'say', text: '체육관 한쪽에서 학생 하나가 훈련 도중 주저앉았다. 얼굴이 새하얗다.' },
    { t: 'say', who: N.gym, text: '계속 훈련하면 공부할 체력이 길러질 거라고 생각했는데… 학생이 쓰러질 정도면 내가 잘못 생각한 건가?' },
    { t: 'check', id: 'fix_gym', goal: N.gym + ' 선생님이 쓰러진 학생을 직접 돌보게 한다', stat: 'str', dc: 14,
      options: [
        { label: '학생에게 물을 주고 쉬게 한 뒤 공부와 체력의 관계를 설명하기', bonus: 2 },
        { label: '훈련과 휴식을 함께 계획해야 오래 공부할 수 있다고 설득하기', stat: 'cha', bonus: 1 },
        { label: '최근 계속된 수업으로 지친 친구들의 상태를 보여 주기', stat: 'wit', mode: 'adv' },
        { label: '선생님과 둘이 학생을 번쩍 들어 올리기', sides: 12, statMult: 2, failHp: 2 }
      ],
      ok: [
        { t: 'say', who: N.gym, text: '…내가 체력을 키우겠다고 아이를 쓰러뜨렸구나. 체력이란 건 쌓기만 하는 게 아니라 쉬어야 올라가는 건데.' },
        { t: 'say', who: N.gym, text: '미안하다. 오늘은 여기까지다. 다들 푹 쉬고, 주말 지나서 월요일에 다시 만나자.' },
        { t: 'flag', k: 'fixed_gym' }, { t: 'give', item: '김장호 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.gym, text: '으음… 아직 이해가 안 돼. 하지만 쓰러진 애를 보니 마음이 무겁구나.' }, { t: 'hp', n: -2 }]
    }
  ] };
}

// 교장실: 박교장(혁신) — 새로운 체제가 학생에게도 좋은지 되짚기
function fixPrincipal() {
  return { id: 'fix_principal', label: '💡 ' + N.principal + ' 선생님의 "혁신" 신념을 바로잡기', sub: '미션 · 학생 목소리도 혁신에 담는다', hideIf: 'fixed_principal', need: 'principal_seen', steps: [
    { t: 'say', who: '나', text: '교장 선생님, 종례 없는 새 체제가 학생들에게 어떤지 직접 물어봤어요. 친구들은 집에 가고 싶어 하고, 지쳐서 쉬고 싶어 해요.' },
    { t: 'say', who: N.principal, text: '새로운 제도라면 좋은 변화라고 생각했는데, 학생들은 어떻게 느끼는지 제대로 듣지 못했구나.' },
    { t: 'check', id: 'fix_principal', goal: N.principal + ' 선생님께 혁신에 학생 목소리도 담아야 함을 전한다', stat: 'cha', dc: 15,
      ev: ['fixed_nurse', 'fixed_safety', 'fixed_couns', 'fixed_gym'], evMax: 4,
      options: [
        { label: '선생님들과 친구들에게 직접 들은 의견을 차분히 전하기', bonus: 2 },
        { label: '새 제도도 학생의 생활을 더 좋게 해야 한다고 말하기', stat: 'cha', bonus: 1 },
        { label: '학생들이 지친 모습과 남긴 의견을 함께 보여 주기', stat: 'wit', mode: 'adv', dcMod: 1 },
      { label: '그동안 받은 동의서를 책상 위에 올려놓기', bonus: 3, dcMod: 1, needCount: { of: ['fixed_nurse', 'fixed_safety', 'fixed_couns', 'fixed_gym', 'fixed_social', 'fixed_sci', 'fixed_art', 'fixed_isol', 'fixed_kimh', 'fixed_cook'], n: 1 }, needHint: '선생님 한 분 이상의 동의 받기' }
      ],
      ok: [
        { t: 'say', who: N.principal, text: '…혁신은 새 제도를 만드는 데서 끝나지 않는구나. 학생들에게 어떤 변화가 필요한지 듣는 게 먼저였어.' },
        { t: 'say', who: N.principal, text: '좋다. 종례 없는 시범 사업은 멈추고 학생들과 다시 의논하겠다.' },
        { t: 'flag', k: 'fixed_principal' }, { t: 'give', item: '박교장 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.principal, text: '네 말에도 일리가 있지만, 아직 확신이 서질 않는다. 조금 더 생각해 보마.' }, { t: 'hp', n: -1 }]
    }
  ] };
}

// 교감실: 서교감(책임) — 사건: 책임을 혼자 지려다 서류에 파묻힌 모습을 일깨우기
function fixVice() {
  return { id: 'fix_vice', label: '💡 ' + N.vice + ' 선생님의 "책임" 신념을 바로잡기', sub: '미션 · 책임은 혼자 지는 게 아니라는 걸 깨닫게 한다', hideIf: 'fixed_vice', steps: [
    { t: 'say', text: '교감 선생님 책상 위에는 결재 서류가 천장에 닿을 만큼 쌓여 있다. 한 장을 넘길 때마다 손이 떨린다.' },
    { t: 'say', who: N.vice, text: '이 서류 하나라도 빠뜨리면 큰일이다… 책임져야 해… 내가 책임져야 해…' },
    { t: 'check', id: 'fix_vice', goal: N.vice + ' 선생님께 "책임은 함께 나누는 것"이라는 걸 깨닫게 한다', stat: 'cha', dc: 13,
      options: [
        { label: '서류 절반을 가져와서 "같이 하면 돼요"라고 하며 나눠 들기', bonus: 2, failHp: 1 },
        { label: '"선생님 혼자 지시는 책임은 선생님을 먼저 다치게 해요" 걱정하는 마음으로 이야기하기', stat: 'cha', bonus: 1 },
        { label: '이미 동의한 선생님들의 서명이 모인 걸 보여 드리기', ev: ['fixed_nurse', 'fixed_safety', 'fixed_couns', 'fixed_gym'], evMax: 4, mode: 'adv', needCount: { of: ['fixed_nurse', 'fixed_safety', 'fixed_couns', 'fixed_gym'], n: 1 }, needHint: '보건·안전·상담·체육 선생님 한 분 이상의 동의 받기' },
        { label: '서류 정리 규칙을 알려 드리며 업무를 줄여 보기', stat: 'wit', bonus: 1 }
      ],
      ok: [
        { t: 'say', who: N.vice, text: '…혼자서 다 지려고 하니 오히려 아이들을 못 보고 있었구나. 책임은 함께 나누는 거였어.' },
        { t: 'say', who: N.vice, text: '좋다. 오늘 하교 책임은 내가 교직원들과 나눠 지겠다. 아이들은 안전하게 보내자.' },
        { t: 'flag', k: 'fixed_vice' }, { t: 'give', item: '서교감 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: N.vice, text: '아직은… 내가 놓으면 안 될 것 같다. 조금 더 이야기해 보자.' }, { t: 'hp', n: -1 }]
    }
  ] };
}

// 교무기획부: 김지헌(절차) — 절차를 지키면서도 학생을 제때 하교시킬 수 있음을 깨닫게 한다
function fixStaff() { return themedFix('staff', N.staff, '절차', '김지헌 선생님, 절차가 학생을 지키기 위한 약속이라면 하교 절차도 확인해 봐야 해요. 정해진 하교 시간과 안전 확인 절차를 함께 살펴봐요.', '하교 절차를 지키는 것이 학생을 붙잡아 두는 일이 아님을 전한다', 'wit', 13, [
  { label: '학교의 하교 규정과 오늘 시간표를 나란히 확인하기', bonus: 2 },
  { label: '교문 안전 담당과 인원 확인 절차가 준비됐다고 알려 드리기', stat: 'cha', bonus: 1 },
  { label: '열쇠 보관 대장과 결재 서류의 번호를 대조해 보기', stat: 'wit', mode: 'adv', dcMod: 1 },
  { label: '학생들이 기다리는 모습을 보여 주며 절차를 지금 진행하자고 부탁하기', stat: 'cha', bonus: 1, failHp: 1 }
], '절차는 학생을 안전하게 보내기 위해 있는 거였지. 하교 확인을 마치고 아이들을 보내자.'); }

// 추가 신념 미션 공통 생성기. 각 인물의 이야기와 판정 뒤에 fixed_ 플래그를 남겨요.
function themedFix(id, who, belief, intro, goal, stat, dc, choices, successText) {
  return { id: 'fix_' + id, label: '💡 ' + who + ' 선생님의 "' + belief + '" 신념 바로잡기', sub: '이야기와 판정으로 하교에 동의받기', hideIf: 'fixed_' + id, steps: [
    { t: 'say', who: '나', text: intro },
    { t: 'check', id: 'belief_' + id, goal: goal, stat: stat, dc: dc, options: choices,
      ok: [
        { t: 'say', who: who, text: successText },
        { t: 'flag', k: 'fixed_' + id }, { t: 'give', item: who + ' 선생님의 동의서' }
      ],
      ng: [{ t: 'say', who: who, text: '네 이야기는 알겠어. 하지만 아직 생각을 정리할 시간이 필요하구나. 다시 이야기하자.' }, { t: 'hp', n: -1 }]
    }
  ] };
}

function fixSci() { return themedFix('sci', N.sci, '우정', '친구들과 계속 함께 있고 싶다는 선생님의 마음은 알 것 같아요. 그런데 친구들은 집에 가고 싶어 해요.', '친구를 붙잡아 두지 않아도 우정은 이어진다고 전한다', 'cha', 13, [
  { label: '각자 집에 가도 친구로 남는다고 진심으로 말하기', bonus: 2 },
  { label: '친구들이 함께한 추억과 서로 기다려 주는 모습을 떠올리기', stat: 'wit', mode: 'adv' },
  { label: '친구들에게 직접 물어본 하교 뒤 계획을 전하기', stat: 'cha', bonus: 1 },
  { label: '친구들에게 집에 가도 우정은 이어진다고 직접 말하기', stat: 'cha', bonus: 1, failHp: 1 }
], '우정은 같은 장소에 붙잡아 두는 게 아니었구나. 서로를 생각하면 집에 돌아가도 친구로 지낼 수 있겠어.'); }

function fixSocial() { return themedFix('social', N.social, '진도', '진도표를 채우는 것보다 아이들이 배운 내용을 이해하고 쉴 수 있어야 한다고 말씀드려요.', '진도보다 이해와 휴식이 중요하다고 전한다', 'wit', 12, [
  { label: '오늘 배운 내용을 친구가 자기 말로 설명하게 해 보기', bonus: 2 },
  { label: '남은 단원은 다음 수업으로 이어도 된다고 설득하기', stat: 'cha', mode: 'adv' },
  { label: '진도표와 실제 수업 기록을 대조해 보여 주기', stat: 'wit', bonus: 1 },
  { label: '교과서를 덮고 다음 수업 계획을 함께 정하기', stat: 'str', bonus: 1, failHp: 1 }
], '진도를 끝까지 나가는 것보다 배운 내용을 이해하는 게 먼저였어. 수업은 다음 시간에 이어가고 아이들을 보내자.'); }

function fixArt() { return themedFix('art', N.art, '리듬', '하교 음악이 없어도 말과 안내 방송으로 수업 종료를 알릴 수 있다고 전하고, 음악이 돌아올 때까지 아이들을 기다리게 할 필요는 없다고 설득해요.', '음악이 없어도 수업 종료를 알리고 아이들을 하교시킬 수 있음을 전한다', 'cha', 12, [
  { label: '악보의 쉼표를 가리키며 쉼도 리듬의 일부라고 말하기', bonus: 2 },
  { label: '종소리 뒤에 친구들이 집에서 하고 싶은 일을 전하기', stat: 'cha', mode: 'adv' },
  { label: '종소리 멜로디를 함께 연주하며 마침의 의미를 찾기', stat: 'wit', bonus: 1 },
  { label: '건반을 천천히 눌러 마침음을 찾아보기', stat: 'dex', bonus: 1, failHp: 1 }
], '맞아. 음악이 없어도 내가 직접 수업이 끝났다고 알려 주면 되겠구나. 아이들에게 하교 안내를 할게.'); }

function fixIsol() { return themedFix('isol', N.isol, '사랑', '학생을 사랑하는 마음은 학교에 붙잡아 두는 게 아니라, 안전하게 집에 돌아가도록 배웅하는 것이라고 이야기해요.', '사랑은 학생을 보내고 배웅하는 것임을 전한다', 'cha', 13, [
  { label: '아이들이 가족과 집에서 보내고 싶은 시간을 전하기', bonus: 2 },
  { label: '사랑하는 마음으로 아이들의 선택을 존중한다고 말하기', stat: 'cha', mode: 'adv' },
  { label: '입학식 때 손을 잡아 주었던 기억을 함께 떠올리기', stat: 'wit', bonus: 1 },
  { label: '학생들을 교문까지 안전하게 안내할 준비를 돕기', stat: 'dex', bonus: 1, failHp: 1 }
], '사랑한다면 곁에만 두는 게 아니라 잘 돌아가도록 배웅해야 하는구나. 1학년 아이들을 보내 주마.'); }

function fixKimH() { return themedFix('kimh', N.kimh, '졸업', '졸업까지 지켜보려는 마음은 알지만, 학생은 졸업 전에도 매일 집에 돌아가 쉬어야 한다고 말해요.', '졸업을 기다리는 것과 매일 하교하는 일이 함께 가능함을 전한다', 'cha', 13, [
  { label: '졸업은 학교에 갇혀 있는 것이 아니라 성장해 나가는 과정이라고 말하기', bonus: 2 },
  { label: '졸업 서류와 학생들의 귀가 계획을 함께 살펴보기', stat: 'wit', mode: 'adv' },
  { label: '졸업을 앞둔 학생들의 직접 쓴 말을 전하기', stat: 'cha', bonus: 1 },
  { label: '졸업할 때까지 교실 문을 잠가 두자고 고집하기', stat: 'str', failHp: 2 }
], '졸업을 지켜보는 일은 아이들을 붙들어 두는 게 아니었구나. 오늘도 집에 보내고 졸업할 때 다시 축하하자.'); }

function fixCook() { return themedFix('cook', N.cook, '식사', '밥을 챙기는 마음에 감사하지만, 이미 먹은 학생은 집에 가서 쉬어도 괜찮다고 말해요.', '식사를 챙긴 뒤에는 학생을 보내도 됨을 전한다', 'cha', 12, [
  { label: '배식이 끝난 학생들은 충분히 먹었다고 알려 드리기', bonus: 2 },
  { label: '집에서 가족과 저녁을 먹을 학생들의 이야기를 전하기', stat: 'cha', mode: 'adv' },
  { label: '급식표와 남은 배식량을 정리해 보여 드리기', stat: 'wit', bonus: 1 },
  { label: '배식이 끝난 학생부터 차례로 안내하기', stat: 'str', bonus: 1, failHp: 1 }
], '밥을 챙기는 것과 집에 보내는 일은 이어져 있지. 든든히 먹었으니 이제 아이들을 보내자.'); }


