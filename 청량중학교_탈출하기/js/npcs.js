// 등장인물 (이름은 전부 실제 선생님 본명이 아니라 비슷하게 바꾼 가명이에요. 여기서만 고치면 게임 전체에 반영돼요)
// 주의: 이 파일은 story.js 보다 먼저 불러와요 (story.js 가 N 을 바로 쓰기 때문이에요)
var ACTORS = {};
var N = {
  choi: '최구탑',      // 수학 (진도에 책임을 느끼는 선생님)
  lim: '임장구',       // 2학년 부장 · 최종 흑막
  kimh: '김호민',      // 3학년 부장
  isol: '이솔향',      // 1학년 부장 (신념: 사랑)
  nurse: '신인산',     // 보건
  lib: '김은조',       // 사서
  couns: '김준섭',     // 상담
  sci: '안멍순',       // 과학 (신념: 우정)
  cook: '이헌겅',      // 급식
  gym: '김장호',       // 체육
  guard: '김동녕',     // 지킴이 (현관 담당)
  safety: '이양준',    // 생활안전부 (신념: 안전)
  vice: '서교감',      // 교감 (신념: 책임) ※ 이름은 임시예요. 바꾸고 싶으면 여기서 고치세요
  staff: '김지헌',     // 교무기획부
  principal: '박교장', // 교장 (신념: 혁신)
  art: '권헉주',       // 음악
  social: '오민숙',    // 사회 (신념: 진도)
  sw: '박주희',        // 방송실 (신념: 소통)
  stu1: '하은',        // 1학년 학생
  stu2: '도윤',        // 2학년 학생
  stu3: '지안'         // 3학년 학생(학생회장)
};

ACTORS.choi = { name: N.choi, color: '#6b6b7a', hair: '#333', big: true };
ACTORS.lim = { name: N.lim, color: '#2c3e50', hair: '#222', big: true };
ACTORS.kimh = { name: N.kimh, color: '#5a7a6a', hair: '#222', big: true };
ACTORS.isol = { name: N.isol, color: '#7a6aa0', hair: '#2a1a10', big: true };
ACTORS.nurse = { name: N.nurse, color: '#f0f4f8', hair: '#3a2418' };
ACTORS.lib = { name: N.lib, color: '#7a8f5a', hair: '#5a4a3a' };
ACTORS.couns = { name: N.couns, color: '#a88f6a', hair: '#2a1a10' };
ACTORS.sci = { name: N.sci, color: '#e8e8f0', hair: '#1a1a1a' };
ACTORS.cook = { name: N.cook, color: '#fff', hair: '#2a1a10' };
ACTORS.gym = { name: N.gym, color: '#c0392b', hair: '#111', big: true };
ACTORS.guard = { name: N.guard, color: '#334', hair: '#555' };
ACTORS.safety = { name: N.safety, color: '#2f4f4f', hair: '#222', big: true };
ACTORS.vice = { name: N.vice, color: '#46506a', hair: '#777' };
ACTORS.staff = { name: N.staff, color: '#8a8a9a', hair: '#222' };
ACTORS.principal = { name: N.principal, color: '#2c2c3c', hair: '#aaa', big: true };
ACTORS.art = { name: N.art, color: '#c06090', hair: '#3a2418' };
ACTORS.social = { name: N.social, color: '#b07850', hair: '#222' };
ACTORS.sw = { name: N.sw, color: '#4a6a8a', hair: '#1a1a1a' };
ACTORS.stu1 = { name: N.stu1, color: '#f0a0b0', hair: '#3a2418', small: true };
ACTORS.stu2 = { name: N.stu2, color: '#80b0d0', hair: '#1a1a1a' };
ACTORS.stu3 = { name: N.stu3, color: '#a0c080', hair: '#222' };
ACTORS.friendA = { name: '민준', color: '#e0a020', hair: '#2a1a10' };
ACTORS.friendB = { name: '서연', color: '#c060a0', hair: '#4a2a1a' };
ACTORS.friendC = { name: '지호', color: '#4aa070', hair: '#111' };

