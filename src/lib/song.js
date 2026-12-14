/* Small Web Audio "Happy Birthday" melody — no audio file needed. */
const N = {
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

const MELODY = [
  ["G4", 0.7],
  ["G4", 0.3],
  ["A4", 1],
  ["G4", 1],
  ["C5", 1],
  ["B4", 2],
  ["G4", 0.7],
  ["G4", 0.3],
  ["A4", 1],
  ["G4", 1],
  ["D5", 1],
  ["C5", 2],
  ["G4", 0.7],
  ["G4", 0.3],
  ["G5", 1],
  ["E5", 1],
  ["C5", 1],
  ["B4", 1],
  ["A4", 2],
  ["F5", 0.7],
  ["F5", 0.3],
  ["E5", 1],
  ["C5", 1],
  ["D5", 1],
  ["C5", 2.5],
];

let audioCtx = null;
let playing = null;
let timer = null;

export function isPlaying() {
  return Boolean(playing);
}

export function stopSong() {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
  playing = null;
}

export function playSong(onEnd) {
  stopSong();
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  audioCtx = new Ctx();
  const beat = 0.42;
  let t = audioCtx.currentTime + 0.06;
  const master = audioCtx.createGain();
  master.gain.value = 0.22;
  master.connect(audioCtx.destination);

  for (const [note, beats] of MELODY) {
    const dur = beats * beat;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.value = N[note];
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.8, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.92);
    osc.connect(gain);
    gain.connect(master);
    osc.start(t);
    osc.stop(t + dur);
    t += dur;
  }

  playing = true;
  timer = setTimeout(() => {
    stopSong();
    onEnd?.();
  }, (t - audioCtx.currentTime) * 1000 + 250);

  return playing;
}
