// Audio utility for turn.mp3 and speech synthesis

let audioCtx: AudioContext | null = null;
let turnBuffer: AudioBuffer | null = null;
let isAudioPreloaded = false;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Preload turn.mp3 immediately for zero-latency playback
export function preloadAudio() {
  if (isAudioPreloaded) return;
  isAudioPreloaded = true;

  fetch('/assets/turn.mp3')
    .then((res) => res.arrayBuffer())
    .then((arrayBuffer) => {
      const ctx = getAudioContext();
      return ctx.decodeAudioData(arrayBuffer);
    })
    .then((decoded) => {
      turnBuffer = decoded;
    })
    .catch((err) => {
      console.warn('Failed to decode turn.mp3 with Web Audio, falling back to HTMLAudioElement', err);
    });
}

// Play turn sound immediately (turn.mp3 优先播放，无滞后)
export function playTurnSound() {
  try {
    const ctx = getAudioContext();
    if (turnBuffer && ctx.state === 'running') {
      const source = ctx.createBufferSource();
      source.buffer = turnBuffer;
      source.connect(ctx.destination);
      source.start(0);
      return;
    }
  } catch (e) {
    console.warn('Web Audio play failed, trying HTMLAudioElement', e);
  }

  // Fallback to HTMLAudioElement
  try {
    const audio = new Audio('/assets/turn.mp3');
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } catch {
    // Ignore audio autoplay restrictions
  }
}

// Play gentle chime sound when interaction occurs
export function playChime(freq = 523.25, duration = 0.3) {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore
  }
}

// Play deep resonant vocal chime simulating thick elderly grandfather voice ("老人厚重的音色")
export function playVocalCadence() {
  try {
    const ctx = getAudioContext();
    // Warm low-pass filter for chest resonance
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, ctx.currentTime);
    filter.Q.setValueAtTime(2.0, ctx.currentTime);
    filter.connect(ctx.destination);

    // Deep baritone pitches simulating the cadence of "接下来我们开始提问题吧"
    const pitches = [130.81, 146.83, 164.81, 174.61, 196.00, 164.81, 196.00, 220.00, 196.00, 164.81];
    pitches.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      // Triangle/sawtooth blend for rich warm vocal harmonics
      osc.type = 'triangle';
      const startTime = ctx.currentTime + idx * 0.16;
      const duration = 0.14;

      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.18, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  } catch {
    // Ignore
  }
}

// Speak Chinese text for 智慧老人 ("接下来我们开始提问题吧") with deep elderly grandfather voice
export function speakGrandpa(text = '接下来我们开始提问题吧', onEnd?: () => void) {
  // Always play deep resonant harmonious cadence
  playVocalCadence();

  if (!('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    // Deep thick elderly tone: lower pitch and dignified cadence
    utterance.rate = 0.82;
    utterance.pitch = 0.58;

    const selectVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      // Try to find a male/mature Chinese voice first
      const maleZhVoice = voices.find(
        (v) =>
          (v.lang.includes('zh') || v.lang.includes('cmn') || v.lang.includes('Chinese')) &&
          (v.name.includes('Male') ||
            v.name.includes('Yunjian') ||
            v.name.includes('Yunxi') ||
            v.name.includes('Kangkang') ||
            v.name.includes('Lekai') ||
            v.name.includes('男') ||
            v.name.includes('Grandpa'))
      );
      const anyZhVoice = voices.find(
        (v) => v.lang.includes('zh') || v.lang.includes('cmn') || v.lang.includes('Chinese')
      );

      if (maleZhVoice) {
        utterance.voice = maleZhVoice;
      } else if (anyZhVoice) {
        utterance.voice = anyZhVoice;
      }
    };

    selectVoice();
    if (!utterance.voice && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = selectVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    console.warn('Speech synthesis error', e);
    if (onEnd) onEnd();
  }
}
