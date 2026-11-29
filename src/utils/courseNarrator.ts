// Locutor pedagógico humano de alta fidelidad mediante Web Speech API (window.speechSynthesis)
// Diseñado con normalización fonética rioplatense/latinoamericana, segmentación por grupos de respiración
// y pausas naturales para evitar entonación robótica en el campus universitario.

export interface NarratorVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
}

export interface NarratorProgressState {
  supported: boolean;
  status: 'idle' | 'speaking' | 'paused';
  chunkIndex: number;
  totalChunks: number;
  currentText: string;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function listSpanishVoices(): NarratorVoiceOption[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  const spanish = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const l = v.lang.toLowerCase();
    const n = v.name.toLowerCase();
    let s = 0;
    // Preferencia estricta por acento latinoamericano neutro y argentino rioplatense (evitar gallego/España)
    if (l.includes('es-ar')) s += 100;
    else if (l.includes('es-419') || l.includes('es-uy') || l.includes('es-cl')) s += 85;
    else if (l.includes('es-mx') || l.includes('es-us')) s += 70;
    else if (l.includes('es-es')) s -= 50; // Penalización estricta para evitar acento de España / gallego
    else s += 10;

    // Voces neurales / naturales de alta fidelidad
    if (n.includes('natural') || n.includes('neural') || n.includes('online')) s += 40;
    if (n.includes('google') || n.includes('microsoft')) s += 25;
    if (
      n.includes('elena') ||
      n.includes('tomas') ||
      n.includes('sabina') ||
      n.includes('paulina') ||
      n.includes('diego') ||
      n.includes('jorge') ||
      n.includes('gonzalo') ||
      n.includes('monica')
    ) {
      s += 20;
    }
    return s;
  };

  return [...spanish]
    .sort((a, b) => scoreVoice(b) - scoreVoice(a))
    .map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      localService: v.localService,
    }));
}

/**
 * Normalización fonética y segmentación por cadencia humana.
 * Transforma siglas, citas de autores y expresiones técnicas en enunciados
 * fluidos que el sintetizador pronuncia sin tartamudear ni deletrear erráticamente.
 */
