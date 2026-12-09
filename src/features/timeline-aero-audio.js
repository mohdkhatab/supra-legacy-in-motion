import { TIMELINE, SPECIAL_EDITIONS } from '../data/vehicles.js';

export function initTimelineAndEditions(scrollTo) {
  const tl = document.getElementById('timelineList');
  if (tl) {
    TIMELINE.forEach((t) => {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tl-item'; b.dataset.gen = t.gen;
      b.setAttribute('aria-label', `${t.year}: ${t.label}. Go to generation showcase.`);
      b.innerHTML = `<span class="tl-year">${t.year}</span><span class="tl-dot" aria-hidden="true"></span><span><h3>${t.label}</h3><p>${t.text}</p></span>`;
      b.addEventListener('click', () => {
        const el = document.getElementById(t.gen);
        scrollTo ? scrollTo(el) : el?.scrollIntoView({ behavior: 'smooth' });
      });
      li.appendChild(b); tl.appendChild(li);
    });
  }
  const grid = document.getElementById('editionGrid');
  if (grid) {
    SPECIAL_EDITIONS.forEach((e) => {
      const card = document.createElement('article');
      card.className = 'edition-card'; card.setAttribute('data-reveal', '');
      card.innerHTML = `<p class="count">${e.year} · ${e.market}</p><h3>${e.name}</h3><p>${e.note}</p><p class="spec-mono" style="margin-top:.8rem;font-size:.78rem">${e.engine}</p><p class="caption" style="margin-top:.4rem">${e.count}</p>`;
      grid.appendChild(card);
    });
  }
}

const AERO = {
  splitter: ['Front splitter', 'A low front air dam and splitter manage underbody airflow and front-axle lift. Exact geometry differs per generation and market; the MK4/MK5 aero devices are part of their wind-tunnel bodywork.'],
  hood: ['Hood design', 'The long-hood proportion is the Supra signature from MK1 onward. MK5 adds engine cooling extraction considerations; MK4\'s hood was shaped as part of its tunnel-developed body.'],
  intakes: ['Air intakes', 'Brake-cooling ducts, intercooler openings (turbo models) and oil-cooler feeds feed heat exchangers behind the bumper. Placement is generation-specific.'],
  profile: ['Side profile', 'Cab-rearward proportions: long nose, short deck. This stance, present since the A40/A50, also defines the aero balance and visual identity of every generation.'],
  spoiler: ['Rear spoiler', 'MK4 integrated its rear spoiler into the bodywork after wind-tunnel testing. MK5 combines a ducktail form with an active rear spoiler on 3.0 models (market/trim dependent).'],
  diffuser: ['Rear diffuser', 'A shaped rear underbody section accelerates air exiting beneath the car, contributing to rear stability. Detailed geometry is generation-specific; no drag figure is claimed here.'],
  wheels: ['Wheels & tyres', 'Wheel diameter, width and tyre specification vary by generation, market and trim — see the labelled engine/trim rows in the comparison tool rather than a single generic figure.'],
  lights: ['Headlight design', 'From MK2 pop-ups to MK4 exposed projectors and MK5 LED units, lamp design tracks both lighting technology and aerodynamic surfacing of each era.'],
};

export function initAerodynamics() {
  const title = document.getElementById('aeroTitle');
  const text = document.getElementById('aeroText');
  document.querySelectorAll('[data-aero]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-aero]').forEach((x) => x.classList.toggle('active', x === b));
      const [t, d] = AERO[b.dataset.aero] || [];
      if (title) title.textContent = t;
      if (text) text.textContent = d;
    });
  });
}

// Original synthesized garage ambience — clearly NOT a recording of any
// Supra engine. Off by default; user-controlled; pauses when hidden.
export class GarageAudio {
  constructor(toggleEl) {
    this.toggleEl = toggleEl;
    this.ctx = null; this.nodes = null; this.on = false;
    toggleEl?.addEventListener('click', () => this.toggle());
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return;
      if (document.hidden) this.ctx.suspend();
      else if (this.on) this.ctx.resume();
    });
  }
  _build() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    const ctx = this.ctx = new Ctx();
    const master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 260; filter.connect(master);
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 55;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 110.5;
    const g1 = ctx.createGain(); g1.gain.value = 0.16;
    const g2 = ctx.createGain(); g2.gain.value = 0.07;
    o1.connect(g1).connect(filter); o2.connect(g2).connect(filter);
    // Filtered noise = room tone / air movement, not an engine recording.
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource(); noise.buffer = buf; noise.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 0.6;
    const ng = ctx.createGain(); ng.gain.value = 0.035;
    noise.connect(bp).connect(ng).connect(master);
    o1.start(); o2.start(); noise.start();
    // Slow idle wander so it feels mechanical rather than a drone tone.
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.13;
    const lfoG = ctx.createGain(); lfoG.gain.value = 90;
    lfo.connect(lfoG).connect(filter.frequency); lfo.start();
    this.nodes = { master };
    return true;
  }
  async toggle() {
    if (!this.ctx && !this._build()) { this.toggleEl.textContent = 'NO AUDIO'; return; }
    await this.ctx.resume();
    this.on = !this.on;
    const t = this.ctx.currentTime;
    this.nodes.master.gain.cancelScheduledValues(t);
    this.nodes.master.gain.linearRampToValueAtTime(this.on ? 0.5 : 0, t + 0.6);
    this.toggleEl.setAttribute('aria-pressed', this.on ? 'true' : 'false');
    this.toggleEl.textContent = this.on ? 'SOUND ON' : 'SOUND';
    this.toggleEl.title = this.on
      ? 'Original synthesized garage ambience (not an engine recording) — playing'
      : 'Original synthesized garage ambience (not an engine recording) — off';
  }
}
