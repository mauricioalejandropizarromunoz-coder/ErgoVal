// Locutor pedagógico gratuito e ilimitado mediante Web Speech API (window.speechSynthesis)
// Diseñado con segmentación por oraciones y pausas naturales para voz clara y pausada en español rioplatense/latino.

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
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function listSpanishVoices(): NarratorVoiceOption[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  const spanish = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const l = v.lang.toLowerCase();
    const n = v.name.toLowerCase();
    let s = 0;
    if (l.includes('es-ar')) s += 50;
    else if (l.includes('es-419') || l.includes('es-uy') || l.includes('es-cl')) s += 38;
    else if (l.includes('es-mx') || l.includes('es-us')) s += 30;
    else if (l.includes('es-es')) s += 20;
    if (n.includes('natural') || n.includes('google') || n.includes('microsoft')) s += 15;
    if (n.includes('elena') || n.includes('tomas') || n.includes('sabina') || n.includes('paulina') || n.includes('monica')) s += 8;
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

export function splitPedagogicalSentences(rawScript: string): string[] {
  const normalized = rawScript
    .replace(/\s+/g, ' ')
    // Reemplazo de autores en inglés/complejos por fórmulas claras en español
    .replace(/McAtamney\s*(?:&|y)\s*Corlett/gi, 'los autores del método RULA')
    .replace(/McAtamney/gi, 'los autores del método RULA')
    .replace(/Hignett\s*(?:&|y)\s*McAtamney/gi, 'los autores del método REBA')
    .replace(/Hignett/gi, 'los autores del método REBA')
    .replace(/Karhu,?\s*Härkönen\s*(?:&|y)\s*Kuorinka/gi, 'los creadores del método OWAS')
    .replace(/Colombini\s*(?:&|y)\s*Occhipinti/gi, 'los creadores del método OCRA')
    .replace(/Moore\s*(?:&|y)\s*Garg/gi, 'los creadores del método J-S-I')
    .replace(/Waters,?\s*Putz-Anderson\s*(?:&|y)\s*Garg/gi, 'los autores de la ecuación de levantamiento')
    .replace(/Sonne,?\s*Villalta\s*(?:&|y)\s*Andrews/gi, 'los creadores del método ROSA')
    .replace(/Snook\s*(?:&|y)\s*Ciriello/gi, 'Snook y Ciriello')
    // Fonética de métodos y siglas para que el sintetizador no las deletree mal
    .replace(/\bNIOSH\b/g, 'Naiosh')
    .replace(/\bL5[\-–\/]S1\b/gi, 'L cinco S uno')
    .replace(/\bTGBH\b/g, 'T-G-B-H')
    .replace(/\bWBGT\b/g, 'índice de temperatura de globo y bulbo húmedo')
    .replace(/\bPMV\b/g, 'voto medio estimado P-M-V')
    .replace(/\bPPD\b/g, 'porcentaje de insatisfechos P-P-D')
    .replace(/\bIRAM\b/g, 'norma I-R-A-M')
    .replace(/\bt_bh\b/g, 'temperatura de bulbo húmedo')
    .replace(/\bt_g\b/g, 'temperatura de globo negro')
    .replace(/\bt_a\b/g, 'temperatura seca del aire')
    .replace(/\bPVD\b/g, 'pantallas de visualización de datos')
    .replace(/\bSRT\b/g, 'S-R-T')
    .replace(/\bMTESS\b/g, 'Ministerio de Trabajo')
    .replace(/\bRes\.\s*MTESS\s*295\/03\b/gi, 'Resolución 295 del Ministerio de Trabajo')
    .replace(/\bRes\.\s*SRT\s*886\/15\b/gi, 'Resolución 886 de la Superintendencia de Riesgos del Trabajo')
    .replace(/\bRes\.\s*SRT\s*3345\/15\b/gi, 'Resolución 3345 de la S-R-T')
    .replace(/\bRes\.\s*SRT\s*42\/2018\b/gi, 'Resolución 42 del año 2018')
    .replace(/\bRes\.\s*SIyC\s*236\/2024\b/gi, 'Resolución 236 del año 2024')
    .replace(/\bDec\.\s*351\/79\b/gi, 'Decreto 351 de 1979')
    .replace(/\bLey\s*19\.587\b/gi, 'Ley 19587')
    .replace(/\bkgf\b/gi, 'kilogramos fuerza')
    .replace(/\bLPR\b/g, 'límite de peso recomendado')
    .replace(/\bIL\b/g, 'índice de levantamiento')
    .replace(/\bkg\b/g, 'kilos')
    .replace(/\bcm\b/g, 'centímetros')
    .replace(/(\d+)°/g, '$1 grados')
    .trim();

  if (!normalized) return [];

  const rawSegments = normalized.split(/(?<=[.!?;:])\s+/);
  const chunks: string[] = [];

  for (const seg of rawSegments) {
    const clean = seg.trim();
    if (!clean) continue;
    if (clean.length <= 165) {
      chunks.push(clean);
    } else {
      // Dividir frases muy largas en pausas de coma para evitar cortes de Chrome TTS
      const subParts = clean.split(/(?<=,)\s+/);
      let acc = '';
      for (const p of subParts) {
        if ((acc + ' ' + p).trim().length > 155 && acc.trim().length > 0) {
          chunks.push(acc.trim());
          acc = p;
        } else {
          acc = acc ? `${acc} ${p}` : p;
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
  private rate = 0.86; // Cadencia pausada y didáctica por defecto
  private voiceURI = '';
  private status: 'idle' | 'speaking' | 'paused' = 'idle';
  private runToken = 0;
  private pauseTimer: number | null = null;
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
    this.rate = Math.max(0.65, Math.min(1.25, nextRate));
  }

  public setVoiceURI(uri: string): void {
    this.voiceURI = uri;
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
    this.speakCurrentChunk(token);
  }

  public pause(): void {
    if (!isSpeechSynthesisSupported()) return;
    if (this.status !== 'speaking') return;
    this.clearTimer();
    this.status = 'paused';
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
    this.speakCurrentChunk(token);
  }

  public stop(silent = false): void {
    this.clearTimer();
    this.runToken += 1;
    if (isSpeechSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
    this.status = 'idle';
    this.currentIdx = 0;
    if (!silent) this.emitState();
  }

  private clearTimer(): void {
    if (this.pauseTimer !== null) {
      window.clearTimeout(this.pauseTimer);
      this.pauseTimer = null;
    }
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
      this.status = 'idle';
      this.currentIdx = 0;
      this.emitState();
      this.onFinished?.();
      return;
    }

    const text = this.chunks[this.currentIdx];
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = this.resolveVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'es-AR';
    }
    utterance.rate = this.rate;
    utterance.pitch = 0.96;
    utterance.volume = 1;

    utterance.onend = () => {
      if (token !== this.runToken || this.status !== 'speaking') return;
      this.currentIdx += 1;
      if (this.currentIdx >= this.chunks.length) {
        this.status = 'idle';
        this.currentIdx = 0;
        this.emitState();
        this.onFinished?.();
        return;
      }
      // Pausa breve didáctica entre oraciones (280 ms)
      this.pauseTimer = window.setTimeout(() => {
        this.emitState();
        this.speakCurrentChunk(token);
      }, 280);
    };

    utterance.onerror = () => {
      if (token !== this.runToken || this.status !== 'speaking') return;
      this.status = 'idle';
      this.emitState();
    };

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
