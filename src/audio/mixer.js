import { AUDIO } from './bank.js';
import { game } from '../core/state.js';
import { $ } from '../ui/dom.js';
import { panels } from '../ui/state.js';

// Keep long scores compressed. Short cues and the crossfaded river loop use Web Audio.
const music = new Audio(),
  scores = ['', 'ford', 'siege', 'beacons'];
music.loop = true;
let riverLevel,
  ac,
  master,
  scoreGain,
  scoreName = '',
  muted = false,
  epoch = 0,
  variant = 0,
  riverOn = false;
const samples = new Map(),
  voices = new Set(),
  played = new Map();

function unlockAudio() {
  if (!ac) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    try {
      ac = new Ctx();
      master = ac.createGain();
      const guard = ac.createDynamicsCompressor();
      guard.threshold.value = -6;
      guard.knee.value = 4;
      guard.ratio.value = 12;
      guard.attack.value = 0.003;
      guard.release.value = 0.15;
      master.connect(guard).connect(ac.destination);
      scoreGain = ac.createGain();
      scoreGain.gain.value = 0;
      ac.createMediaElementSource(music).connect(scoreGain).connect(master);
    } catch (e) {
      ac = null;
      return false;
    }
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
  return true;
}

function decodeCue(name) {
  if (!samples.has(name)) {
    const data = Uint8Array.from(atob(AUDIO[name]), (ch) => ch.charCodeAt(0));
    samples.set(
      name,
      ac.decodeAudioData(data.buffer).catch(() => null),
    );
  }
  return samples.get(name);
}

function stopCues() {
  epoch++;
  riverOn = false;
  played.clear();
  for (const source of voices) source.stop();
  voices.clear();
}

function quietBattle() {
  music.pause();
  if (ac) {
    scoreGain.gain.cancelScheduledValues(ac.currentTime);
    scoreGain.gain.value = 0;
  }
  stopCues();
}

function resetAudio() {
  quietBattle();
  if (scoreName) music.currentTime = 0;
}

function startMusic() {
  if (
    muted ||
    game.mode !== 'play' ||
    panels.dialog ||
    panels.menuOpen ||
    document.hidden ||
    !unlockAudio()
  )
    return;
  const track = scores[game.level] ?? scores[game.level % 2 ? 3 : 2];
  if (scoreName !== track) {
    scoreName = track;
    music.src = 'data:audio/mpeg;base64,' + AUDIO[track];
  }
  if (music.paused) {
    const now = ac.currentTime;
    scoreGain.gain.cancelScheduledValues(now);
    scoreGain.gain.setValueAtTime(0, now);
    scoreGain.gain.linearRampToValueAtTime(0.265, now + 0.48);
    music.play().catch(() => {});
  }
  if (!riverOn) {
    riverOn = true;
    cue('river', 0.06, 0, 1, true);
  }
}

function cue(name, volume, delay = 0, rate = 1, loop = false) {
  const token = epoch,
    at = ac.currentTime + delay;
  decodeCue(name).then((buffer) => {
    if (!buffer || muted || token !== epoch || document.hidden || (!loop && ac.currentTime - at > 0.5))
      return;
    const src = ac.createBufferSource(),
      out = ac.createGain();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    src.loop = loop;
    out.gain.value = volume;
    if (loop && name === 'river') riverLevel = out.gain;
    src.connect(out).connect(master);
    voices.add(src);
    src.onended = () => {
      voices.delete(src);
      src.disconnect();
      out.disconnect();
    };
    src.start(Math.max(ac.currentTime, at));
  });
}

function duckScore() {
  const now = ac.currentTime,
    g = scoreGain.gain;
  g.cancelScheduledValues(now);
  g.setTargetAtTime(0.115, now, 0.04);
  g.setTargetAtTime(0.265, now + 0.65, 0.26);
}

// A two-note call with separate brass harmonics. Track every voice for mute/reset.
function horn(blue) {
  duckScore();
  const notes=blue?[[196,0,.32],[293.66,.36,.95]]:[[146.83,0,.52],[110,.54,1.42]];
  for(const [hz,offset,duration] of notes)for(const [k,volume] of [[1,.14],[2,.105],[3,.067],[4,.038],[5,.021],[7,.01]]){
    const osc=ac.createOscillator(),amp=ac.createGain(),at=ac.currentTime+offset;
    osc.frequency.setValueAtTime(hz*k*.968,at);
    osc.frequency.exponentialRampToValueAtTime(hz*k,at+.082);
    amp.gain.setValueAtTime(.0001,at);
    amp.gain.linearRampToValueAtTime(volume,at+.085);
    amp.gain.linearRampToValueAtTime(volume*.78,at+duration*.72);
    amp.gain.exponentialRampToValueAtTime(.0001,at+duration+.16);
    osc.connect(amp).connect(master);voices.add(osc);
    osc.onended=()=>{voices.delete(osc);osc.disconnect();amp.disconnect()};
    osc.start(at);osc.stop(at+duration+.17);
  }
}