export function humanizeSpeechText(raw: string): string {
  if (!raw) return '';

  return (
    raw
      // Espaciado y guiones
      .replace(/\r\n|\r|\n/g, ' ')
      .replace(/\s+/g, ' ')
      // Autores y denominaciones fonéticas
      .replace(/McAtamney\s*(?:&|y)\s*Corlett/gi, 'McAtamney y Corlett, creadores de RULA')
      .replace(/Hignett\s*(?:&|y)\s*McAtamney/gi, 'Hignett y McAtamney, creadores de REBA')
      .replace(/Karhu,?\s*Härkönen\s*(?:&|y)\s*Kuorinka/gi, 'los creadores de OWAS')
      .replace(/Colombini\s*(?:&|y)\s*Occhipinti/gi, 'Colombini y Occhipinti, creadores de OCRA')
      .replace(/Moore\s*(?:&|y)\s*Garg/gi, 'Moore y Garg, creadores del Job Strain Index')
      .replace(/Waters,?\s*Putz-Anderson\s*(?:&|y)\s*Garg/gi, 'los autores de la ecuación de NIOSH')
      .replace(/Sonne,?\s*Villalta\s*(?:&|y)\s*Andrews/gi, 'Sonne, Villalta y Andrews, creadores de ROSA')
      .replace(/Snook\s*(?:&|y)\s*Ciriello/gi, 'Snook y Ciriello')
      .replace(/Snuuk\s*(?:&|y)\s*Siriélo/gi, 'Snook y Ciriello')

      // Métodos y términos ergonómicos
      .replace(/\bKinóvea\b/gi, 'Kinóvea')
      .replace(/\bKinovea\b/gi, 'Kinóvea')
      .replace(/\bRULA\b/g, 'Rula')
      .replace(/\bREBA\b/g, 'Réba')
      .replace(/\bOWAS\b/g, 'Ouás')
      .replace(/\bOuás\b/g, 'Ouás')
      .replace(/\bNIOSH\b/g, 'Naiosh')
      .replace(/\bNáiosh\b/g, 'Naiosh')
      .replace(/\bOCRA\b/g, 'Ókra')
      .replace(/\bÓkra\b/g, 'Ókra')
      .replace(/\bJSI\b/g, 'Jota Ese I')
      .replace(/\bJ-S-I\b/g, 'Jota Ese I')
      .replace(/\bNAM\b/g, 'Nam')
      .replace(/\bHAL\b/g, 'Hal')
      .replace(/\bROSA\b/g, 'Rosa')
      .replace(/\bFanger\b/gi, 'Fánguer')
      .replace(/\bFánguer\b/gi, 'Fánguer')
      .replace(/\bOSHA\b/g, 'Ósha')
      .replace(/\bÓsha\b/g, 'Ósha')
      .replace(/\bTME\b/g, 'trastornos musculoesqueléticos')

      // Anatomía y columnas
      .replace(/\bL5[\-–\/]S1\b/gi, 'ele cinco, ese uno')
      .replace(/\bL4[\-–\/]L5\b/gi, 'ele cuatro, ele cinco')
      .replace(/\bC7\b/g, 'ce siete')
      .replace(/\bL4\b/gi, 'ele cuatro')
      .replace(/\bL5\b/gi, 'ele cinco')
      .replace(/\bS1\b/gi, 'ese uno')

      // Normativa argentina (ampliación fonética pausada)
      .replace(/\bRes\.\s*SRT\s*886\/15\b/gi, 'Resolución 886 de 2015 de la S-R-T')
      .replace(/\bRes\.\s*886\/15\b/gi, 'Resolución 886 de 2015')
      .replace(/\bResolución\s+SRT\s*886\/15\b/gi, 'Resolución 886 de 2015 de la S-R-T')
      .replace(/\bRes\.\s*SRT\s*3345\/15\b/gi, 'Resolución 3345 de 2015 de la S-R-T')
      .replace(/\bRes\.\s*3345\/15\b/gi, 'Resolución 3345 de 2015')
      .replace(/\bResolución\s+SRT\s*3345\/15\b/gi, 'Resolución 3345 de 2015 de la S-R-T')
      .replace(/\bRes\.\s*MTESS\s*295\/03\b/gi, 'Resolución 295 de 2003 del Ministerio de Trabajo')
      .replace(/\bRes\.\s*295\/03\b/gi, 'Resolución 295 de 2003')
      .replace(/\bResolución\s+MTESS\s*295\/03\b/gi, 'Resolución 295 de 2003 del Ministerio de Trabajo')
      .replace(/\bRes\.\s*SRT\s*42\/2018\b/gi, 'Resolución 42 de 2018 de la S-R-T')
      .replace(/\bResolución\s+SRT\s*42\/2018\b/gi, 'Resolución 42 de 2018 de la S-R-T')
      .replace(/\bRes\.\s*SIyC\s*236\/2024\b/gi, 'Resolución 236 de 2024 de Comercio')
      .replace(/\bResolución\s+SIyC\s*236\/2024\b/gi, 'Resolución 236 de 2024 de Comercio')
      .replace(/\bDec\.\s*351\/79\b/gi, 'Decreto 351 de 1979')
      .replace(/\bDecreto\s*351\/79\b/gi, 'Decreto 351 de 1979')
      .replace(/\bLey\s*19\.587\b/gi, 'Ley 19587 de Higiene y Seguridad')
      .replace(/\bSRT\b/g, 'S-R-T')
      .replace(/\bSIyC\b/g, 'Comercio')
      .replace(/\bMTESS\b/g, 'Ministerio de Trabajo')
      .replace(/\bNTP\b/g, 'Nota Técnica')

      // Unidades físicas y métricas
      .replace(/\bTGBH\b/g, 'T-G-B-H')
      .replace(/\bWBGT\b/g, 'doble ve be ge te')
      .replace(/\bPMV\b/g, 'P-M-V')
      .replace(/\bPPD\b/g, 'P-P-D')
      .replace(/\bISO\s*7730\b/gi, 'norma ISO 7730')
      .replace(/\bISO\s*11228\b/gi, 'norma ISO 11228')
      .replace(/\bIRAM\b/g, 'I-R-A-M')
      .replace(/\bPVD\b/g, 'pantallas de visualización de datos')
      .replace(/\bkcal\/h\b/gi, 'kilocalorías por hora')
      .replace(/\bkg\/min\b/gi, 'kilos por minuto')
      .replace(/\bkg\/h\b/gi, 'kilos por hora')
      .replace(/\bkgf\b/gi, 'kilogramos fuerza')
      .replace(/\bkg\b/gi, 'kilos')
      .replace(/\bcm\b/gi, 'centímetros')
      .replace(/(\d+)\s*N\b/g, '$1 newtons')
      .replace(/(\d+)\s*°C/g, '$1 grados Celsius')
      .replace(/(\d+)°/g, '$1 grados')
      .replace(/(\d+)\s*%/g, '$1 por ciento')

      // Viñetas y separadores
      .replace(/\s*·\s*/g, '. ')
      .replace(/\s*;\s*/g, '. ')
      .replace(/\s*–\s*|\s*—\s*/g, ', ')
      .trim()
  );
}

