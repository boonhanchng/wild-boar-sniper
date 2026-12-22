// All sound is synthesised, so there are no audio files to load.
export function createSfx(ctx) {
  if (!ctx) return { shot() {}, reload() {}, empty() {}, squeal() {} };

  const noise = (duration) => {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    return src;
  };

  const envelope = (peak, at, duration) => {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peak, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + duration);
    gain.connect(ctx.destination);
    return gain;
  };

  const click = (at, freq = 2500) => {
    const src = noise(0.04);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    src.connect(filter).connect(envelope(0.4, at, 0.04));
    src.start(at);
  };

  return {
    shot() {
      const t = ctx.currentTime;
      const crack = noise(0.5);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3000, t);
      filter.frequency.exponentialRampToValueAtTime(300, t + 0.4);
      crack.connect(filter).connect(envelope(0.9, t, 0.5));
      crack.start(t);

      const thump = ctx.createOscillator();
      thump.frequency.setValueAtTime(140, t);
      thump.frequency.exponentialRampToValueAtTime(40, t + 0.25);
      thump.connect(envelope(0.8, t, 0.3));
      thump.start(t);
      thump.stop(t + 0.3);
    },
    reload() {
      const t = ctx.currentTime;
      click(t + 0.15, 1800);
      click(t + 0.9, 1200);
      click(t + 1.6, 2600);
    },
    empty() {
      click(ctx.currentTime, 3500);
    },
    squeal() {
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(750, t);
      osc.frequency.exponentialRampToValueAtTime(280, t + 0.35);
      osc.connect(envelope(0.18, t, 0.38));
      osc.start(t);
      osc.stop(t + 0.4);
    },
  };
}