function sound(kind) {
  if (muted || document.hidden || !unlockAudio()) return;
  if (kind === 'win' || kind === 'defeat') {
    quietBattle();
    if (kind === 'win') cue('victory', 0.28, 0.09);
    else cue('defeat', 0.34, 0.09);
    return;
  }
  const now = ac.currentTime;
  const cooldown =
    {
      hit: 0.36,
      send: 0.16,
      join: 0.3,
      capture: 0.35,
      loss: 0.52,
      select: 0.06,
      add: 0.06,
    }[kind] ?? 0.12;
  if (now - (played.get(kind) ?? -1) < cooldown) return;
  played.set(kind, now);
  if (['seize', 'loss', 'gate', 'arrival', 'urgent', 'strike', 'reserve', 'raid'].includes(kind))
    duckScore();
  switch (kind) {
    case 'foot':
      cue('step', 0.115, 0, 1.04);
      break;
    case 'running':
      cue('boot', 0.145, 0, 1.16);
      break;
    case 'plank':
      cue('board', 0.132, 0, 1.03);
      break;
    case 'embark':
      cue('dock', 0.33);
      cue('board', 0.32, 0.3);
      break;
    case 'ashore':
      cue('buckle', 0.23);
      cue('boot', 0.25, 0.3);
      break;
    case 'order':
      cue('flag', 0.28);
      break;
    case 'select':
      cue('pick', 0.28);
      break;
    case 'add':
      cue('add', 0.26, 0, 1.14);
      break;
    case 'ratio':
      cue('click', 0.2);
      break;
    case 'page':
      cue('page', 0.23);
      break;
    case 'go':
      cue('flag', 0.19);
      break;
    case 'send':
      cue('order', 0.245);
      cue('boot', 0.32, 0.055);
      cue('step', 0.26, 0.235);
      break;
    case 'join':
      cue('buckle', 0.18);
      cue('board', 0.24, 0.08);
      break;
    case 'hit':
      cue(variant++ % 2 ? 'steel' : 'clash', 0.18);
      break;
    case 'strike':
      cue('drop', 0.55, 0, 0.64);
      cue('clash', 0.28, 0.11, 0.75);
      cue('dock', 0.31, 0.18, 0.78);
      break;
    case 'gate':
      cue('chain', 0.33, 0, 0.78);
      cue('drop', 0.53, 0.46, 0.85);
      cue('catch', 0.29, 0.54);
      break;
    case 'block':
      cue('dock', 0.37);
      cue('chain', 0.18, 0.06);
      break;
    case 'rush':
      cue('gallop', 0.43, 0, 1.12);
      break;
    case 'seize':
      cue('bell', 0.34, 0, 0.96);
      cue('bell', 0.275, 0.31, 1.44);
      break;
    case 'capture':
      cue('bell', 0.26, 0, 1.25);
      break;
    case 'loss':
      cue('toll', 0.32, 0, 0.79);
      cue('dock', 0.28);
      break;
    case 'reserve':
    case 'raid':
      cue('gallop', 0.25, 0, 0.96);
      if (kind === 'reserve') cue('bell', 0.26, 0.08, 1.25);
      else cue('toll', 0.31, 0.08, 0.78);
      break;
    case 'warHorn': horn(false);break;
    case 'blueHorn': horn(true);break;
    case 'arrival':
      cue('dock', 0.35);
      cue('bell', 0.29, 0.12);
      break;
    case 'urgent':
      cue('toll', 0.31);
      cue('toll', 0.25, 0.42);
      break;
    default:
      cue('pick', 0.19, 0, 0.8);
  }
}

function audioToggle() {
  muted = !muted;
  music.muted = muted;
  $('audio').classList.toggle('muted', muted);
  $('audio').setAttribute('aria-pressed', String(muted));
  if (muted) quietBattle();
  else {
    startMusic();
    sound('ratio');
  }
}

function riverVolume(value) {
  if (riverLevel) riverLevel.value = value;
}

export {
  ac,
  audioToggle,
  cue,
  decodeCue,
  muted,
  quietBattle,
  resetAudio,
  riverVolume,
  sound,
  startMusic,
  unlockAudio,
};
