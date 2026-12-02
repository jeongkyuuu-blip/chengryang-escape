// 오리지널 추리·대결풍 배경음악. 게임 시작 버튼을 누른 뒤 Web Audio로 재생해요.
var BGM = { ctx: null, master: null, timer: null, step: 0, nextTime: 0, enabled: true };
var BGM_KEY = 'cheongnyang_escape_bgm_v1';
var BGM_BPM = 112;
var BGM_STEP = 60 / BGM_BPM / 4;
var BGM_ROOTS = [50, 46, 43, 45]; // Dm · Bb · Gm · A
var BGM_CHORDS = [[0, 3, 7], [0, 4, 7], [0, 3, 7], [0, 4, 7]];
var BGM_MELODY = [
  [74, null, null, 77, 81, null, null, 79, 77, null, 75, null, 74, null, null, 73],
  [74, null, null, 77, 82, null, null, null, 81, null, 77, null, 74, null, 72, null],
  [67, null, null, 70, 74, null, 72, null, 70, null, null, 69, 67, null, null, null],
  [69, null, null, 73, 76, null, 79, null, 81, null, null, 79, 76, null, null, 73]
];

function bgmMidi(n) { return 440 * Math.pow(2, (n - 69) / 12); }
function bgmGain(g, time, peak, length) {
  g.gain.setValueAtTime(0.0001, time);
  g.gain.exponentialRampToValueAtTime(peak, time + 0.018);
  g.gain.exponentialRampToValueAtTime(0.0001, time + length);
}
function bgmTone(note, time, length, peak, type, detune) {
  var ctx = BGM.ctx, osc = ctx.createOscillator(), env = ctx.createGain();
  osc.type = type || 'triangle'; osc.frequency.setValueAtTime(bgmMidi(note), time);
  if (detune) osc.detune.setValueAtTime(detune, time);
  bgmGain(env, time, peak, length);
  osc.connect(env); env.connect(BGM.master); osc.start(time); osc.stop(time + length + 0.03);
}
function bgmChord(root, chord, time) {
  chord.forEach(function (i, index) { bgmTone(root + i + 12, time, 0.32, index === 0 ? 0.03 : 0.02, 'triangle'); });
}
function bgmKick(time) {
  var osc = BGM.ctx.createOscillator(), env = BGM.ctx.createGain();
  osc.type = 'sine'; osc.frequency.setValueAtTime(105, time); osc.frequency.exponentialRampToValueAtTime(43, time + 0.13);
  bgmGain(env, time, 0.15, 0.16); osc.connect(env); env.connect(BGM.master); osc.start(time); osc.stop(time + 0.18);
}
function bgmSnare(time) {
  var osc = BGM.ctx.createOscillator(), env = BGM.ctx.createGain();
  osc.type = 'triangle'; osc.frequency.setValueAtTime(185, time); osc.frequency.exponentialRampToValueAtTime(90, time + 0.09);
  bgmGain(env, time, 0.045, 0.12); osc.connect(env); env.connect(BGM.master); osc.start(time); osc.stop(time + 0.14);
}
function bgmScheduleStep() {
  var step = BGM.step, bar = Math.floor(step / 16), beatStep = step % 16, root = BGM_ROOTS[bar];
  var t = BGM.nextTime, note = BGM_MELODY[bar][beatStep];
  if (beatStep === 0 || beatStep === 8) bgmChord(root, BGM_CHORDS[bar], t);
  if (beatStep % 4 === 0) bgmTone(root - 12, t, 0.23, 0.09, 'triangle');
  if (beatStep === 0 || beatStep === 8) bgmKick(t);
  if (beatStep === 4 || beatStep === 12) bgmSnare(t);
  if (note !== null) {
    bgmTone(note, t, beatStep % 4 === 0 ? 0.23 : 0.16, 0.12, 'triangle');
    bgmTone(note, t, 0.12, 0.018, 'square', -7);
  }
  BGM.step = (step + 1) % 64;
  BGM.nextTime += BGM_STEP;
}
function bgmTick() {
  if (!BGM.ctx || !BGM.enabled) return;
  while (BGM.nextTime < BGM.ctx.currentTime + 0.16) bgmScheduleStep();
}
function updateBgmButton() {
  var b = document.getElementById('btn-bgm');
  if (!b) return;
  b.textContent = BGM.enabled ? '♪ 음악 끄기' : '♪ 음악 켜기';
  b.setAttribute('aria-pressed', BGM.enabled ? 'true' : 'false');
}
function startBgm() {
  if (!BGM.enabled) return;
  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) { toast('이 브라우저에서는 배경음악을 재생할 수 없어요.'); return; }
  if (!BGM.ctx) {
    BGM.ctx = new AudioCtx(); BGM.master = BGM.ctx.createGain();
    BGM.master.gain.value = 0.0001; BGM.master.connect(BGM.ctx.destination);
    BGM.step = 0; BGM.nextTime = BGM.ctx.currentTime + 0.08;
  }
  BGM.ctx.resume();
  BGM.master.gain.cancelScheduledValues(BGM.ctx.currentTime);
  BGM.master.gain.setTargetAtTime(0.65, BGM.ctx.currentTime, 0.18);
  if (!BGM.timer) {
    BGM.nextTime = BGM.ctx.currentTime + 0.08;
    BGM.timer = setInterval(bgmTick, 45);
  }
  updateBgmButton();
}
function stopBgm() {
  if (BGM.timer) { clearInterval(BGM.timer); BGM.timer = null; }
  if (BGM.ctx && BGM.master) {
    BGM.master.gain.cancelScheduledValues(BGM.ctx.currentTime);
    BGM.master.gain.setTargetAtTime(0.0001, BGM.ctx.currentTime, 0.08);
  }
}
function toggleBgm() {
  BGM.enabled = !BGM.enabled;
  try { localStorage.setItem(BGM_KEY, BGM.enabled ? '1' : '0'); } catch (e) {}
  if (BGM.enabled) startBgm(); else stopBgm();
  updateBgmButton();
}
window.addEventListener('load', function () {
  try { BGM.enabled = localStorage.getItem(BGM_KEY) !== '0'; } catch (e) {}
  updateBgmButton();
  var b = document.getElementById('btn-bgm'); if (b) b.onclick = toggleBgm;
});

