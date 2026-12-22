import {
  getPrevCarouselAudioIndex,
  pickRandomAudioIndex,
  pickRandomContextTrackIndex,
} from '../rules';

export type AudioContextMood = 'menu' | 'race_calm' | 'race_intense' | 'finale';

export interface MusicItemInfo {
  index: number;
  titleEn: string;
  titleRu: string;
  file: string;
  context: AudioContextMood;
}

export const MUSIC_ITEMS: MusicItemInfo[] = [
  {
    index: 0,
    titleEn: 'Horizon Salt Flats',
    titleRu: 'Соляной горизонт',
    file: atob('T3BlbiBSb2FkIEhvcml6b24ub2dn'),
    context: 'menu',
  },
  {
    index: 1,
    titleEn: 'Skyline Drive',
    titleRu: 'Линия горизонта',
    file: 'Skyline Drive.ogg',
    context: 'menu',
  },
  {
    index: 2,
    titleEn: 'Desert Land',
    titleRu: 'Земля пустынь',
    file: 'Desert Land.ogg',
    context: 'race_calm',
  },
  {
    index: 3,
    titleEn: 'Red Canyon Run',
    titleRu: 'Рывок через Красный каньон',
    file: 'Red Canyon Run.ogg',
    context: 'race_calm',
  },
  {
    index: 4,
    titleEn: 'Drive',
    titleRu: 'Драйв',
    file: 'Drive.ogg',
    context: 'race_intense',
  },
  {
    index: 5,
    titleEn: "Gear Jammer's Horizon",
    titleRu: 'Форсажный горизонт',
    file: "Gear Jammer's Horizon.ogg",
    context: 'race_intense',
  },
  {
    index: 6,
    titleEn: 'Cosmic Voyage',
    titleRu: 'Космический рейс',
    file: 'Cosmic Voyage.ogg',
    context: 'finale',
  },
  {
    index: 7,
    titleEn: 'Starman',
    titleRu: 'Звёздный пилот',
    file: 'Starman.ogg',
    context: 'finale',
  },
];

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineSubOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private skimNoiseSrc: AudioBufferSourceNode | null = null;
  private skimFilter: BiquadFilterNode | null = null;
  private skimGain: GainNode | null = null;
  private shipHumOscA: OscillatorNode | null = null;
  private shipHumOscB: OscillatorNode | null = null;
  private shipHumGain: GainNode | null = null;
  private crunchBuf: AudioBuffer | null = null;
  private whooshBuf: AudioBuffer | null = null;
  private mimicBuf: AudioBuffer | null = null;
  private burstBuf: AudioBuffer | null = null;

  private bgmAudio: HTMLAudioElement | null = null;
  private currentAudioIndex = 0;
  private audioHistory: number[] = [];
  private currentContext: AudioContextMood = 'menu';
  private volume = 0.42;
  private muted = false;
  private isPlaying = false;
  private userPaused = false;
  private hasEverStarted = false;
  private audioChangeCb: ((itemIndex: number, isPlaying: boolean) => void) | null = null;

  constructor(initialVolume = 0.42, initialMuted = false) {
    this.volume = initialVolume;
    this.muted = initialMuted;
    const startIdx = pickRandomAudioIndex(MUSIC_ITEMS.length);
    this.currentAudioIndex = startIdx;
    if (typeof Audio !== 'undefined') {
      this.bgmAudio = new Audio();
      this.bgmAudio.loop = false;
      this.bgmAudio.preload = 'auto';
      this.bgmAudio.addEventListener('ended', this.handleAudioEnded);
      this.bgmAudio.addEventListener('error', this.handleAudioError);
      this.bgmAudio.addEventListener('play', this.handleAudioPlay);
      this.bgmAudio.addEventListener('pause', this.handleAudioPause);
      this.loadAudioSource(startIdx);
      this.syncBgmGain();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private handleAudioEnded = (): void => {
    this.nextAudio(true);
  };

  private handleAudioError = (): void => {
    this.isPlaying = false;
    this.notifyAudioChange();
  };

  private handleAudioPlay = (): void => {
    this.isPlaying = true;
    this.hasEverStarted = true;
    this.notifyAudioChange();
  };

  private handleAudioPause = (): void => {
    if (!this.bgmAudio?.ended) {
      this.isPlaying = false;
      this.notifyAudioChange();
    }
  };

  private loadAudioSource(index: number): void {
    if (!this.bgmAudio) return;
    const safeIdx = ((index % MUSIC_ITEMS.length) + MUSIC_ITEMS.length) % MUSIC_ITEMS.length;
    this.currentAudioIndex = safeIdx;
    const item = MUSIC_ITEMS[safeIdx];
    const targetSrc = `/audio/${encodeURIComponent(item.file)}`;
    if (!this.bgmAudio.src.endsWith(targetSrc)) {
      this.bgmAudio.src = targetSrc;
      this.bgmAudio.load();
    }
    this.syncBgmGain();
  }

  private notifyAudioChange(): void {
    this.audioChangeCb?.(this.currentAudioIndex, this.isPlaying);
  }

  public setAudioChangeListener(cb: ((itemIndex: number, isPlaying: boolean) => void) | null): void {
    this.audioChangeCb = cb;
  }

  private syncBgmGain(): void {
    if (!this.bgmAudio) return;
    this.bgmAudio.muted = this.muted;
    this.bgmAudio.volume = this.muted ? 0 : Math.max(0, Math.min(1, this.volume * 0.48));
  }

  public unlockAndStartMusic(): void {
    this.ensureContext();
    if (!this.bgmAudio || this.userPaused) return;
    this.syncBgmGain();
    if (this.bgmAudio.paused) {
      this.bgmAudio
        .play()
        .then(() => {
          this.hasEverStarted = true;
          this.isPlaying = true;
          this.notifyAudioChange();
        })
        .catch(() => {
          this.isPlaying = false;
          this.notifyAudioChange();
        });
    }
  }

  public ensureStartedOnFirstGesture(): void {
    this.ensureContext();
    if (!this.bgmAudio || this.userPaused) return;
    if (this.hasEverStarted && !this.bgmAudio.paused) return;
    this.syncBgmGain();
    this.bgmAudio
      .play()
      .then(() => {
        this.hasEverStarted = true;
        this.isPlaying = true;
        this.notifyAudioChange();
      })
      .catch(() => {
        this.hasEverStarted = false;
        this.isPlaying = false;
      });
  }

  public tryAutoplay(): void {
    this.unlockAndStartMusic();
  }

  public unlockAndPlayMenu(): void {
    this.ensureStartedOnFirstGesture();
  }

  public setVolume(v: number, unmute = false): void {
    this.volume = Math.max(0, Math.min(1, v));
    if (unmute && v > 0 && this.muted) {
      this.muted = false;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04,
      );
    }
    this.syncBgmGain();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04,
      );
    }
    this.syncBgmGain();
  }

  public getVolume(): number {
    return this.volume;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isMusicPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentAudioInfo(): MusicItemInfo {
    return MUSIC_ITEMS[this.currentAudioIndex];
  }

  public togglePlay(): boolean {
    return this.togglePlayPause();
  }

  public togglePlayPause(): boolean {
    if (!this.bgmAudio) return false;
    this.ensureContext();
    if (this.isPlaying && !this.bgmAudio.paused) {
      this.bgmAudio.pause();
      this.isPlaying = false;
      this.userPaused = true;
      this.notifyAudioChange();
    } else {
      this.userPaused = false;
      this.syncBgmGain();
      this.bgmAudio
        .play()
        .then(() => {
          this.hasEverStarted = true;
          this.isPlaying = true;
          this.notifyAudioChange();
        })
        .catch(() => {
          this.isPlaying = false;
          this.notifyAudioChange();
        });
    }
    return this.isPlaying;
  }

  public selectAudio(index: number, autoPlay = true): MusicItemInfo {
    this.ensureContext();
    const safeIdx = ((index % MUSIC_ITEMS.length) + MUSIC_ITEMS.length) % MUSIC_ITEMS.length;
    this.loadAudioSource(safeIdx);
    this.userPaused = !autoPlay;
    if (autoPlay && this.bgmAudio) {
      this.bgmAudio
        .play()
        .then(() => {
          this.hasEverStarted = true;
          this.isPlaying = true;
          this.notifyAudioChange();
        })
        .catch(() => {
          this.isPlaying = false;
          this.notifyAudioChange();
        });
    } else {
      this.isPlaying = false;
      this.notifyAudioChange();
    }
    return MUSIC_ITEMS[safeIdx];
  }

  public nextAudio(fromEnded = false): MusicItemInfo {
    if (!fromEnded) {
      this.userPaused = false;
    }
    this.audioHistory.push(this.currentAudioIndex);
    if (this.audioHistory.length > 24) {
      this.audioHistory.shift();
    }
    const nextIdx = pickRandomAudioIndex(MUSIC_ITEMS.length, this.currentAudioIndex);
    return this.selectAudio(nextIdx, fromEnded || this.isPlaying || !this.userPaused);
  }

  public prevAudio(): MusicItemInfo {
    this.userPaused = false;
    const prevIdx =
      this.audioHistory.length > 0
        ? (this.audioHistory.pop() as number)
        : getPrevCarouselAudioIndex(this.currentAudioIndex, MUSIC_ITEMS.length);
    return this.selectAudio(prevIdx, true);
  }

  public setContext(context: AudioContextMood): void {
    this.currentContext = context;
    if (this.userPaused) return;
    if (context === 'menu' && !this.hasEverStarted) return;
    const matching = MUSIC_ITEMS.filter((t) => t.context === context);
    if (matching.length === 0) return;
    const targetIdx = pickRandomContextTrackIndex(
      matching.map((t) => t.index),
      this.currentAudioIndex,
    );
    if (targetIdx === this.currentAudioIndex) {
      if (this.hasEverStarted && !this.isPlaying) this.unlockAndStartMusic();
      return;
    }
    this.selectAudio(targetIdx, true);
  }

  public getCurrentContext(): AudioContextMood {
    return this.currentContext;
  }

  public updateEngineHum(active: boolean, speedRatio: number, altitudeM = 2, isGliding = false): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    if (!active) {
      if (this.engineGain) {
        this.engineGain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      }
      if (this.skimGain) {
        this.skimGain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      }
      return;
    }

    if (!this.engineOsc || !this.engineSubOsc || !this.engineGain || !this.engineFilter) {
      this.engineGain = ctx.createGain();
      this.engineGain.gain.value = 0;

      this.engineFilter = ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 340;
      this.engineFilter.Q.value = 2.0;

      this.engineOsc = ctx.createOscillator();
      this.engineOsc.type = 'triangle';
      this.engineOsc.frequency.value = 68;

      this.engineSubOsc = ctx.createOscillator();
      this.engineSubOsc.type = 'sine';
      this.engineSubOsc.frequency.value = 38;

      this.engineOsc.connect(this.engineFilter);
      this.engineSubOsc.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);

      this.engineOsc.start();
      this.engineSubOsc.start();
    }

    if (!this.skimNoiseSrc || !this.skimFilter || !this.skimGain) {
      const len = Math.floor(ctx.sampleRate * 1.5);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = Math.random() * 2 - 1;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1250;
      bp.Q.value = 0.9;

      const g = ctx.createGain();
      g.gain.value = 0;

      src.connect(bp);
      bp.connect(g);
      g.connect(this.masterGain);
      src.start();

      this.skimNoiseSrc = src;
      this.skimFilter = bp;
      this.skimGain = g;
    }

    const cl = Math.max(0, Math.min(1.25, speedRatio));
    const groundProximity = Math.max(0.15, 1 - Math.max(0, altitudeM - 1.5) / 10);
    // Turbine hover thruster pitch + air-cushion salt skim hiss / aerodynamic glide whistle
    this.engineOsc.frequency.setTargetAtTime(64 + cl * 112 + (isGliding ? 18 : 0), ctx.currentTime, 0.06);
    this.engineSubOsc.frequency.setTargetAtTime(34 + cl * 48, ctx.currentTime, 0.06);
    this.engineFilter.frequency.setTargetAtTime(260 + cl * 640, ctx.currentTime, 0.06);
    this.engineGain.gain.setTargetAtTime((isGliding ? 0.024 : 0.03) + cl * 0.042, ctx.currentTime, 0.08);
    if (isGliding) {
      this.skimFilter.frequency.setTargetAtTime(1950 + cl * 1650, ctx.currentTime, 0.07);
      this.skimFilter.Q.setTargetAtTime(2.6, ctx.currentTime, 0.07);
      this.skimGain.gain.setTargetAtTime(Math.max(0.036, cl * 0.048), ctx.currentTime, 0.08);
    } else {
      this.skimFilter.frequency.setTargetAtTime(900 + cl * 1400, ctx.currentTime, 0.08);
      this.skimFilter.Q.setTargetAtTime(0.9, ctx.currentTime, 0.08);
      this.skimGain.gain.setTargetAtTime(cl * 0.024 * groundProximity, ctx.currentTime, 0.09);
    }
  }

  public playUiClick(pitch = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520 * pitch, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(280 * pitch, ctx.currentTime + 0.05);

    g.gain.setValueAtTime(0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

    osc.connect(g);
    g.connect(this.masterGain);
    osc.start();
    osc.stop(ctx.currentTime + 0.065);
  }

  public playStartResonance(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;

    const now = ctx.currentTime;
    [220, 330, 440, 660].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      g.gain.setValueAtTime(0.001, now + idx * 0.04);
      g.gain.linearRampToValueAtTime(0.07, now + idx * 0.04 + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.35);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.38);
    });
  }

  public playHop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  public playFishBirdsChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const notes = [880, 1174.66, 1479.98, 1760];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.04, now + idx * 0.045 + 0.24);
      g.gain.setValueAtTime(0.001, now + idx * 0.045);
      g.gain.linearRampToValueAtTime(0.065, now + idx * 0.045 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.045 + 0.28);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.3);
    });
  }

  public playQuake():void {
    const ctx=this.ensureContext();
    if(!ctx||!this.masterGain||this.muted)return;
    for(let i=0;i<5;i++){
      const osc=ctx.createOscillator(),gain=ctx.createGain(),at=ctx.currentTime+i*.44;
      osc.type='triangle';osc.frequency.setValueAtTime(94-i*5,at);osc.frequency.exponentialRampToValueAtTime(32,at+1.26);
      gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.19,at+.09);gain.gain.exponentialRampToValueAtTime(.001,at+1.44);
      osc.connect(gain);gain.connect(this.masterGain);osc.start(at);osc.stop(at+1.45);
    }
  }

  public playImpact(strength = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.18);
    g.gain.setValueAtTime(Math.min(0.24, 0.14 * strength), now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  public playMutationSound(isIncident: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const freqs = isIncident ? [310, 210, 145] : [360, 540, 720];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = isIncident ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      g.gain.setValueAtTime(0.08, now + idx * 0.055);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.055 + 0.22);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.25);
    });
  }

  public playGatePassChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [523.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.032);
      g.gain.setValueAtTime(0.001, now + idx * 0.032);
      g.gain.linearRampToValueAtTime(0.085, now + idx * 0.032 + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.032 + 0.28);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.032);
      osc.stop(now + idx * 0.032 + 0.3);
    });
  }

  public playSaltFlowerCrunch(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    if (!this.crunchBuf || this.crunchBuf.sampleRate !== ctx.sampleRate) {
      const len = Math.floor(ctx.sampleRate * 0.14);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.1);
        ch[i] = (Math.random() * 2 - 1) * env * (i % 19 < 7 ? 1 : 0.35);
      }
      this.crunchBuf = buf;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.crunchBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(2400, now);
    hp.Q.setValueAtTime(1.4, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  public playBirdScatter(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [880, 1174, 1396].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.035);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + idx * 0.035 + 0.09);
      g.gain.setValueAtTime(0.001, now + idx * 0.035);
      g.gain.linearRampToValueAtTime(0.045, now + idx * 0.035 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.12);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.035);
      osc.stop(now + idx * 0.035 + 0.14);
    });
  }

  public playAlienRingChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [523.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + idx * 0.045 + 0.42);
      g.gain.setValueAtTime(0.001, now + idx * 0.045);
      g.gain.linearRampToValueAtTime(0.065, now + idx * 0.045 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.48);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.5);
    });
  }

  public playThreadChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [659.25, 987.77, 1479.98].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.03);
      g.gain.setValueAtTime(0.001, now + idx * 0.03);
      g.gain.linearRampToValueAtTime(0.055, now + idx * 0.03 + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.03 + 0.34);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.03);
      osc.stop(now + idx * 0.03 + 0.36);
    });
  }

  public playSailerWhoosh(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    if (!this.whooshBuf || this.whooshBuf.sampleRate !== ctx.sampleRate) {
      const len = Math.floor(ctx.sampleRate * 0.28);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.5;
      }
      this.whooshBuf = buf;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.whooshBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, now);
    lp.frequency.exponentialRampToValueAtTime(210, now + 0.28);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  public playWormTelegraph(durationSec = 2.5, distanceM = 60): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const dur = Math.max(1.2, durationSec + 0.5);
    const prox = Math.max(0.28, Math.min(1, 1 - Math.max(0, distanceM - 24) / 240));

    // Layer 1: deep sub-bass seismic swell (~3s audible warning)
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(32, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + dur);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(86, now);
    lp.frequency.exponentialRampToValueAtTime(460, now + dur);

    g.gain.setValueAtTime(0.004, now);
    g.gain.linearRampToValueAtTime(0.24 * prox, now + dur * 0.88);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.06);

    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.07);

    // Layer 2: dry salt-crust rattle pulses as subsurface wave approaches
    for (let i = 0; i < 4; i++) {
      const t = now + 0.28 + i * (dur * 0.22);
      const rOsc = ctx.createOscillator();
      const rBp = ctx.createBiquadFilter();
      const rGain = ctx.createGain();
      rOsc.type = 'triangle';
      rOsc.frequency.setValueAtTime(160 + i * 32, t);
      rOsc.frequency.exponentialRampToValueAtTime(72, t + 0.14);
      rBp.type = 'bandpass';
      rBp.frequency.setValueAtTime(260, t);
      rGain.gain.setValueAtTime(0.001, t);
      rGain.gain.linearRampToValueAtTime(0.085 * prox, t + 0.02);
      rGain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      rOsc.connect(rBp);
      rBp.connect(rGain);
      rGain.connect(this.masterGain);
      rOsc.start(t);
      rOsc.stop(t + 0.17);
    }
  }

  public playWormBreach(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;

    // Layer 1: deep crust rupture boom
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(132, now);
    osc.frequency.exponentialRampToValueAtTime(22, now + 0.68);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.74);

    // Layer 2: grinding limestone plates & mandible hiss
    const grind = ctx.createOscillator();
    const gBp = ctx.createBiquadFilter();
    const gGain = ctx.createGain();
    grind.type = 'sawtooth';
    grind.frequency.setValueAtTime(185, now + 0.04);
    grind.frequency.exponentialRampToValueAtTime(64, now + 0.56);
    gBp.type = 'bandpass';
    gBp.frequency.setValueAtTime(420, now);
    gBp.Q.setValueAtTime(1.8, now);
    gGain.gain.setValueAtTime(0.14, now + 0.04);
    gGain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    grind.connect(gBp);
    gBp.connect(gGain);
    gGain.connect(this.masterGain);
    grind.start(now + 0.04);
    grind.stop(now + 0.64);
  }

  public playBaitThump(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;

    const drum = ctx.createOscillator();
    const drumGain = ctx.createGain();
    drum.type = 'sine';
    drum.frequency.setValueAtTime(118, now);
    drum.frequency.exponentialRampToValueAtTime(36, now + 0.18);
    drumGain.gain.setValueAtTime(0.24, now);
    drumGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);
    drum.connect(drumGain);
    drumGain.connect(this.masterGain);
    drum.start(now);
    drum.stop(now + 0.22);

    const slap = ctx.createOscillator();
    const slapGain = ctx.createGain();
    slap.type = 'triangle';
    slap.frequency.setValueAtTime(320, now);
    slap.frequency.exponentialRampToValueAtTime(95, now + 0.07);
    slapGain.gain.setValueAtTime(0.1, now);
    slapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    slap.connect(slapGain);
    slapGain.connect(this.masterGain);
    slap.start(now);
    slap.stop(now + 0.09);
  }

  public playPredatorRoar(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [96, 138].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.54, now + 0.42);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(420, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.04);
      osc.stop(now + 0.47);
    });
  }

  public playSkyPredatorScreech(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1320, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.38);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.42);
  }

  public updateShipAmbientHum(proximity01: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;

    const clamped = this.muted ? 0 : Math.max(0, Math.min(1, proximity01));
    if (clamped <= 0.002) {
      if (this.shipHumGain) {
        this.shipHumGain.gain.setTargetAtTime(0, ctx.currentTime, 0.14);
      }
      return;
    }

    if (!this.shipHumOscA || !this.shipHumOscB || !this.shipHumGain) {
      this.shipHumGain = ctx.createGain();
      this.shipHumGain.gain.value = 0;

      this.shipHumOscA = ctx.createOscillator();
      this.shipHumOscA.type = 'sine';
      this.shipHumOscA.frequency.value = 52;

      this.shipHumOscB = ctx.createOscillator();
      this.shipHumOscB.type = 'triangle';
      this.shipHumOscB.frequency.value = 78.5;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 180;

      this.shipHumOscA.connect(lp);
      this.shipHumOscB.connect(lp);
      lp.connect(this.shipHumGain);
      this.shipHumGain.connect(this.masterGain);

      this.shipHumOscA.start();
      this.shipHumOscB.start();
    }

    this.shipHumGain.gain.setTargetAtTime(clamped * 0.095, ctx.currentTime, 0.16);
  }

  public playThreatWarningPing(urgency01 = 0.5): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const u = Math.max(0, Math.min(1, urgency01));
    const baseFreq = 520 + u * 420;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + 0.09);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.065 + u * 0.055, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  public playMimicHiss(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    if (!this.mimicBuf || this.mimicBuf.sampleRate !== ctx.sampleRate) {
      const len = Math.floor(ctx.sampleRate * 0.42);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI);
        ch[i] = (Math.random() * 2 - 1) * env * 0.8;
      }
      this.mimicBuf = buf;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.mimicBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.exponentialRampToValueAtTime(3400, now + 0.35);
    bp.Q.setValueAtTime(2.6, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  public playTumbleweedBurst(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    if (!this.burstBuf || this.burstBuf.sampleRate !== ctx.sampleRate) {
      const len = Math.floor(ctx.sampleRate * 0.18);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 1.8);
        ch[i] = (Math.random() * 2 - 1) * env * (i % 11 < 4 ? 1 : 0.4);
      }
      this.burstBuf = buf;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.burstBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1900, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  }

  public playQuicksandSquelch(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.24);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playSquidFlockChime(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [659.25, 880, 1174.66, 1567.98].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.04);
      g.gain.setValueAtTime(0.001, now + idx * 0.04);
      g.gain.linearRampToValueAtTime(0.075, now + idx * 0.04 + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.04 + 0.42);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.04);
      osc.stop(now + idx * 0.04 + 0.44);
    });
  }

  public playRearAmbushSwell(durationSec = 3.0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const dur = Math.max(1.5, durationSec);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + dur);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(260, now);
    lp.frequency.exponentialRampToValueAtTime(1100, now + dur);
    g.gain.setValueAtTime(0.004, now);
    g.gain.linearRampToValueAtTime(0.14, now + dur * 0.9);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.05);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.06);
  }

  public playCeilingSiren(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [760, 1020].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.78, now + idx * 0.14 + 0.12);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1800, now);
      g.gain.setValueAtTime(0.001, now + idx * 0.14);
      g.gain.linearRampToValueAtTime(0.11, now + idx * 0.14 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.13);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.14);
    });
  }

  public playSandJumperLeap(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.19);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playWedgewingDive(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1580, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.34);
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(980, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.13, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  public playAerialCircling(durationSec = 3.0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const dur = Math.max(1.2, Math.min(3.5, durationSec));
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.linearRampToValueAtTime(620, now + dur * 0.55);
    osc.frequency.linearRampToValueAtTime(490, now + dur);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(1180, now + dur);
    bp.Q.setValueAtTime(2.2, now);
    g.gain.setValueAtTime(0.002, now);
    g.gain.linearRampToValueAtTime(0.095, now + dur * 0.85);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur + 0.05);
    osc.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.06);
  }

  public playHerdPanicCry(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    [245, 315, 198].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.68, now + idx * 0.09 + 0.48);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(680, now);
      g.gain.setValueAtTime(0.001, now + idx * 0.09);
      g.gain.linearRampToValueAtTime(0.06, now + idx * 0.09 + 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.52);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.55);
    });
  }

  public playReaperSwarmBuzz(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(295, now + 0.12);
    osc.frequency.linearRampToValueAtTime(190, now + 0.26);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playBoneHerderFeint(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(88, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.36);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playDuneLanding(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(76, now + 0.22);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.27);
  }

  public playDashWhoosh(form: 'dash_surge' | 'escape_teleport' | 'air_flash'): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const g = ctx.createGain();
    if (form === 'escape_teleport') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.22);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(520, now + 0.16);
    } else if (form === 'air_flash') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(860, now + 0.24);
      sub.type = 'sine';
      sub.frequency.setValueAtTime(120, now);
      sub.frequency.exponentialRampToValueAtTime(340, now + 0.22);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.26);
      sub.type = 'triangle';
      sub.frequency.setValueAtTime(82, now);
      sub.frequency.exponentialRampToValueAtTime(44, now + 0.3);
    }
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1450, now);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(lp);
    sub.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    sub.start(now);
    osc.stop(now + 0.34);
    sub.stop(now + 0.34);
  }

  public playMutationWowHit(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.muted) return;
    const now = ctx.currentTime;

    // 1. Sub-bass chest-thump impact
    const sub = ctx.createOscillator();
    const subG = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(92, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.45);
    subG.gain.setValueAtTime(0.002, now);
    subG.gain.linearRampToValueAtTime(0.26, now + 0.03);
    subG.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    sub.connect(subG);
    subG.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.52);

    // 2. Whisper #7FD9A6 crystalline harmonic chord swell
    [293.66, 440, 587.33, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.035);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.03, now + 0.65);
      g.gain.setValueAtTime(0.001, now + idx * 0.035);
      g.gain.linearRampToValueAtTime(0.075, now + idx * 0.035 + 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
      osc.connect(g);
      g.connect(this.masterGain!);
      osc.start(now + idx * 0.035);
      osc.stop(now + 0.72);
    });
  }

  public dispose(): void {
    this.audioChangeCb = null;
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.removeEventListener('ended', this.handleAudioEnded);
      this.bgmAudio.removeEventListener('error', this.handleAudioError);
      this.bgmAudio.removeEventListener('play', this.handleAudioPlay);
      this.bgmAudio.removeEventListener('pause', this.handleAudioPause);
      this.bgmAudio.removeAttribute('src');
      this.bgmAudio.load();
      this.bgmAudio = null;
    }
    const stopAndDisconnect = (node: AudioScheduledSourceNode | AudioNode | null) => {
      if (!node) return;
      if ('stop' in node && typeof node.stop === 'function') {
        try {
          node.stop();
        } catch {
          // Ignore already-stopped source node
        }
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnected node
      }
    };
    stopAndDisconnect(this.engineOsc);
    stopAndDisconnect(this.engineSubOsc);
    stopAndDisconnect(this.engineFilter);
    stopAndDisconnect(this.engineGain);
    stopAndDisconnect(this.skimNoiseSrc);
    stopAndDisconnect(this.skimFilter);
    stopAndDisconnect(this.skimGain);
    stopAndDisconnect(this.shipHumOscA);
    stopAndDisconnect(this.shipHumOscB);
    stopAndDisconnect(this.shipHumGain);
    stopAndDisconnect(this.masterGain);

    this.engineOsc = null;
    this.engineSubOsc = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.skimNoiseSrc = null;
    this.skimFilter = null;
    this.skimGain = null;
    this.shipHumOscA = null;
    this.shipHumOscB = null;
    this.shipHumGain = null;
    this.masterGain = null;
    this.crunchBuf = null;
    this.whooshBuf = null;
    this.mimicBuf = null;
    this.burstBuf = null;

    this.ctx?.close().catch(() => {});
    this.ctx = null;
  }
}