export function splitPedagogicalSentences(rawScript: string): string[] {
  const normalized = humanizeSpeechText(rawScript);
  if (!normalized) return [];

  // Separar en oraciones completas (manteniendo ':' unido a su enumeración salvo que supere el límite)
  const rawSegments = normalized.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];

  for (const seg of rawSegments) {
    const clean = seg.trim();
    if (!clean) continue;

    // Segmentos cómodos para Web Speech API (máx ~170 caracteres evita cortes en Chromium)
    if (clean.length <= 170) {
      chunks.push(clean);
    } else {
      const subParts = clean.split(/(?<=[,;:])\s+/);
      let acc = '';
      for (const part of subParts) {
        if ((acc + ' ' + part).trim().length > 155 && acc.trim().length > 0) {
          chunks.push(acc.trim());
          acc = part;
        } else {
          acc = acc ? `${acc} ${part}` : part;
        }
      }
      if (acc.trim()) chunks.push(acc.trim());
    }
  }

  return chunks;
}

export class PedagogicalCourseNarrator {
  private chunks: string[] = [];
  private currentIdx = 0;
  private rate = 0.88; // Cadencia pausada, clara y didáctica (cadencia docente)
  private voiceURI = '';
  private status: 'idle' | 'speaking' | 'paused' = 'idle';
  private runToken = 0;
  private pauseTimer: number | null = null;
  private startTimer: number | null = null;
  private watchdogTimer: number | null = null;
  private keepAliveInterval: number | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private onStateChange?: (state: NarratorProgressState) => void;
  private onFinished?: () => void;

  constructor(opts?: {
    onStateChange?: (state: NarratorProgressState) => void;
    onFinished?: () => void;
  }) {
    this.onStateChange = opts?.onStateChange;
    this.onFinished = opts?.onFinished;
  }

  public setRate(nextRate: number): void {
    this.rate = Math.max(0.7, Math.min(1.2, nextRate));
  }

  public getRate(): number {
    return this.rate;
  }

  public setVoiceURI(uri: string): void {
    this.voiceURI = uri;
  }

  public getVoiceURI(): string {
    return this.voiceURI;
  }

  public speakScript(script: string, startIndex = 0): void {
    if (!isSpeechSynthesisSupported()) return;
    this.stop(true);
    this.chunks = splitPedagogicalSentences(script);
    if (this.chunks.length === 0) return;
    this.currentIdx = Math.max(0, Math.min(this.chunks.length - 1, startIndex));
    this.status = 'speaking';
    this.runToken += 1;
    const token = this.runToken;
    this.emitState();
    this.startKeepAlive();
    // Pausa de 75 ms tras cancel() para evitar que Chromium descarte la nueva emisión
    this.startTimer = window.setTimeout(() => {
      this.speakCurrentChunk(token);
    }, 75);
  }

  public pause(): void {
    if (!isSpeechSynthesisSupported()) return;
    if (this.status !== 'speaking') return;
    this.clearTimers();
    this.status = 'paused';
    this.activeUtterance = null;
    window.speechSynthesis.cancel();
    this.emitState();
  }

  public resume(): void {
    if (!isSpeechSynthesisSupported()) return;
    if (this.status !== 'paused' || this.chunks.length === 0) return;
    this.status = 'speaking';
    this.runToken += 1;
    const token = this.runToken;
    this.emitState();
    this.startKeepAlive();
    this.startTimer = window.setTimeout(() => {
      this.speakCurrentChunk(token);
    }, 50);
  }

  public stop(silent = false): void {
    this.clearTimers();
    this.runToken += 1;
    this.activeUtterance = null;
    if (isSpeechSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
    this.status = 'idle';
    this.currentIdx = 0;
    if (!silent) this.emitState();
  }

  public jumpToChunk(idx: number): void {
    if (idx < 0 || idx >= this.chunks.length) return;
    const wasSpeaking = this.status === 'speaking';
    this.stop(true);
    this.currentIdx = idx;
    if (wasSpeaking) {
      this.status = 'speaking';
      this.runToken += 1;
      const token = this.runToken;
      this.emitState();
      this.startKeepAlive();
      this.startTimer = window.setTimeout(() => {
        this.speakCurrentChunk(token);
      }, 65);
    } else {
      this.emitState();
    }
  }

  public getChunks(): string[] {
    return this.chunks;
  }

  private clearTimers(): void {
    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
    if (this.startTimer !== null) {
      window.clearTimeout(this.startTimer);
      this.startTimer = null;
    }
    if (this.watchdogTimer !== null) {
      window.clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
    if (this.keepAliveInterval !== null) {
      window.clearInterval(this.keepAliveInterval);
      this.keepAliveInterval = null;
    }
  }

  private startKeepAlive(): void {
    if (this.keepAliveInterval !== null) {
      window.clearInterval(this.keepAliveInterval);
    }
    // Evita el bug conocido de Chrome donde speechSynthesis entra en pausa automática tras ~14 s
    this.keepAliveInterval = window.setInterval(() => {
      if (this.status !== 'speaking' || !isSpeechSynthesisSupported()) return;
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 4000);
  }

  private advanceFromChunk(token: number): void {
    if (token !== this.runToken || this.status !== 'speaking') return;
    if (this.watchdogTimer !== null) {
      window.clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
    this.activeUtterance = null;
    this.currentIdx += 1;
    if (this.currentIdx >= this.chunks.length) {
      this.clearTimers();
      this.status = 'idle';
      this.currentIdx = 0;
      this.emitState();
      this.onFinished?.();
      return;
    }
    // Pausa natural de respiración pedagógica (220 ms) entre frases
    this.pauseTimer = window.setTimeout(() => {
      this.emitState();
      this.speakCurrentChunk(token);
    }, 220);
  }

  private resolveVoice(): SpeechSynthesisVoice | null {
    if (!isSpeechSynthesisSupported()) return null;
    const all = window.speechSynthesis.getVoices();
    if (this.voiceURI) {
      const exact = all.find((v) => v.voiceURI === this.voiceURI);
      if (exact) return exact;
    }
    const ordered = listSpanishVoices();
    if (ordered.length > 0) {
      return all.find((v) => v.voiceURI === ordered[0].voiceURI) || null;
    }
    return null;
  }

  private speakCurrentChunk(token: number): void {
    if (token !== this.runToken || this.status !== 'speaking') return;
    if (this.currentIdx >= this.chunks.length) {
      this.clearTimers();
      this.status = 'idle';
      this.currentIdx = 0;
      this.emitState();
      this.onFinished?.();
      return;
    }

    const text = this.chunks[this.currentIdx];
    const utterance = new SpeechSynthesisUtterance(text);
    // Retener referencia fuerte en la instancia para impedir recolección de basura (GC) en Chromium
    this.activeUtterance = utterance;

    const voice = this.resolveVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-AR';
    }

    utterance.rate = this.rate;
    utterance.pitch = 1.0; // Tono natural docente
    utterance.volume = 1;

    let handled = false;
    const finishOnce = () => {
      if (handled || token !== this.runToken || this.status !== 'speaking') return;
      handled = true;
      this.advanceFromChunk(token);
    };

    utterance.onend = finishOnce;

    utterance.onerror = (ev) => {
      if (handled || token !== this.runToken || this.status !== 'speaking') return;
      // Si el navegador canceló por cambio de usuario, no avanzar
      if (ev.error === 'canceled' || ev.error === 'interrupted') {
        return;
      }
      handled = true;
      this.advanceFromChunk(token);
    };

    // Watchdog de respaldo si el sintetizador del sistema no dispara onend
    if (this.watchdogTimer !== null) {
      window.clearTimeout(this.watchdogTimer);
    }
    const estimatedMs = Math.max(8000, Math.round((text.length / 8) * (1 / this.rate) * 1000) + 5000);
    this.watchdogTimer = window.setTimeout(() => {
      if (!handled && token === this.runToken && this.status === 'speaking' && !window.speechSynthesis.speaking) {
        finishOnce();
      }
    }, estimatedMs);

    this.emitState();
    window.speechSynthesis.speak(utterance);
  }

  private emitState(): void {
    this.onStateChange?.({
      supported: isSpeechSynthesisSupported(),
      status: this.status,
      chunkIndex: this.currentIdx,
      totalChunks: this.chunks.length,
      currentText: this.chunks[this.currentIdx] || '',
    });
  }
}
